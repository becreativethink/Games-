// =====================================================================
// GeoMind shared location engine (no DOM, no MapLibre - pure logic).
// Works the same for the 2D map, the 3D globe and the Compare page.
//
// COORDINATE ORDER:  MapLibre / GeoJSON use [longitude, latitude].
//                    This module's objects use named fields
//                    { latitude, longitude } so the order can't be confused.
//                    toLngLat() / fromLngLat() are the ONLY places that
//                    convert between the two.
// =====================================================================

export const SLOTS = ['single', 'A', 'B'];

/** Wrap a longitude into [-180, 180] (map clicks can exceed it when the world repeats). */
export function wrapLon(lon) {
  if (!Number.isFinite(lon)) return lon;
  const x = ((((lon + 180) % 360) + 360) % 360) - 180;
  return x === -180 && lon > 0 ? 180 : x;
}

/**
 * Validate a coordinate pair. Accepts numbers or numeric strings.
 * @returns {{ok:boolean, lat?:number, lon?:number, error?:string}}
 */
export function validateCoords(lat, lon, opts = {}) {
  const num = (v) => (v === null || v === undefined || v === '' || typeof v === 'boolean' ? NaN : Number(v));
  const la = num(lat);
  let lo = num(lon);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return { ok: false, error: 'Latitude and longitude must be numbers.' };
  if (opts.wrap) lo = wrapLon(lo);
  if (la < -90 || la > 90) return { ok: false, error: 'Latitude must be between -90 and 90.' };
  if (lo < -180 || lo > 180) return { ok: false, error: 'Longitude must be between -180 and 180.' };
  return { ok: true, lat: la, lon: lo };
}

/** {latitude, longitude} (or legacy {lat, lon}) -> [longitude, latitude] for MapLibre. */
export function toLngLat(loc) {
  const lat = loc.latitude !== undefined ? loc.latitude : loc.lat;
  const lon = loc.longitude !== undefined ? loc.longitude : loc.lon;
  return [lon, lat];
}

/** MapLibre LngLat ({lng,lat}), [lng,lat] array, or {lon,lat} -> {lat, lon}. */
export function fromLngLat(v) {
  if (Array.isArray(v)) return { lat: v[1], lon: v[0] };
  if (v && v.lng !== undefined) return { lat: v.lat, lon: v.lng };
  if (v && v.lon !== undefined) return { lat: v.lat, lon: v.lon };
  return { lat: NaN, lon: NaN };
}

/** Legacy shape used by the existing GeoMind code (pendingLat / pendingLon). */
export function toLegacy(loc) {
  return loc ? { lat: loc.latitude, lon: loc.longitude } : null;
}

/** Build a location object with exactly the agreed schema. Missing text fields stay ''. */
export function makeLocation(p = {}, now = () => new Date()) {
  const s = (v) => (typeof v === 'string' ? v : '');
  return {
    latitude: p.latitude !== undefined ? p.latitude : p.lat,
    longitude: p.longitude !== undefined ? p.longitude : p.lon,
    country: s(p.country),
    state: s(p.state),
    district: s(p.district),
    city: s(p.city),
    placeName: s(p.placeName),
    source: s(p.source),
    timestamp: p.timestamp || now().toISOString()
  };
}

/**
 * Holds the selected location(s): 'single' (normal map), 'A' and 'B' (Compare).
 * Every slot has a token. A geocode result may only be applied if the token it
 * was started with is still current, so a slow response can never overwrite a
 * newer click and can never refill a slot that was cleared, and results for
 * slot A can never land in slot B.
 */
export class LocationStore {
  constructor(onChange) {
    this._onChange = onChange || (() => {});
    this._loc = { single: null, A: null, B: null };
    this._status = { single: '', A: '', B: '' };
    this._tok = { single: 0, A: 0, B: 0 };
  }
  _check(slot) {
    if (!SLOTS.includes(slot)) throw new Error('Unknown slot: ' + slot);
  }
  /** Start a new selection in a slot. Returns the token to use for async results. */
  begin(slot, loc, status = 'pending') {
    this._check(slot);
    const token = ++this._tok[slot];
    this._loc[slot] = loc;
    this._status[slot] = status;
    this._onChange(slot);
    return token;
  }
  isCurrent(slot, token) {
    return this._tok[slot] === token && this._loc[slot] !== null;
  }
  /** Apply geocoder fields. Coordinates, source and timestamp are never changed. */
  resolve(slot, token, fields, status = 'resolved') {
    this._check(slot);
    if (!this.isCurrent(slot, token)) return false;
    const cur = this._loc[slot];
    this._loc[slot] = {
      ...cur,
      country: fields.country || '',
      state: fields.state || '',
      district: fields.district || '',
      city: fields.city || '',
      placeName: fields.placeName || cur.placeName || ''
    };
    this._status[slot] = status;
    this._onChange(slot);
    return true;
  }
  fail(slot, token, status = 'unresolved') {
    this._check(slot);
    if (!this.isCurrent(slot, token)) return false;
    this._status[slot] = status;
    this._onChange(slot);
    return true;
  }
  clear(slot) {
    this._check(slot);
    this._tok[slot]++;
    this._loc[slot] = null;
    this._status[slot] = '';
    this._onChange(slot);
  }
  get(slot) {
    this._check(slot);
    return this._loc[slot] ? { ...this._loc[slot] } : null;
  }
  status(slot) {
    this._check(slot);
    return this._status[slot];
  }
  bothReady() {
    return !!(this._loc.A && this._loc.B);
  }
  snapshot() {
    return { single: this.get('single'), A: this.get('A'), B: this.get('B') };
  }
}

// ---------------------------------------------------------------------
// Geocoding (Nominatim adapter). Replaceable: any object with the same
// forward(query, {signal}) / reverse(lat, lon, {signal}) methods works.
// Never invents data: fields the provider does not return stay ''.
// ---------------------------------------------------------------------

const ERROR_TEXT = {
  'empty-query': 'Type at least 2 letters to search.',
  'invalid-coords': 'Those coordinates are not valid.',
  network: 'Network problem. Check your connection and try again.',
  timeout: 'The search service took too long. Try again.',
  'rate-limited': 'Too many searches right now. Wait a few seconds and try again.',
  'http-error': 'The search service returned an error. Try again later.',
  'bad-response': 'The search service sent an unreadable answer.',
  aborted: 'Cancelled.'
};
export function describeError(code) {
  return ERROR_TEXT[code] || 'Something went wrong. Try again.';
}

/** Convert one Nominatim result (jsonv2) into a location + bounding box. */
export function parseNominatimItem(item, source) {
  const a = (item && item.address) || {};
  const firstPart = (item && item.display_name ? String(item.display_name).split(',')[0] : '').trim();
  const city = a.city || a.town || a.village || a.municipality || a.hamlet || a.suburb || '';
  const state = a.state || a.region || a.province || '';
  const district = a.state_district || a.county || a.district || '';
  const country = a.country || '';
  const placeName = (item && item.name) || firstPart || city || state || country || '';
  let bbox = null;
  if (item && Array.isArray(item.boundingbox) && item.boundingbox.length === 4) {
    const [s, n, w, e] = item.boundingbox.map(Number);
    if ([s, n, w, e].every(Number.isFinite)) bbox = [w, s, e, n]; // [west, south, east, north]
  }
  return {
    location: makeLocation({
      latitude: parseFloat(item && item.lat),
      longitude: parseFloat(item && item.lon),
      country, state, district, city, placeName, source
    }),
    bbox,
    kind: (item && (item.addresstype || item.type || item.category)) || '',
    label: (item && item.display_name) || placeName
  };
}

export class Geocoder {
  /**
   * @param {object} cfg  GM_MAP_CONFIG.geocoder
   * @param {object} [deps] { fetch, now, sleep } injectable for tests
   */
  constructor(cfg, deps = {}) {
    this.cfg = cfg;
    this._fetch = deps.fetch || ((...a) => globalThis.fetch(...a));
    this._now = deps.now || (() => Date.now());
    this._sleep = deps.sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    this._queue = Promise.resolve();
    this._last = -Infinity;
    this._cache = new Map(); // reverse results, key = coords rounded to 3 dp
  }

  // Serialise requests and keep >= minIntervalMs between request starts.
  _schedule(task, signal) {
    const run = async () => {
      if (signal && signal.aborted) return { ok: false, code: 'aborted' };
      const wait = Math.max(0, this._last + this.cfg.minIntervalMs - this._now());
      if (wait) await this._sleep(wait);
      if (signal && signal.aborted) return { ok: false, code: 'aborted' };
      this._last = this._now();
      return task();
    };
    const p = this._queue.then(run);
    this._queue = p.catch(() => {});
    return p;
  }

  async _request(url, signal) {
    let lastErr = { code: 'network' };
    for (let attempt = 0; attempt <= this.cfg.retries; attempt++) {
      if (signal && signal.aborted) return { ok: false, code: 'aborted' };
      const ctrl = new AbortController();
      const onAbort = () => ctrl.abort();
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
      let timedOut = false;
      const timer = setTimeout(() => { timedOut = true; ctrl.abort(); }, this.cfg.timeoutMs);
      try {
        const res = await this._fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        if (res.status === 429) return { ok: false, code: 'rate-limited' };
        if (res.status >= 500) {
          lastErr = { code: 'http-error', status: res.status };
        } else if (!res.ok) {
          return { ok: false, code: 'http-error', status: res.status };
        } else {
          try {
            return { ok: true, data: await res.json() };
          } catch (e) {
            return { ok: false, code: 'bad-response' };
          }
        }
      } catch (e) {
        if (signal && signal.aborted) return { ok: false, code: 'aborted' };
        lastErr = { code: timedOut ? 'timeout' : 'network' };
      } finally {
        clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', onAbort);
      }
      if (attempt < this.cfg.retries) await this._sleep(this.cfg.retryDelayMs * (attempt + 1));
    }
    return { ok: false, ...lastErr };
  }

  /** Search places by name. Returns {ok:true, results:[{location,bbox,kind,label}]} or {ok:false, code}. */
  async forward(query, { signal } = {}) {
    const q = String(query || '').trim();
    if (q.length < 2) return { ok: false, code: 'empty-query' };
    const c = this.cfg;
    const url = c.baseUrl + '/search?format=jsonv2&addressdetails=1&limit=' + c.searchLimit +
      '&accept-language=' + encodeURIComponent(c.language) + '&q=' + encodeURIComponent(q);
    const r = await this._schedule(() => this._request(url, signal), signal);
    if (!r.ok) return r;
    if (!Array.isArray(r.data)) return { ok: false, code: 'bad-response' };
    const results = r.data
      .map((it) => parseNominatimItem(it, 'search'))
      .filter((x) => validateCoords(x.location.latitude, x.location.longitude).ok);
    return { ok: true, results };
  }

  /**
   * Find the place at a coordinate.
   * ok:true + resolved:false means the service answered "nothing here" (e.g. open ocean).
   * The returned fields are then all '' - nothing is made up.
   */
  async reverse(lat, lon, { signal } = {}) {
    const v = validateCoords(lat, lon);
    if (!v.ok) return { ok: false, code: 'invalid-coords' };
    const key = v.lat.toFixed(3) + ',' + v.lon.toFixed(3);
    if (this._cache.has(key)) return { ok: true, resolved: this._cache.get(key).resolved, fields: { ...this._cache.get(key).fields }, cached: true };
    const c = this.cfg;
    const url = c.baseUrl + '/reverse?format=jsonv2&addressdetails=1&zoom=' + c.reverseZoom +
      '&accept-language=' + encodeURIComponent(c.language) + '&lat=' + v.lat + '&lon=' + v.lon;
    const r = await this._schedule(() => this._request(url, signal), signal);
    if (!r.ok) return r;
    const d = r.data;
    let out;
    if (!d || typeof d !== 'object') return { ok: false, code: 'bad-response' };
    if (d.error || !d.address) {
      out = { resolved: false, fields: { country: '', state: '', district: '', city: '', placeName: '' } };
    } else {
      const p = parseNominatimItem(d, 'reverse').location;
      out = { resolved: true, fields: { country: p.country, state: p.state, district: p.district, city: p.city, placeName: p.placeName } };
    }
    this._cache.set(key, out);
    return { ok: true, resolved: out.resolved, fields: { ...out.fields } };
  }
}
