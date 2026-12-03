// =====================================================================
// GeoMind map engine - configuration
// Edit values here. Nothing else needs to change to switch provider.
//
// NOTE ON SECRETS: this site is static (GitHub Pages + Firebase), there is
// no server. Anything in this file is visible to every visitor. Only put
// keys here that are meant to be public (a CARTO basemap key, restricted
// to your domain in the CARTO dashboard).
// =====================================================================

export const GM_MAP_CONFIG = {
  // MapLibre GL JS v5 (v5 is required for the 3D globe projection).
  // The first URL is tried first, the second is a fallback.
  maplibre: {
    js: [
      'https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.js',
      'https://cdn.jsdelivr.net/npm/maplibre-gl@5/dist/maplibre-gl.js'
    ],
    css: [
      'https://unpkg.com/maplibre-gl@5/dist/maplibre-gl.css',
      'https://cdn.jsdelivr.net/npm/maplibre-gl@5/dist/maplibre-gl.css'
    ]
  },

  // Vector style provider. CARTO styles are built from OpenStreetMap data and
  // include country + state boundaries, country names, cities, rivers, lakes.
  style: {
    provider: 'carto',
    cartoStyle: 'dark-matter-gl-style', // or 'positron-gl-style' | 'voyager-gl-style'
    cartoKey: 'cb1_5j62_1_d91e51f3a63c90d1629c1292',
    // Backup used automatically if the vector style above is refused or does not load (raster tiles, same CARTO key).
    rasterFallback: 'https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png',
    url: '' // if set, overrides everything above (any MapLibre style.json URL)
  },

  // Forward + reverse geocoding. Nominatim usage policy: max 1 request per
  // second, no search-as-you-type. The engine enforces both.
  geocoder: {
    provider: 'nominatim',
    baseUrl: 'https://nominatim.openstreetmap.org',
    language: 'en',
    minIntervalMs: 1100,
    timeoutMs: 8000,
    retries: 1,
    retryDelayMs: 1200,
    reverseZoom: 10,
    searchLimit: 6
  },

  view: {
    center: [78.96, 20.59], // [longitude, latitude]
    zoom: 3,
    globeZoom: 1.6,
    minZoom: 0.8,
    maxZoom: 18
  },

  attribution: '© CARTO © OpenStreetMap contributors'
};

/** Build the style.json URL from the style config. */
export function resolveStyleUrl(style) {
  if (style && style.url) return style.url;
  const name = (style && style.cartoStyle) || 'dark-matter-gl-style';
  const key = style && style.cartoKey ? '?key=' + encodeURIComponent(style.cartoKey) : '';
  return 'https://basemaps.cartocdn.com/gl/' + name + '/style.json' + key;
}
