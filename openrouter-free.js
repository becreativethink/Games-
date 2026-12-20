/* =====================================================================
 * OpenRouter FREE models add-on for GeoMind  (https://openrouter.ai)
 * Load AFTER geojavascript.js and apinex-provider.js:
 *   <script src="apinex-provider.js"></script>
 *   <script src="openrouter-free.js"></script>
 * Works in geomind.html and admin-dashboard.html. Nothing in
 * geojavascript.js is edited; remove the <script> line to remove it.
 *
 * What it does
 *  1. Adds a built-in list of OpenRouter ":free" text models (checked 15-18 Dec 2026)
 *     under the existing OpenRouter group (Settings) and the admin dropdown.
 *  2. Tries to refresh that list live from OpenRouter's public /models endpoint
 *     (no key needed), keeps only free, text-output models, caches it 12 h.
 *     If the request fails the built-in list is used. Free models come and go often.
 *  3. Calls free models with extra care: reasoning models that return empty text,
 *     upstream rate limits (429), "no endpoints" (404) and 5xx errors automatically
 *     move to the next free model (max 3 tries). Key problems (401), no credit (402)
 *     and the account's DAILY free cap are reported at once with a clear message.
 *
 * OpenRouter free limits (per OpenRouter account/key, shared by ALL :free models):
 *   20 requests/minute; 50 requests/day with < $10 lifetime credit,
 *   1000 requests/day once >= $10 credit has been bought. Failed calls count.
 *   Some free providers may log prompts or train on them: avoid private data.
 * ===================================================================== */
(function () {
  'use strict';
  var ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
  var LIST_URL = 'https://openrouter.ai/api/v1/models';
  var CACHE_KEY = 'gm_or_free_v1', CACHE_MS = 12 * 3600 * 1000;
  var ATTEMPT_MS = 20000, TOTAL_MS = 50000;
  var g = typeof window !== 'undefined' ? window : globalThis;

  // Built-in fallback list: ids that two or more independent lists showed in mid-Dec 2026.
  var BUILTIN = [
    ['openrouter/free', 'Auto free router', 'OpenRouter picks an available free model for each request'],
    ['z-ai/glm-5.3:free', 'GLM 5.3', 'Strong general + coding model, 1M context'],
    ['nvidia/nemotron-3-ultra-550b-a55b:free', 'Nemotron 3 Ultra 550B', 'Very large NVIDIA reasoning model, 1M context'],
    ['nvidia/nemotron-3.5-super-vl:free', 'Nemotron 3.5 Super VL', 'NVIDIA vision-language model, 1M context'],
    ['nvidia/nemotron-3.5-lightning:free', 'Nemotron 3.5 Lightning', 'Fast NVIDIA model, 1M context'],
    ['nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', 'Nemotron 3 Nano Omni 30B', 'Compact NVIDIA reasoning model'],
    ['google/gemma-4-31b-it:free', 'Gemma 4 31B', 'Google Gemma 4 instruct, 262K context'],
    ['google/gemma-4-26b-a4b-it:free', 'Gemma 4 26B A4B', 'Google Gemma 4 mixture-of-experts, 262K context'],
    ['recursive/flint-v1.1:free', 'Flint v1.1', 'Coding-focused text model, 262K context'],
    ['liquid/lfm-3-1.7b:free', 'Liquid LFM 3 1.7B', 'Very small and fast; weaker for long reports']
  ];
  // Never offered for reports: tool-call-only / media models.
  var BLOCK = /toolcall|lyria|image|audio|embed|moderation|whisper|tts/i;
  // Preferred fallbacks, in order, when the chosen free model fails.
  var FALLBACK_ORDER = ['openrouter/free', 'z-ai/glm-5.3:free', 'google/gemma-4-31b-it:free', 'nvidia/nemotron-3-ultra-550b-a55b:free'];

  var models = BUILTIN.map(function (m) { return { id: m[0], label: m[1] + ' (free)', desc: 'OpenRouter free — ' + m[2] }; });
  function known(id) { return models.some(function (m) { return m.id === id; }); }
  function isFree(id) { return typeof id === 'string' && (/:free$/.test(id) || id === 'openrouter/free'); }

  /* ---------- registration in the main app ---------- */
  function registerMain() {
    var ok = false; try { ok = typeof AI_MODELS !== 'undefined' && Array.isArray(AI_MODELS); } catch (e) {}
    if (!ok) return;
    models.forEach(function (m) {
      if (!AI_MODELS.some(function (x) { return x.id === m.id; })) AI_MODELS.push({ id: m.id, provider: 'openrouter', label: m.label, desc: m.desc });
    });
    try { if (typeof buildModelSelector === 'function' && document.getElementById('settingsModel')) buildModelSelector(); } catch (e) {}
  }

  /* ---------- registration in the admin dashboard ---------- */
  function registerAdmin() {
    try {
      var sel = document.getElementById('adminModelSelect');
      if (typeof ADMIN_MODELS !== 'undefined' && Array.isArray(ADMIN_MODELS)) {
        models.forEach(function (m) { if (ADMIN_MODELS.indexOf(m.id) === -1) ADMIN_MODELS.push(m.id); });
      }
      if (!sel) return;
      var og = sel.querySelector('optgroup[data-orfree]');
      if (!og) { og = document.createElement('optgroup'); og.label = 'OpenRouter FREE (limited requests/day)'; og.setAttribute('data-orfree', '1'); sel.appendChild(og); }
      var have = {}; Array.prototype.forEach.call(sel.options, function (o) { have[o.value] = 1; });
      models.forEach(function (m) {
        if (have[m.id]) { // already listed elsewhere (e.g. "More models"): move it here so it is easy to find
          var ex = sel.querySelector('option[value="' + m.id.replace(/"/g, '') + '"]'); if (ex && ex.parentNode !== og) og.appendChild(ex); return;
        }
        var o = document.createElement('option'); o.value = m.id; o.textContent = m.label + ' \u2014 ' + m.id; og.appendChild(o);
      });
    } catch (e) { console.warn('[openrouter-free] admin setup skipped', e); }
  }

  /* ---------- live list refresh ---------- */
  function applyLive(list) {
    var added = 0;
    list.forEach(function (m) {
      if (!m || typeof m.id !== 'string' || !/:free$/.test(m.id) || BLOCK.test(m.id) || known(m.id)) return;
      var arch = m.architecture || {}, out = arch.output_modalities || ['text'], inp = arch.input_modalities || ['text'];
      if (out.length !== 1 || out[0] !== 'text' || inp.indexOf('text') === -1) return;
      var p = m.pricing || {}; if (Number(p.prompt) !== 0 || Number(p.completion) !== 0) return;
      if ((m.context_length || 0) < 8000) return;
      models.push({ id: m.id, label: String(m.name || m.id).replace(/\s*\(free\)\s*$/i, '').slice(0, 60) + ' (free)', desc: 'OpenRouter free — live list' });
      added++;
    });
    if (added) { registerMain(); registerAdmin(); }
    return added;
  }
  function refresh() {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    if (cached && Date.now() - cached.t < CACHE_MS && Array.isArray(cached.d)) { applyLive(cached.d); return Promise.resolve('cache'); }
    if (typeof fetch !== 'function') return Promise.resolve('nofetch');
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 7000);
    return fetch(LIST_URL, ctrl ? { signal: ctrl.signal } : {}).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); })
      .then(function (j) {
        var d = (j && Array.isArray(j.data) ? j.data : []).filter(function (m) { return m && /:free$/.test(m.id || ''); });
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
        applyLive(d); return 'live';
      }).catch(function () { return 'builtin'; }).then(function (s) { clearTimeout(timer); return s; });
  }

  /* ---------- request with retry on the next free model ---------- */
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function callOne(prompt, key, model) {
    var headers = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key, 'X-Title': 'GeoMind' };
    try { if (typeof location !== 'undefined' && location.origin && location.origin !== 'null') headers['HTTP-Referer'] = location.origin; } catch (e) {}
    // Free models can queue for a long time. Give each attempt 20 s, then move on (a timeout is retryable).
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null, timedOut = false;
    var timer = setTimeout(function () { timedOut = true; if (ctrl) ctrl.abort(); }, ATTEMPT_MS);
    var resp, raw = '';
    try {
      resp = await fetch(ENDPOINT, { method: 'POST', headers: headers, signal: ctrl ? ctrl.signal : undefined, body: JSON.stringify({ model: model, messages: [{ role: 'user', content: prompt }], max_tokens: 4096, temperature: 0.3 }) });
      raw = await resp.text();
    } catch (err) {
      clearTimeout(timer);
      if (timedOut) { var et = new Error('timeout'); et.status = 'timeout'; throw et; }
      if (resp) { /* body read failed: treat as bad gateway */ var eb = new Error('connection dropped'); eb.status = 502; throw eb; }
      throw err; // real network/CORS failure
    }
    clearTimeout(timer);
    var data = null; try { data = JSON.parse(raw); } catch (e) {}
    var errText = (data && data.error && (data.error.message || JSON.stringify(data.error))) || raw.slice(0, 200);
    if (!resp.ok) { var er = new Error(errText); er.status = resp.status; er.body = raw; throw er; }
    if (data && data.error) { var e2 = new Error(errText); e2.status = data.error.code || 502; e2.body = raw; throw e2; } // errors can arrive with HTTP 200
    var c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (Array.isArray(c)) c = c.map(function (p) { return (p && p.text) || ''; }).join('');
    if (!c || !String(c).trim()) { var e3 = new Error('empty answer'); e3.status = 'empty'; throw e3; }
    return String(c);
  }
  // The app turns any error text containing words like 429/quota/invalid into a vague message and hides the rest.
  // A zero-width space inside those words keeps them readable but stops that rewriting, so the real reason is shown.
  function defuse(t) { return String(t).replace(/(429|401|402|403|404|503|quota|rate.?limit|invalid|unauthorized|forbidden|unavailable|loading|json|parse|fetch|network|timeout|aborted|api key)/ig, function (m) { return m.charAt(0) + '\u200b' + m.slice(1); }); }
  function detail(e) {
    var d = ''; try { var j = JSON.parse(e.body || ''); var er = j.error || {}, md = er.metadata || {};
      d = [md.provider_name, md.raw && String(md.raw).slice(0, 110), er.message && String(er.message).slice(0, 80)].filter(Boolean).join(': '); } catch (x) {}
    return (e.status + (d ? ' ' + d : (e.message ? ' ' + String(e.message).slice(0, 90) : ''))).trim();
  }
  function friendly(status, model, body) {
    var b = String(body || '').toLowerCase();
    if (status === 401 || status === 403 && /key|auth/.test(b)) return 'OpenRouter rejected the API key (' + status + '). Check the key (starts with sk-or-) in Settings.';
    if (status === 402) return 'OpenRouter needs credit for this request (402). Free models still need a valid key; add a little credit or choose another provider.';
    if (status === 429 && /per-day|per day|daily/.test(b)) return 'OpenRouter free daily limit reached (50 requests/day, or 1000 after buying $10 credit). It resets at midnight UTC. Try again tomorrow or choose another provider.';
    if (status === 429) return 'OpenRouter free models are busy right now (too many requests). Tried up to 3 free models. Wait a minute and try again, pick another provider, or use a paid model.';
    if (status === 404) return 'OpenRouter has no free endpoint for "' + model + '" right now (404). Choose another free model.';
    if (status === 'timeout') return 'The free OpenRouter models did not answer in time. Free models are often overloaded. Try again in a minute or pick another provider.';
    if (status === 'empty') return 'The free model returned no text. Try again or choose another model.';
    return 'OpenRouter error ' + status + ': ' + String(body || '').slice(0, 120);
  }
  async function callFree(prompt, apiKey, model) {
    var key = String(apiKey || '').trim();
    if (!key) throw new Error('No API key available for OpenRouter. Add your OpenRouter key (starts with sk-or-) in Settings.');
    var chain = [model]; FALLBACK_ORDER.forEach(function (f) { if (chain.indexOf(f) === -1 && chain.length < 3 && (f === 'openrouter/free' || known(f))) chain.push(f); });
    var last = null, t0 = Date.now(), tried = [];
    for (var i = 0; i < chain.length; i++) {
      if (i && Date.now() - t0 > TOTAL_MS - ATTEMPT_MS) break; // do not make the user wait minutes
      try { if (i) console.log('[openrouter-free] falling back to ' + chain[i]); return await callOne(prompt, key, chain[i]); }
      catch (e) {
        if (e instanceof TypeError) throw e; // network/CORS: handled by caller wrapper
        last = e; tried.push(chain[i] + ' -> ' + detail(e)); var s = e.status, b = String(e.body || '').toLowerCase();
        var retry = s === 'empty' || s === 'timeout' || s === 404 || s === 408 || (typeof s === 'number' && s >= 500) || (s === 429 && !/per-day|per day|daily/.test(b));
        if (!retry) break;
        if (s === 429) await sleep(1200);
      }
    }
    try { console.warn('[openrouter-free] all attempts failed:', tried); } catch (x) {}
    throw new Error(friendly(last && last.status, model, last && last.body) + (tried.length ? ' Details: ' + defuse(tried.join(' | ')) : ''));
  }
  g.callOpenRouterFree = callFree;

  /* ---------- route free ids through callFree ---------- */
  if (typeof g.callAI === 'function') {
    var prev = g.callAI;
    g.callAI = async function (prompt, apiKey, modelId) {
      if (!isFree(modelId)) return prev.apply(this, arguments);
      if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('No internet connection. Check your network and try again.');
      try { console.log('[callAI] provider=openrouter(free) model=' + modelId); return await callFree(prompt, apiKey, modelId); }
      catch (e) {
        if (e instanceof TypeError && /Failed to fetch|NetworkError|net::ERR_/.test(e.message)) throw new Error('Network error: Could not reach the AI server (OpenRouter). Check your connection or try a different provider in Settings.');
        throw e;
      }
    };
  }

  registerMain();
  function onReady() { registerAdmin(); refresh(); }
  if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady); else onReady(); }
  g.__orFree = { models: models, refresh: refresh };
})();
