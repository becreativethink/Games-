// =====================================================================
// GeoMind dual-view map engine (MapLibre GL JS v5).
// ONE map instance. 2D = mercator projection, 3D = globe projection.
// Switching only calls map.setProjection(), so the camera position,
// zoom, marker and selected location are all kept.
//
// Usage:
//   import { GeoMindMap } from './gm-map-engine.js';
//   const gm = new GeoMindMap(document.getElementById('map'), { slot: 'single' });
//   gm.on('locationchange', (loc, status) => {...});
//   gm.on('sendreport', (loc) => { /* call your existing report code */ });
//   await gm.ready;
// =====================================================================

import { GM_MAP_CONFIG, resolveStyleUrl } from './gm-map-config.js';
import { LocationStore, Geocoder, makeLocation, validateCoords, wrapLon, toLngLat, fromLngLat, describeError } from './gm-location-engine.js';

function loadScript(url) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = url; s.async = true;
    s.onload = res; s.onerror = () => { s.remove(); rej(new Error('load failed: ' + url)); };
    document.head.appendChild(s);
  });
}
function loadCss(url) {
  return new Promise((res, rej) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = url;
    l.onload = res; l.onerror = () => { l.remove(); rej(new Error('load failed: ' + url)); };
    document.head.appendChild(l);
  });
}
async function firstThatLoads(urls, loader) {
  let last;
  for (const u of urls) { try { await loader(u); return u; } catch (e) { last = e; } }
  throw last || new Error('no urls');
}

/** Loads MapLibre once (with CDN fallback). Resolves to the maplibregl global. */
export async function loadMapLibre(cfg = GM_MAP_CONFIG.maplibre) {
  if (globalThis.maplibregl) return globalThis.maplibregl;
  await firstThatLoads(cfg.css, loadCss).catch(() => {}); // CSS failure is survivable, JS failure is not
  await firstThatLoads(cfg.js, loadScript);
  if (!globalThis.maplibregl) throw new Error('MapLibre loaded but global missing');
  return globalThis.maplibregl;
}

const INJECTED_CSS = `
.gm-wrap{position:relative;width:100%;height:100%;min-height:320px;background:#0b0f17;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6edf6}
.gm-map{position:absolute;inset:0}
.gm-top{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:flex-start;z-index:5;pointer-events:none;flex-wrap:wrap}
.gm-top>*{pointer-events:auto}
.gm-search{flex:1 1 220px;max-width:420px;position:relative}
.gm-search input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #2a3547;background:rgba(15,22,34,.92);color:#e6edf6;font-size:14px;outline:none}
.gm-search input:focus{border-color:#00d4a0}
.gm-results{list-style:none;margin:4px 0 0;padding:0;background:rgba(15,22,34,.97);border:1px solid #2a3547;border-radius:10px;overflow:hidden;display:none}
.gm-results li{padding:9px 12px;font-size:13px;cursor:pointer;border-bottom:1px solid #1d2636}
.gm-results li:last-child{border-bottom:0}
.gm-results li:hover,.gm-results li:focus{background:#16324a;outline:none}
.gm-results li.gm-msg{cursor:default;color:#9fb0c6}
.gm-seg{display:flex;border:1px solid #2a3547;border-radius:10px;overflow:hidden;background:rgba(15,22,34,.92)}
.gm-seg button{border:0;background:transparent;color:#9fb0c6;padding:10px 12px;font-size:12px;font-weight:700;letter-spacing:.04em;cursor:pointer}
.gm-seg button[aria-pressed=true]{background:#00d4a0;color:#04120d}
.gm-btn{border:1px solid #2a3547;background:rgba(15,22,34,.92);color:#e6edf6;border-radius:10px;padding:10px 12px;font-size:13px;cursor:pointer}
.gm-btn:hover{border-color:#00d4a0}
.gm-panel{position:absolute;left:10px;right:10px;bottom:10px;max-width:420px;z-index:5;background:rgba(15,22,34,.95);border:1px solid #2a3547;border-radius:14px;padding:12px 14px;font-size:13px;display:none}
.gm-panel h4{margin:0 0 6px;font-size:15px}
.gm-panel dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}
.gm-panel dt{color:#7f91a8}
.gm-panel dd{margin:0;word-break:break-word}
.gm-panel .gm-note{margin-top:6px;color:#f0b35a}
.gm-panel .gm-actions{margin-top:10px;display:flex;gap:8px}
.gm-send{background:#00d4a0;color:#04120d;border:0;border-radius:9px;padding:9px 14px;font-weight:700;cursor:pointer}
.gm-send:disabled{opacity:.5;cursor:not-allowed}
.gm-toast{position:absolute;top:64px;left:50%;transform:translateX(-50%);z-index:6;background:#3a1f26;border:1px solid #7a3340;color:#ffd7dc;padding:8px 14px;border-radius:10px;font-size:13px;display:none;max-width:90%}
.gm-fail{position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;padding:24px;z-index:7;background:#0b0f17;color:#cfd9e6}
.gm-fs .gm-wrap,.gm-wrap:fullscreen{width:100vw;height:100vh}
.gm-pin{width:26px;height:34px;transform:translateY(-4px)}
`;
let cssDone = false;
function injectCss() {
  if (cssDone || typeof document === 'undefined') return;
  const st = document.createElement('style');
  st.setAttribute('data-gm', '1');
  st.textContent = INJECTED_CSS;
  document.head.appendChild(st);
  cssDone = true;
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text; // textContent only: place names come from the network
  return e;
}

function pinElement() {
  const d = el('div', 'gm-pin');
  d.innerHTML = '<svg viewBox="0 0 26 34" width="26" height="34" aria-hidden="true"><path d="M13 0C5.8 0 0 5.6 0 12.6 0 22 13 34 13 34s13-12 13-21.4C26 5.6 20.2 0 13 0z" fill="#00d4a0" stroke="#04120d" stroke-width="1.5"/><circle cx="13" cy="12.5" r="4.5" fill="#04120d"/></svg>';
  return d;
}

export class GeoMindMap {
  /**
   * @param {HTMLElement} container
   * @param {object} [opts]
   * @param {string} [opts.slot='single']   'single' | 'A' | 'B'
   * @param {LocationStore} [opts.store]    share one store between two instances for Compare
   * @param {object} [opts.config]          override GM_MAP_CONFIG
   * @param {object} [opts.maplibre]        inject MapLibre (tests)
   * @param {object} [opts.geocoder]        inject a geocoder (anything with forward/reverse)
   * @param {boolean} [opts.sendButton=true] show the "Send Report" button in the panel
   */
  constructor(container, opts = {}) {
    this.container = container;
    this.cfg = opts.config || GM_MAP_CONFIG;
    this.slot = opts.slot || 'single';
    this.sendButton = opts.sendButton !== false;
    this.store = opts.store || new LocationStore();
    this.geocoder = opts.geocoder || new Geocoder(this.cfg.geocoder);
    this._ml = opts.maplibre || null;
    this._handlers = {};
    this._mode = '2d';
    this._marker = null;
    this._searchSeq = 0;
    this._searchAbort = null;
    this._revAbort = null;
    this._destroyed = false;
    this.map = null;
    this.ready = this._init();
    this.ready.catch(() => {});
  }

  on(evt, fn) { (this._handlers[evt] = this._handlers[evt] || []).push(fn); return this; }
  _emit(evt, ...a) { (this._handlers[evt] || []).forEach((f) => { try { f(...a); } catch (e) { console.error('[GeoMind map] handler error', e); } }); }

  // ---------------------------------------------------------------- UI
  _buildUi() {
    injectCss();
    const wrap = el('div', 'gm-wrap');
    this.wrap = wrap;
    this.mapDiv = el('div', 'gm-map');
    wrap.appendChild(this.mapDiv);

    const top = el('div', 'gm-top');
    const sw = el('div', 'gm-search');
    this.input = el('input');
    this.input.type = 'search';
    this.input.placeholder = 'Search a place (press Enter)';
    this.input.setAttribute('aria-label', 'Search a place');
    this.results = el('ul', 'gm-results');
    this.results.setAttribute('role', 'listbox');
    sw.append(this.input, this.results);

    const seg = el('div', 'gm-seg');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', 'Map view');
    this.btn2d = el('button', '', '2D MAP');
    this.btn3d = el('button', '', '3D GLOBE');
    this.btn2d.type = this.btn3d.type = 'button';
    seg.append(this.btn2d, this.btn3d);

    this.btnReset = el('button', 'gm-btn', 'Reset');
    this.btnReset.type = 'button';
    this.btnReset.setAttribute('aria-label', 'Reset view');
    this.btnFs = el('button', 'gm-btn', 'Fullscreen');
    this.btnFs.type = 'button';
    top.append(sw, seg, this.btnReset, this.btnFs);
    wrap.appendChild(top);

    this.toast = el('div', 'gm-toast');
    this.toast.setAttribute('role', 'alert');
    wrap.appendChild(this.toast);

    this.panel = el('div', 'gm-panel');
    this.panel.setAttribute('aria-live', 'polite');
    wrap.appendChild(this.panel);

    this.fail = el('div', 'gm-fail');
    wrap.appendChild(this.fail);

    this.container.innerHTML = '';
    this.container.appendChild(wrap);

    this.btn2d.onclick = () => this.setMode('2d');
    this.btn3d.onclick = () => this.setMode('3d');
    this.btnReset.onclick = () => this.resetView();
    this.btnFs.onclick = () => this.toggleFullscreen();
    this.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this.search(this.input.value); } });
    this._syncSeg();
  }

  _syncSeg() {
    this.btn2d.setAttribute('aria-pressed', String(this._mode === '2d'));
    this.btn3d.setAttribute('aria-pressed', String(this._mode === '3d'));
  }

  _showToast(msg, ms = 4500) {
    this.toast.textContent = msg;
    this.toast.style.display = 'block';
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => { this.toast.style.display = 'none'; }, ms);
  }

  _showFatal(msg) {
    this.fail.style.display = 'flex';
    this.fail.textContent = msg;
  }

  // ------------------------------------------------------------- panel
  _renderPanel() {
    const loc = this.store.get(this.slot);
    const status = this.store.status(this.slot);
    this.panel.textContent = '';
    if (!loc) { this.panel.style.display = 'none'; return; }
    this.panel.style.display = 'block';
    const h = el('h4', '', loc.placeName || (status === 'pending' ? 'Looking up place…' : 'Selected location'));
    const dl = el('dl');
    const row = (k, v) => { dl.append(el('dt', '', k), el('dd', '', v || '—')); };
    row('Latitude', loc.latitude.toFixed(5));
    row('Longitude', loc.longitude.toFixed(5));
    row('Country', loc.country);
    row('State', loc.state);
    row('District', loc.district);
    row('City', loc.city);
    this.panel.append(h, dl);
    if (status === 'pending') this.panel.append(el('div', 'gm-note', 'Looking up place details…'));
    else if (status === 'unresolved') this.panel.append(el('div', 'gm-note', 'No named place here (open sea or unmapped area). Coordinates are still valid.'));
    else if (status === 'error') this.panel.append(el('div', 'gm-note', 'Place details could not be loaded. Coordinates are still valid.'));
    if (this.sendButton) {
      const act = el('div', 'gm-actions');
      const b = el('button', 'gm-send', 'Send Report');
      b.type = 'button';
      b.disabled = status === 'pending';
      b.onclick = () => { const cur = this.store.get(this.slot); if (cur) this._emit('sendreport', cur, this.slot); };
      act.append(b);
      this.panel.append(act);
    }
  }

  // --------------------------------------------------------------- init
  async _init() {
    this._buildUi();
    try {
      this._ml = this._ml || (await loadMapLibre(this.cfg.maplibre));
    } catch (e) {
      this._showFatal('The map library could not be loaded. Check your connection and reload.');
      this._emit('error', 'library', e);
      throw e;
    }
    if (this._destroyed) return;
    const ml = this._ml;
    const v = this.cfg.view;
    try {
      this.map = new ml.Map({
        container: this.mapDiv,
        style: resolveStyleUrl(this.cfg.style),
        center: v.center,
        zoom: v.zoom,
        minZoom: v.minZoom,
        maxZoom: v.maxZoom,
        attributionControl: false,
        renderWorldCopies: true
      });
    } catch (e) {
      this._showFatal('This device could not start the map (WebGL may be disabled).');
      this._emit('error', 'webgl', e);
      throw e;
    }
    this.map.addControl(new ml.AttributionControl({ compact: true, customAttribution: this.cfg.attribution }), 'bottom-right');
    this.map.addControl(new ml.NavigationControl({ showCompass: true, visualizePitch: true }), 'bottom-right');

    let styleErrShown = false;
    this._styleLoaded = false;
    this._fellBack = false;
    // If the vector style never finishes loading, switch to the raster backup.
    this._loadTimer = setTimeout(() => { if (!this._styleLoaded) this._useRasterFallback('timeout'); }, 10000);
    this.map.on('error', (ev) => {
      const status = ev && ev.error && ev.error.status;
      if (!this._styleLoaded && (status === 401 || status === 403 || status === 404 || /style|Failed to fetch|NetworkError/i.test(String((ev && ev.error && ev.error.message) || '')))) {
        this._useRasterFallback('error ' + (status || 'network'));
      }
      if (status === 401 || status === 403) {
        if (!styleErrShown) { styleErrShown = true; this._showToast('Map style was refused (401/403). The CARTO key may be invalid or not allowed for this domain.', 9000); }
      } else if (!styleErrShown && ev && ev.error && /style|Failed to fetch|NetworkError/i.test(String(ev.error.message || ev.error))) {
        styleErrShown = true; this._showToast('Map tiles are not loading. Check your connection.', 6000);
      }
      this._emit('error', 'map', ev && ev.error);
    });
    this.map.on('click', (ev) => this._onMapClick(ev));
    this.map.on('load', () => {
      this._styleLoaded = true; clearTimeout(this._loadTimer);
      // Re-apply projection after the style (re)loads. Style loads reset it in some builds.
      this._applyProjection();
      this._emit('ready');
    });
    this.map.on('style.load', () => this._applyProjection());
    return this;
  }

  /** Swap to the raster backup style once. Keeps camera, marker, selection and 2D/3D mode. */
  _useRasterFallback(reason) {
    const st = this.cfg.style;
    if (this._fellBack || !this.map || !st || !st.rasterFallback) return;
    this._fellBack = true;
    clearTimeout(this._loadTimer);
    const key = st.cartoKey ? '?key=' + encodeURIComponent(st.cartoKey) : '';
    try {
      this.map.setStyle({
        version: 8,
        sources: { base: { type: 'raster', tiles: [st.rasterFallback + key], tileSize: 256, maxzoom: 18, attribution: this.cfg.attribution } },
        layers: [{ id: 'base', type: 'raster', source: 'base' }]
      });
      this._showToast('Using backup map style (' + reason + ').', 6000);
      this._emit('fallback', reason);
    } catch (err) { this._emit('error', 'fallback', err); }
  }

  // -------------------------------------------------- 2D / 3D switching
  _applyProjection() {
    if (!this.map || !this.map.setProjection) return;
    try { this.map.setProjection({ type: this._mode === '3d' ? 'globe' : 'mercator' }); } catch (e) { /* style not ready yet; load handler retries */ }
  }

  /** Switch view. Keeps center, zoom, marker, selection. */
  setMode(mode) {
    if (mode !== '2d' && mode !== '3d') throw new Error("mode must be '2d' or '3d'");
    if (mode === this._mode) return;
    this._mode = mode;
    this._syncSeg();
    if (this.map) {
      this._applyProjection();
      // A globe at zoom > ~6 is just a flat map, and a flat map at zoom < 1 is tiny. Only nudge the extremes.
      const z = this.map.getZoom();
      if (mode === '3d' && z < this.cfg.view.minZoom) this.map.setZoom(this.cfg.view.minZoom);
    }
    this._emit('modechange', mode);
  }
  getMode() { return this._mode; }

  resetView() {
    if (!this.map) return;
    const v = this.cfg.view;
    this.map.easeTo({ center: v.center, zoom: this._mode === '3d' ? v.globeZoom : v.zoom, bearing: 0, pitch: 0, duration: 800 });
  }

  toggleFullscreen() {
    const w = this.wrap;
    const doc = document;
    const inFs = doc.fullscreenElement === w;
    if (w.requestFullscreen) {
      if (inFs) doc.exitFullscreen(); else w.requestFullscreen().catch(() => this._cssFullscreen());
    } else this._cssFullscreen(); // iOS Safari has no element fullscreen
    setTimeout(() => this.map && this.map.resize(), 250);
  }
  _cssFullscreen() {
    const on = !this._cssFs;
    this._cssFs = on;
    Object.assign(this.wrap.style, on ? { position: 'fixed', inset: '0', zIndex: '9999', height: '100vh' } : { position: 'relative', inset: '', zIndex: '', height: '100%' });
    this.btnFs.textContent = on ? 'Exit fullscreen' : 'Fullscreen';
    setTimeout(() => this.map && this.map.resize(), 100);
  }

  // ------------------------------------------------------- selection
  _onMapClick(ev) {
    const p = fromLngLat(ev.lngLat);
    this.selectCoordinates(p.lat, p.lon, { source: 'click', fly: false });
  }

  /**
   * Select a coordinate (click, GPS, typed, search, saved history...).
   * Never generates a report. Reverse-geocodes in the background.
   * @returns {boolean} false if coordinates are invalid
   */
  selectCoordinates(lat, lon, { source = 'api', fly = true, fields = null, zoom = null } = {}) {
    const v = validateCoords(lat, lon, { wrap: true });
    if (!v.ok) { this._showToast(v.error); return false; }
    const loc = makeLocation({ latitude: v.lat, longitude: v.lon, source, ...(fields || {}) });
    const token = this.store.begin(this.slot, loc, fields ? 'resolved' : 'pending');
    this._placeMarker(loc);
    if (fly && this.map) this.map.flyTo({ center: toLngLat(loc), zoom: zoom || Math.max(this.map.getZoom(), 5), essential: true });
    this._renderPanel();
    this._emit('locationchange', this.store.get(this.slot), this.store.status(this.slot));
    if (!fields) this._reverse(loc, token);
    return true;
  }

  async _reverse(loc, token) {
    if (this._revAbort) this._revAbort.abort();
    const ctrl = (this._revAbort = new AbortController());
    const r = await this.geocoder.reverse(loc.latitude, loc.longitude, { signal: ctrl.signal });
    if (this._destroyed || !this.store.isCurrent(this.slot, token)) return; // stale: a newer click or a clear happened
    if (r.ok && r.resolved) this.store.resolve(this.slot, token, r.fields, 'resolved');
    else if (r.ok) this.store.fail(this.slot, token, 'unresolved');
    else if (r.code === 'aborted') return;
    else { this.store.fail(this.slot, token, 'error'); this._showToast(describeError(r.code)); }
    this._renderPanel();
    this._emit('locationchange', this.store.get(this.slot), this.store.status(this.slot));
  }

  _placeMarker(loc) {
    if (!this.map || !this._ml) return;
    const lngLat = toLngLat(loc);
    if (!this._marker) {
      this._marker = new this._ml.Marker({ element: pinElement(), anchor: 'bottom' }).setLngLat(lngLat).addTo(this.map);
    } else this._marker.setLngLat(lngLat);
  }

  /** Remove the selection for this slot (marker, panel, stored location). */
  clearSelection() {
    if (this._revAbort) this._revAbort.abort();
    this.store.clear(this.slot);
    if (this._marker) { this._marker.remove(); this._marker = null; }
    this._renderPanel();
    this._emit('locationchange', null, '');
  }

  getLocation() { return this.store.get(this.slot); }

  // ------------------------------------------------------------ search
  _setResults(items, msg) {
    this.results.textContent = '';
    if (msg) { this.results.append(el('li', 'gm-msg', msg)); }
    items.forEach((it) => {
      const li = el('li', '', it.label);
      li.tabIndex = 0;
      li.setAttribute('role', 'option');
      const pick = () => this._pickResult(it);
      li.onclick = pick;
      li.onkeydown = (e) => { if (e.key === 'Enter') pick(); };
      this.results.append(li);
    });
    this.results.style.display = (msg || items.length) ? 'block' : 'none';
  }

  async search(query) {
    const q = String(query || '').trim();
    const seq = ++this._searchSeq;
    if (this._searchAbort) this._searchAbort.abort();
    const ctrl = (this._searchAbort = new AbortController());
    this._setResults([], 'Searching…');
    const r = await this.geocoder.forward(q, { signal: ctrl.signal });
    if (seq !== this._searchSeq || this._destroyed) return r; // an older search must not overwrite a newer one
    if (!r.ok) { if (r.code !== 'aborted') this._setResults([], describeError(r.code)); return r; }
    if (!r.results.length) { this._setResults([], 'No places found. Try a different spelling.'); return r; }
    this._setResults(r.results);
    return r;
  }

  _pickResult(item) {
    this._setResults([]);
    this.input.value = item.label;
    const l = item.location;
    const ok = this.selectCoordinates(l.latitude, l.longitude, {
      source: 'search', fly: false,
      fields: { country: l.country, state: l.state, district: l.district, city: l.city, placeName: l.placeName }
    });
    if (!ok || !this.map) return;
    if (item.bbox && item.bbox[0] !== item.bbox[2]) {
      this.map.fitBounds([[item.bbox[0], item.bbox[1]], [item.bbox[2], item.bbox[3]]], { padding: 60, maxZoom: 12, duration: 1000 });
    } else this.map.flyTo({ center: toLngLat(l), zoom: 10 });
  }

  // ----------------------------------------------------------- cleanup
  resize() { if (this.map) this.map.resize(); }
  destroy() {
    this._destroyed = true;
    if (this._revAbort) this._revAbort.abort();
    if (this._searchAbort) this._searchAbort.abort();
    clearTimeout(this._toastT); clearTimeout(this._loadTimer);
    if (this.map) { try { this.map.remove(); } catch (e) { /* ignore */ } this.map = null; }
    this.container.innerHTML = '';
  }
}

export { LocationStore, Geocoder, makeLocation, validateCoords, wrapLon };
