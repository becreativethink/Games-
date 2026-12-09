/* =====================================================================
 * APInex provider add-on for GeoMind  (https://apinex.bond)
 * Load AFTER geojavascript.js (same way as carto-key.js):
 *   <script src="geojavascript.js"></script>
 *   <script src="apinex-provider.js"></script>
 * Also works in admin-dashboard.html (adds models to the admin dropdowns).
 *
 * - OpenAI-compatible endpoint: POST https://api.apinex.bond/v1/chat/completions
 * - Auth: Authorization: Bearer sk-apx...
 * - Model ids below were taken from apinex.bond/llms-full.txt. Free models
 *   need the "free/" prefix. Free tier = 15 requests/minute per account.
 * Nothing in geojavascript.js is edited: this file only adds entries and
 * wraps callAI(), so removing the <script> line removes the provider.
 * ===================================================================== */
(function () {
  'use strict';
  var ENDPOINT = 'https://api.apinex.bond/v1/chat/completions';

  var FREE = [
    ['free/gemini-3.1-pro', 'Gemini 3.1 Pro (Free)'],
    ['free/gemini-3.8-flash', 'Gemini 3.8 Flash (Free)'],
    ['free/gemini-4-hydrogen', 'Gemini 4 Hydrogen (Free)'],
    ['free/claude-sonnet-4.6', 'Claude Sonnet 4.6 (Free)'],
    ['free/claude-opus-4.6', 'Claude Opus 4.6 (Free)'],
    ['free/deepseek-v4-pro-0813', 'DeepSeek V4 Pro (Free)'],
    ['free/deepseek-v4-flash-0731', 'DeepSeek V4 Flash (Free)'],
    ['free/deepseek-v4.1-flash', 'DeepSeek V4.1 Flash (Free)'],
    ['free/glm-5.3', 'GLM 5.3 (Free)'],
    ['free/glm-5.3-flash', 'GLM 5.3 Flash (Free)'],
    ['free/glm-5.3-flashx', 'GLM 5.3 FlashX (Free)'],
    ['free/gpt-6-luna', 'GPT-6 Luna (Free)'],
    ['free/kimi-k3', 'Kimi K3 (Free)'],
    ['free/kimi-k2.8', 'Kimi K2.8 (Free)'],
    ['free/qwen-3.8-max', 'Qwen 3.8 Max (Free)'],
    ['free/minimax-m3', 'MiniMax M3 (Free)'],
    ['free/minimax-m3.1-flash', 'MiniMax M3.1 Flash (Free)'],
    ['free/mimo-v2.6-pro', 'MiMo V2.6 Pro (Free)'],
    ['free/mimo-v2.6-flash', 'MiMo V2.6 Flash (Free)'],
    ['free/muse-spark-1.3', 'Muse Spark 1.3 (Free)'],
    ['free/hy4', 'HY 4 (Free)'],
    ['free/hy4-flash', 'HY 4 Flash (Free)'],
    ['free/drex-v2.0', 'Drex 2.0 (Free)'],
    ['free/jev-1.13', 'Jev 1.13 (Free)']
  ];
  var PAID = [
    ['claude-opus-5.5', 'Claude Opus 5.5', 'paid'],
    ['claude-sonnet-5.5', 'Claude Sonnet 5.5', 'paid'],
    ['gpt-6.1-sol', 'GPT 6.1 Sol', 'paid'],
    ['grok-4.7', 'Grok 4.7', 'paid'],
    ['deepseek-v4-flash', 'DeepSeek V4 Flash', 'paid'],
    ['drex-v2.0', 'Drex 2.0', 'paid'],
    ['jev-1.13', 'Jev 1.13', 'paid']
  ];
  var MODELS = FREE.map(function (m) { return { id: m[0], label: m[1], desc: 'APInex free tier (15 requests/min, daily allowance)' }; })
    .concat(PAID.map(function (m) { return { id: m[0], label: m[1], desc: 'APInex pay-as-you-go (uses your APInex balance)' }; }));

  /* ---------- 1. main app: register provider + models ---------- */
  var g = typeof window !== 'undefined' ? window : globalThis;
  var hasModels = false, hasLabels = false;
  try { hasModels = typeof AI_MODELS !== 'undefined' && Array.isArray(AI_MODELS); } catch (e) {}
  try { hasLabels = typeof PROVIDER_LABELS !== 'undefined' && PROVIDER_LABELS; } catch (e) {}

  if (hasModels) {
    MODELS.forEach(function (m) {
      if (!AI_MODELS.some(function (x) { return x.id === m.id; })) {
        AI_MODELS.push({ id: m.id, provider: 'apinex', label: m.label, desc: m.desc });
      }
    });
    if (hasLabels) PROVIDER_LABELS.apinex = '\uD83D\uDFE6 APInex (many models, 1 key)';
    try { if (typeof buildModelSelector === 'function' && document.getElementById('settingsModel')) buildModelSelector(); } catch (e) { /* settings page not ready yet; it builds later */ }
  }

  /* ---------- 2. request function ---------- */
  async function callApinex(prompt, apiKey, model) {
    var key = String(apiKey || '').trim(); // stray spaces/newlines in a saved key make fetch throw
    if (!key) throw new Error('No API key available for APInex. Add your APInex key (starts with sk-apx) in Settings.');
    var resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({ model: model, messages: [{ role: 'user', content: prompt }], max_tokens: 4096, temperature: 0.3 })
    });
    if (!resp.ok) {
      var body = '';
      try { body = (await resp.text()).substring(0, 160); } catch (e) {}
      if (resp.status === 401) throw new Error('APInex rejected the API key (401). Check the sk-apx key in Settings.');
      if (resp.status === 402) throw new Error('APInex balance is empty (402). Top up at apinex.bond or choose a free/ model or another provider.');
      if (resp.status === 429) throw new Error('APInex rate limit reached (429). The free tier allows 15 requests per minute. Wait a minute and try again.');
      if (resp.status === 404) throw new Error('APInex model "' + model + '" was not found (404). Choose a different APInex model.');
      throw new Error('APInex API error ' + resp.status + ': ' + body);
    }
    var data = await resp.json();
    var text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    return text || '';
  }
  g.callApinex = callApinex;

  /* ---------- 3. route apinex models through callApinex ---------- */
  if (typeof g.callAI === 'function') {
    var originalCallAI = g.callAI;
    var isApinex = function (id) { return typeof id === 'string' && MODELS.some(function (m) { return m.id === id; }) && (id.indexOf('free/') === 0 || hasModels && AI_MODELS.some(function (x) { return x.id === id && x.provider === 'apinex'; })); };
    g.callAI = async function (prompt, apiKey, modelId) {
      if (!isApinex(modelId)) return originalCallAI.apply(this, arguments);
      if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('No internet connection. Check your network and try again.');
      try {
        console.log('[callAI] provider=apinex model=' + modelId);
        return await callApinex(prompt, apiKey, modelId);
      } catch (e) {
        if (e instanceof TypeError && /Failed to fetch|NetworkError|net::ERR_/.test(e.message)) {
          // Same wording the app already understands. Also what a browser shows when CORS blocks the call.
          throw new Error('Network error: Could not reach the AI server (APInex). Check your connection or try a different provider in Settings.');
        }
        throw e;
      }
    };
  }

  /* ---------- 4. admin dashboard: add models to its dropdowns ---------- */
  function adminSetup() {
    try {
      if (typeof ADMIN_MODELS !== 'undefined' && Array.isArray(ADMIN_MODELS)) {
        MODELS.forEach(function (m) { if (ADMIN_MODELS.indexOf(m.id) === -1) ADMIN_MODELS.push(m.id); });
      }
      var sel = document.getElementById('adminModelSelect');
      if (sel && !sel.querySelector('optgroup[data-apinex]')) {
        var og = document.createElement('optgroup');
        og.label = 'APInex (many models, 1 key)';
        og.setAttribute('data-apinex', '1');
        MODELS.forEach(function (m) { var o = document.createElement('option'); o.value = m.id; o.textContent = m.label + ' \u2014 ' + m.id; og.appendChild(o); });
        sel.appendChild(og);
      }
      var tp = document.getElementById('newTrialProvider');
      if (tp && !tp.querySelector('option[value="apinex"]')) {
        var op = document.createElement('option'); op.value = 'apinex'; op.textContent = 'APInex'; tp.appendChild(op);
      }
    } catch (e) { console.warn('[apinex] admin setup skipped', e); }
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adminSetup); else adminSetup();
  }
})();
