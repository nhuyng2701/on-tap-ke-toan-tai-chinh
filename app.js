/* ===================================================================
   Kế toán tài chính – ứng dụng ôn tập
   Dữ liệu chương nằm trong data/chXX.js (window.CHAPTERS)
   =================================================================== */
'use strict';
const CH = (window.CHAPTERS || []).sort((a, b) => a.num - b.num);
const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/* ---------- Lưu trữ cục bộ ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ktc_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem('ktc_' + k, JSON.stringify(v)); }
};
/* Nhà cung cấp AI: Claude (Anthropic), Gemini (Google), Groq, Grok (xAI) */
const PROVIDERS = {
  claude: { name: 'Claude (Anthropic)', host: 'api.anthropic.com', keyHint: 'sk-ant-…', keyUrl: 'console.anthropic.com → API Keys', def: 'claude-opus-5-5',
    models: [['claude-opus-5-5', 'Claude Opus 5.5 – chính xác nhất (mặc định)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 – cân bằng tốc độ/chi phí'], ['claude-haiku-5-5', 'Claude Haiku 5.5 – nhanh, rẻ nhất']] },
  gemini: { name: 'Gemini (Google)', host: 'generativelanguage.googleapis.com', keyHint: 'AIza… hoặc AQ.…', keyUrl: 'aistudio.google.com → Get API key', def: 'gemini-flash-latest',
    models: [['gemini-flash-latest', 'Gemini Flash (bản mới nhất) – nhanh, rẻ (mặc định)'], ['gemini-pro-latest', 'Gemini Pro (bản mới nhất) – chấm kỹ hơn, cần bật thanh toán'], ['gemini-3.8-flash', 'Gemini 3.8 Flash'], ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash-Lite – rẻ nhất']] },
  grok: { name: 'Grok (xAI)', host: 'api.x.ai', keyHint: 'xai-…', keyUrl: 'console.x.ai → API Keys', def: 'grok-4.7',
    models: [['grok-4.7', 'Grok 4.7 (mặc định)']] },
  groq: { name: 'Groq', host: 'api.groq.com', keyHint: 'gsk_…', keyUrl: 'console.groq.com → API Keys', def: 'openai/gpt-oss-120b',
    models: [['openai/gpt-oss-120b', 'GPT-OSS 120B – chấm kỹ, trả lời rất nhanh (mặc định)'], ['openai/gpt-oss-20b', 'GPT-OSS 20B – nhanh, rẻ hơn'], ['llama-3.3-70b-versatile', 'Llama 3.3 70B'], ['llama-3.1-8b-instant', 'Llama 3.1 8B – nhanh nhất, chấm sơ bộ']] }
};
const settings = () => {
  const raw = store.get('settings', {});
  const s = Object.assign({ provider: 'claude', keys: {}, models: {}, effort: 'medium' }, raw);
  s.keys = Object.assign({}, s.keys); s.models = Object.assign({}, s.models);
  if (raw.apiKey && !s.keys.claude) s.keys.claude = raw.apiKey;          // tương thích cài đặt cũ
  if (raw.model && !s.models.claude) s.models.claude = raw.model;
  if (!PROVIDERS[s.provider]) s.provider = 'claude';
  s.apiKey = s.keys[s.provider] || '';
  s.model = s.models[s.provider] || PROVIDERS[s.provider].def;
  return s;
};
const history = () => store.get('history', []);
function addHistory(rec) { const h = history(); h.unshift(Object.assign({ t: Date.now() }, rec)); store.set('history', h.slice(0, 300)); }

/* ---------- Tiện ích ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chById = id => CH.find(c => c.id === id);
const fmtDate = t => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
const htmlToText = h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('td,th').forEach(c => c.append(' | ')); d.querySelectorAll('tr,p,li,div,br,h4').forEach(c => c.append('\n')); return d.textContent.replace(/\n{3,}/g, '\n\n').trim(); };
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const chLabel = c => c.num === 0 ? 'Chuyên đề' : 'Chương ' + c.num;
function bestScore(chId) { const s = history().filter(h => h.kind === 'quiz' && h.ch === chId).map(h => h.score10); return s.length ? Math.max(...s) : null; }
function ringStyle(p) { return `background:conic-gradient(var(--sage) ${p * 3.6}deg, var(--paper-2) 0)`; }
function md(t) { // markdown tối giản cho phản hồi AI
  const lines = esc(t).split('\n'); let out = '', inList = false;
  for (let l of lines) {
    l = l.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
    if (/^\s*[-*•]\s+/.test(l)) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + l.replace(/^\s*[-*•]\s+/, '') + '</li>'; continue; }
    if (inList) { out += '</ul>'; inList = false; }
    if (/^#{1,4}\s/.test(l)) out += '<h4>' + l.replace(/^#+\s/, '') + '</h4>';
    else if (l.trim()) out += '<p>' + l + '</p>';
  }
  return out + (inList ? '</ul>' : '');
}

/* ---------- Gọi AI (chấm điểm) ---------- */
// opts.effort: ghi đè mức suy luận (vd 'low' khi kiểm tra kết nối); opts.timeout: thời gian chờ tối đa (ms)
async function callClaude(system, user, maxTokens = 8000, opts = {}) {
  const s = settings();
  if (!s.apiKey) throw new Error('Chưa có API key ' + PROVIDERS[s.provider].name + '. Vào mục "Cài đặt AI" để nhập key.');
  aiNotice = ''; aiUsedModel = '';
  s.effort = opts.effort || s.effort || 'medium';
  // Gemini trả lời dạng luồng nên cho chờ lâu hơn khi mức suy luận cao
  aiTimeout = opts.timeout || (s.provider === 'gemini' ? ({ low: 120000, medium: 240000, high: 360000 }[s.effort] || 240000) : 180000);
  if (s.provider === 'gemini') return callGemini(s, system, user, maxTokens);
  if (s.provider === 'grok') return callGrok(s, system, user, maxTokens);
  if (s.provider === 'groq') return callGroq(s, system, user, maxTokens);
  const body = {
    model: s.model, max_tokens: maxTokens, system,
    messages: [{ role: 'user', content: user }],
    output_config: { effort: s.effort }
  };
  const headers = {
    'content-type': 'application/json',
    'x-api-key': s.apiKey,
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true'
  };
  // Tự chuyển sang mô hình dự phòng nếu yêu cầu bị bộ lọc an toàn từ chối
  if (/^claude-(opus-5-5|sonnet-5-5|fable-5-[12])$/.test(s.model)) { headers['anthropic-beta'] = 'server-side-fallback-2026-07-01'; body.fallbacks = 'default'; }
  let r;
  try { r = await fetchT('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body: JSON.stringify(body) }); }
  catch (e) { throw netErr(e, 'Claude'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const m = (j.error && j.error.message) || r.statusText;
    if (r.status === 401) throw new Error('API key không hợp lệ (401). ' + m);
    if (r.status === 429) throw new Error('Vượt giới hạn tốc độ (429), thử lại sau ít phút. ' + m);
    if (r.status === 404) throw new Error('Không tìm thấy mô hình "' + s.model + '" (404). Chọn mô hình khác trong Cài đặt AI.');
    throw new Error('Lỗi API ' + r.status + ': ' + m);
  }
  if (j.stop_reason === 'refusal') throw new Error('Mô hình từ chối yêu cầu này. Hãy thử diễn đạt lại bài làm.');
  const text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
  if (!text) throw new Error('AI không trả về nội dung (stop_reason: ' + j.stop_reason + ').');
  return text;
}
let aiStatus = () => {}; // hiển thị tiến trình (đang thử lại…) – trang gọi AI có thể gán hàm này
let aiTimeout = 180000;
const sleep = ms => new Promise(res => setTimeout(res, ms));
const BUSY = [498, 500, 502, 503, 504, 529]; // 498: Groq hết dung lượng tạm thời
// fetch có giới hạn thời gian chờ
async function fetchT(url, init, ms = aiTimeout) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, Object.assign({}, init, { signal: ctl.signal })); }
  catch (e) { if (e.name === 'AbortError') { const x = new Error('timeout'); x.timeout = ms; throw x; } throw e; }
  finally { clearTimeout(t); }
}
function netErr(e, who) {
  if (e.timeout) { const x = new Error('Máy chủ ' + who + ' không phản hồi sau ' + Math.round(e.timeout / 1000) + ' giây. Hãy thử lại, giảm "Mức suy luận" xuống Thấp, hoặc chọn mô hình nhanh hơn.'); x.isTimeout = true; return x; }
  return new Error('Không kết nối được tới máy chủ ' + who + '. Kiểm tra Internet. (' + e.message + ')');
}
// Đếm ngược từng giây trên nút/ô trạng thái trong lúc chờ thử lại
async function countdown(ms, fmt) { for (let left = Math.ceil(ms / 1000); left > 0; left--) { aiStatus(fmt(left)); await sleep(1000); } }
// Thời gian máy chủ đề nghị chờ (giây): header Retry-After, RetryInfo của Google hoặc "retry in Xs" trong thông báo
function retryAfterSec(r, j) {
  const h = parseFloat(r.headers.get('retry-after')); if (h > 0) return h;
  const err = Array.isArray(j) ? j[0] && j[0].error : j && j.error;
  const ri = err && Array.isArray(err.details) && err.details.find(d => d && d.retryDelay);
  if (ri) { const s = parseFloat(ri.retryDelay); if (s > 0) return s; }
  const m = /retry in\s+([\d.]+)s/i.exec((err && err.message) || ''); return m ? +m[1] : 0;
}
// onStream(r): nếu có, đọc câu trả lời dạng luồng (SSE) khi máy chủ trả 200; thời gian chờ tính cho cả lúc đọc luồng
async function postJSON(url, headers, body, who, model, retries = 2, onStream = null) {
  let r, j;
  for (let attempt = 0; ; attempt++) {
    const ms = aiTimeout, ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), ms);
    try {
      try { r = await fetch(url, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, headers), body: JSON.stringify(body), signal: ctl.signal }); }
      catch (e) { throw netErr(e.name === 'AbortError' ? { timeout: ms } : e, who); }
      if (r.ok && onStream) {
        try { return await onStream(r); }
        catch (e) { if (e.name === 'AbortError') throw netErr({ timeout: ms }, who); throw e; }
      }
      j = await r.json().catch(() => ({}));
    } finally { clearTimeout(timer); }
    if (attempt >= retries) break;
    const ra = retryAfterSec(r, j);
    if (BUSY.includes(r.status)) {
      // Máy chủ quá tải tạm thời → chờ tăng dần (có chút ngẫu nhiên để không dồn cùng lúc) rồi tự thử lại
      const wait = Math.min(ra > 0 ? ra * 1000 : ([4000, 8000, 15000][attempt] || 15000), 30000) + Math.random() * 1500;
      await countdown(wait, left => 'Máy chủ ' + who + ' đang quá tải – tự thử lại sau ' + left + ' giây (' + model + ', lần ' + (attempt + 2) + '). Bài làm vẫn được giữ nguyên.');
      continue;
    }
    // Vượt giới hạn tốc độ theo phút (không phải hết hạn mức ngày) → chờ đúng thời gian Google đề nghị rồi thử lại
    const em = JSON.stringify(j.error || j || '');
    if (r.status === 429 && ra > 0 && ra <= 60 && !/limit:\s*0\b|PerDay/i.test(em)) {
      await countdown(ra * 1000 + 1000, left => 'Đã chạm giới hạn số lượt/phút của ' + who + ' – tự thử lại sau ' + left + ' giây…');
      continue;
    }
    break;
  }
  if (!r.ok) {
    const err = Array.isArray(j) ? j[0] && j[0].error : j.error;
    const m = (err && (err.message || (typeof err === 'string' ? err : ''))) || j.message || r.statusText;
    if (r.status === 401 || r.status === 403 || (r.status === 400 && /api key/i.test(m))) throw new Error('API key ' + who + ' không hợp lệ hoặc không có quyền (' + r.status + '). ' + m);
    const fail = msg => { const e = new Error(msg); e.status = r.status; e.raw = m; return e; };
    if (r.status === 429) {
      const zero = /limit:\s*0\b/.test(m), free = /free_tier/i.test(m);
      const w = m.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:([\d.]+)s)?/i);
      const waitTxt = w && (w[1] || w[2] || w[3]) ? ' Thử lại sau khoảng ' + [w[1] && w[1] + ' giờ', w[2] && w[2] + ' phút', !w[1] && !w[2] && w[3] && Math.ceil(+w[3]) + ' giây'].filter(Boolean).join(' ') + '.' : '';
      let msg;
      if (zero) msg = 'Mô hình "' + model + '" không có hạn mức miễn phí với API key này (Google đặt giới hạn 0 cho tài khoản miễn phí). Hãy chọn mô hình Gemini Flash, hoặc bật thanh toán (billing) cho key trong Google AI Studio.';
      else if (free) msg = 'Đã dùng hết hạn mức miễn phí của ' + who + ' cho mô hình "' + model + '".' + waitTxt + ' Có thể chọn mô hình khác hoặc bật thanh toán.';
      else msg = 'Vượt giới hạn tốc độ/hạn mức của ' + who + ' (429).' + waitTxt;
      const e = fail(msg); e.zeroQuota = zero; throw e;
    }
    if (r.status === 404) throw fail('Không tìm thấy mô hình "' + model + '" (404). Chọn mô hình khác trong Cài đặt AI.');
    if (BUSY.includes(r.status)) { const e = fail('Máy chủ ' + who + ' đang quá tải (' + r.status + '). Đây là lỗi tạm thời từ phía nhà cung cấp, không phải do key hay ứng dụng. Ứng dụng đã tự thử lại nhưng vẫn quá tải – vui lòng thử lại sau vài phút, hoặc chọn mô hình/nhà cung cấp khác.'); e.busy = true; throw e; }
    throw fail('Lỗi API ' + who + ' ' + r.status + ': ' + m);
  }
  return j;
}
let aiNotice = '', aiUsedModel = ''; // thông báo khi ứng dụng tự đổi mô hình
// Cách đặt mức suy luận mà từng mô hình Gemini chấp nhận (ghi nhớ trong phiên). Thử lần lượt:
// thinkingLevel theo lựa chọn → (Trung bình) thinkingLevel "low" → thinkingBudget → không gửi.
// Không bỏ hẳn tham số ngay, vì khi không có tham số Gemini tự suy nghĩ ở mức cao nhất → rất chậm.
const THINK_MODE = {};
const THINK_BUDGET = { low: 1024, medium: 4096, high: 16384 };
const THINK_EXTRA = { low: 2048, medium: 8192, high: 24576 }; // phần suy nghĩ tính chung vào giới hạn token đầu ra
function thinkModes(effort) { return effort === 'medium' ? ['level', 'level-low', 'budget', 'none'] : ['level', 'budget', 'none']; }
function thinkCfg(mode, effort) {
  if (mode === 'level') return { thinkingLevel: effort };
  if (mode === 'level-low') return { thinkingLevel: 'low' };
  if (mode === 'budget') return { thinkingBudget: THINK_BUDGET[effort] || 4096 };
  return null;
}
// Đọc câu trả lời Gemini dạng luồng (streamGenerateContent?alt=sse), cập nhật tiến trình khi chữ về
function geminiStreamReader(acc) {
  return async r => {
    acc.started = true;
    const reader = r.body.getReader(), dec = new TextDecoder();
    let buf = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { continue; }
        if (ev.error) { const x = new Error('Lỗi API Gemini: ' + (ev.error.message || ev.error.status)); x.busy = /overload|unavailable/i.test(ev.error.message || ev.error.status || ''); throw x; }
        if (ev.promptFeedback && ev.promptFeedback.blockReason) acc.block = ev.promptFeedback.blockReason;
        const c = (ev.candidates || [])[0];
        if (!c) continue;
        if (c.finishReason) acc.finish = c.finishReason;
        for (const p of ((c.content && c.content.parts) || [])) if (p.text && !p.thought) acc.text += p.text;
      }
    }
    return { candidates: [{ content: { parts: [{ text: acc.text }] }, finishReason: acc.finish }], promptFeedback: acc.block ? { blockReason: acc.block } : undefined };
  };
}
let grokLegacy = false;     // máy chủ xAI không nhận Responses API → dùng Chat Completions
async function callGemini(s, system, user, maxTokens) {
  aiNotice = ''; aiUsedModel = '';
  // Mô hình đã chọn không có hạn mức miễn phí hoặc đang quá tải → tự thử các mô hình Flash khác
  const chain = [...new Set([s.model, 'gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'])];
  let j, lastErr, quotaFallback = false, busyFallback = false;
  // Vòng 1: thử lần lượt các mô hình. Nếu tất cả đều quá tải → chờ thêm rồi thử vòng 2.
  for (let round = 0; round < 2 && !j; round++) {
  if (round === 1) {
    if (!busyFallback) break;
    await countdown(20000, left => 'Tất cả mô hình Gemini đang quá tải – chờ ' + left + ' giây rồi thử lại vòng 2…');
  }
  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    if (i > 0 || round > 0) aiStatus('Đang thử mô hình ' + model + (round ? ' (vòng 2)' : '') + '…');
    try {
      const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':streamGenerateContent?alt=sse';
      const body = {
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { maxOutputTokens: Math.min(Math.max(maxTokens, 2048) + (THINK_EXTRA[s.effort] || 8192), 65536) }
      };
      // Mức suy luận – thử cách đặt tham số mà mô hình chấp nhận (xem THINK_MODE)
      const key = model + ':' + s.effort, modes = thinkModes(s.effort);
      for (let mi = Math.max(0, modes.indexOf(THINK_MODE[key] || modes[0])); ; mi++) {
        const cfg = thinkCfg(modes[mi], s.effort);
        if (cfg) body.generationConfig.thinkingConfig = cfg; else delete body.generationConfig.thinkingConfig;
        const acc = { text: '', finish: '', block: '', started: false }, t0 = Date.now();
        // Hiển thị thời gian chờ khi Gemini đang "suy nghĩ" và số ký tự khi đang viết câu trả lời
        const tick = setInterval(() => {
          if (!acc.started) return;
          const sec = Math.round((Date.now() - t0) / 1000);
          aiStatus(acc.text ? 'Gemini đang viết câu trả lời… (' + acc.text.length + ' ký tự)' : 'Gemini (' + model + ') đang suy nghĩ… ' + sec + ' giây' + (s.effort === 'high' ? ' – mức suy luận Cao có thể mất 1–3 phút' : ''));
        }, 1000);
        try { j = await postJSON(url, { 'x-goog-api-key': s.apiKey }, body, 'Gemini', model, i === 0 ? 2 : 1, geminiStreamReader(acc)); THINK_MODE[key] = modes[mi]; break; }
        catch (e) {
          // Hết thời gian nhưng đã nhận được một phần câu trả lời → dùng phần đó thay vì báo lỗi
          if (e.isTimeout && acc.text.length > 200) { j = { candidates: [{ content: { parts: [{ text: acc.text }] }, finishReason: 'TIMEOUT' }] }; break; }
          if (e.status === 400 && /think/i.test(e.raw || '') && mi < modes.length - 1) continue;
          throw e;
        } finally { clearInterval(tick); }
      }
      if (model !== s.model) {
        aiUsedModel = model;
        if (quotaFallback && !busyFallback) {
          aiNotice = 'Mô hình "' + s.model + '" không có hạn mức miễn phí với key này, nên ứng dụng đã chuyển sang "' + model + '".';
          const st = store.get('settings', {}); if (st.models) { st.models.gemini = model; store.set('settings', st); } // ghi nhớ để lần sau dùng luôn
        } else {
          aiNotice = 'Mô hình "' + s.model + '" đang quá tải nên lần này ứng dụng dùng tạm "' + model + '". Cài đặt của bạn không thay đổi.';
        }
      }
      break;
    } catch (e) {
      lastErr = e;
      if (e.status === 429 && e.zeroQuota) quotaFallback = true;
      else if (e.busy) busyFallback = true;
      else if (!(e.status === 404 && i > 0)) throw e;
    }
  }
  }
  if (!j) {
    if (busyFallback) throw new Error('Máy chủ Gemini vẫn quá tải ở tất cả các mô hình sau 2 vòng tự thử lại (' + chain.join(', ') + '). Đây là lỗi tạm thời từ phía Google (thường vào giờ cao điểm), không phải do key hay ứng dụng. Bài làm của bạn vẫn được giữ nguyên – hãy bấm chấm lại sau vài phút, hoặc chuyển sang Claude/Groq/Grok trong Cài đặt AI.');
    if (lastErr && lastErr.zeroQuota) throw new Error('API key Gemini này không có hạn mức miễn phí cho cả mô hình Pro lẫn Flash (Google đặt giới hạn 0). Hãy tạo key mới tại aistudio.google.com/apikey, hoặc bật thanh toán (billing) cho key, hoặc chuyển sang Claude/Groq/Grok.');
    throw lastErr;
  }
  if (j.promptFeedback && j.promptFeedback.blockReason) throw new Error('Gemini từ chối yêu cầu (' + j.promptFeedback.blockReason + '). Hãy thử diễn đạt lại bài làm.');
  const c = (j.candidates || [])[0] || {};
  const text = ((c.content && c.content.parts) || []).filter(p => p.text && !p.thought).map(p => p.text).join('').trim();
  if (!text) {
    if (c.finishReason === 'MAX_TOKENS') throw new Error('Gemini dùng hết giới hạn độ dài cho phần suy nghĩ nên chưa kịp viết câu trả lời. Hãy giảm "Mức suy luận" xuống Thấp hoặc Trung bình rồi chấm lại.');
    throw new Error('Gemini không trả về nội dung (finishReason: ' + (c.finishReason || '?') + '). Hãy thử lại hoặc chọn mô hình khác.');
  }
  if (c.finishReason === 'MAX_TOKENS' || c.finishReason === 'TIMEOUT') aiNotice = (aiNotice ? aiNotice + ' ' : '') + 'Câu trả lời có thể bị cắt ở cuối do ' + (c.finishReason === 'TIMEOUT' ? 'quá thời gian chờ' : 'giới hạn độ dài') + '; nếu thiếu, hãy giảm "Mức suy luận" và chấm lại.';
  return text;
}
async function callGrok(s, system, user, maxTokens) {
  const auth = { 'authorization': 'Bearer ' + s.apiKey };
  const msgs = [{ role: 'system', content: system }, { role: 'user', content: user }];
  if (!grokLegacy) {
    // Responses API cho phép chọn mức suy luận (mặc định của Grok là "high" – chậm)
    try {
      const j = await postJSON('https://api.x.ai/v1/responses', auth, { model: s.model, input: msgs, reasoning: { effort: s.effort }, max_output_tokens: Math.max(maxTokens, 4096), store: false }, 'Grok', s.model);
      let text = typeof j.output_text === 'string' ? j.output_text : '';
      if (!text) (j.output || []).forEach(o => { if (o.type === 'message') (o.content || []).forEach(p => { if (p.type === 'output_text' && p.text) text += p.text; else if (p.type === 'refusal') throw new Error('Grok từ chối yêu cầu: ' + (p.refusal || '')); }); });
      text = text.trim();
      if (!text) throw new Error('Grok không trả về nội dung (status: ' + (j.status || '?') + ').');
      return text;
    } catch (e) {
      if (!(e.status === 400 || e.status === 404) || /api key/i.test(e.message)) throw e;
      grokLegacy = true; // không hỗ trợ → thử cách cũ
    }
  }
  const j = await postJSON('https://api.x.ai/v1/chat/completions', auth, {
    model: s.model, max_tokens: Math.max(maxTokens, 4096), messages: msgs
  }, 'Grok', s.model);
  const c = (j.choices || [])[0] || {};
  const msg = c.message || {};
  if (msg.refusal) throw new Error('Grok từ chối yêu cầu: ' + msg.refusal);
  const text = (typeof msg.content === 'string' ? msg.content : (msg.content || []).map(p => p.text || '').join('\n')).trim();
  if (!text) throw new Error('Grok không trả về nội dung (finish_reason: ' + (c.finish_reason || '?') + ').');
  return text;
}
/* Groq (api.groq.com) – API tương thích OpenAI Chat Completions, cho phép gọi trực tiếp từ trình duyệt.
   reasoning_effort chỉ áp dụng cho mô hình suy luận (GPT-OSS…); mô hình không nhận thì tự bỏ tham số. */
const GROQ_NO_EFFORT = new Set();
async function callGroq(s, system, user, maxTokens) {
  aiNotice = ''; aiUsedModel = '';
  const auth = { authorization: 'Bearer ' + s.apiKey };
  const url = 'https://api.groq.com/openai/v1/chat/completions';
  // Mô hình đang quá tải / chạm giới hạn lượt → thử mô hình Groq khác (hạn mức của Groq tính riêng theo từng mô hình)
  const chain = [...new Set([s.model, 'openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.3-70b-versatile'])];
  let j, lastErr;
  for (let i = 0; i < chain.length && !j; i++) {
    const model = chain[i];
    if (i > 0) aiStatus('Đang thử mô hình Groq ' + model + '…');
    const body = { model, messages: [{ role: 'system', content: system }, { role: 'user', content: user }], max_completion_tokens: Math.min(Math.max(maxTokens, 2048), 8192) };
    if (/gpt-oss/i.test(model) && !GROQ_NO_EFFORT.has(model)) body.reasoning_effort = s.effort;
    try {
      try { j = await postJSON(url, auth, body, 'Groq', model, i === 0 ? 2 : 1); }
      catch (e) {
        if (e.status !== 400 || !/reasoning/i.test(e.raw || '') || !body.reasoning_effort) throw e;
        GROQ_NO_EFFORT.add(model); delete body.reasoning_effort;
        j = await postJSON(url, auth, body, 'Groq', model, i === 0 ? 2 : 1);
      }
      if (model !== s.model) { aiUsedModel = model; aiNotice = 'Mô hình "' + s.model + '" đang quá tải hoặc hết lượt nên lần này ứng dụng dùng tạm "' + model + '". Cài đặt của bạn không thay đổi.'; }
    } catch (e) {
      lastErr = e;
      // 413: yêu cầu vượt số token/phút của gói miễn phí; 429: hết lượt; quá tải → thử mô hình khác
      if (e.busy || e.status === 429 || e.status === 413 || (e.status === 404 && i > 0)) continue;
      throw e;
    }
  }
  if (!j) {
    if (lastErr && lastErr.status === 413) throw new Error('Bài làm quá dài so với giới hạn token/phút của gói Groq miễn phí. Hãy rút gọn bài làm, chờ 1 phút rồi chấm lại, hoặc chọn mô hình khác.');
    throw lastErr || new Error('Groq không trả lời.');
  }
  const c = (j.choices || [])[0] || {};
  const msg = c.message || {};
  // Một số mô hình (Qwen, DeepSeek…) đặt phần suy nghĩ trong thẻ <think> → bỏ đi
  const text = String(typeof msg.content === 'string' ? msg.content : '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  if (!text) throw new Error('Groq không trả về nội dung (finish_reason: ' + (c.finish_reason || '?') + '). Hãy thử lại hoặc chọn mô hình khác.');
  if (c.finish_reason === 'length') aiNotice = (aiNotice ? aiNotice + ' ' : '') + 'Câu trả lời có thể bị cắt ở cuối do giới hạn độ dài.';
  return text;
}
// Kiểm tra nhanh key + mô hình bằng API liệt kê mô hình (không tốn lượt sinh văn bản)
async function checkKey(s) {
  if (!s.apiKey) throw new Error('Chưa nhập API key.');
  const who = PROVIDERS[s.provider].name.split(' ')[0];
  let url, headers;
  if (s.provider === 'gemini') { url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(s.model); headers = { 'x-goog-api-key': s.apiKey }; }
  else if (s.provider === 'grok') { url = 'https://api.x.ai/v1/models'; headers = { authorization: 'Bearer ' + s.apiKey }; }
  else if (s.provider === 'groq') { url = 'https://api.groq.com/openai/v1/models'; headers = { authorization: 'Bearer ' + s.apiKey }; }
  else { url = 'https://api.anthropic.com/v1/models/' + encodeURIComponent(s.model); headers = { 'x-api-key': s.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }; }
  let r;
  try { r = await fetchT(url, { headers }, 15000); } catch (e) { throw netErr(e, who); }
  const j = await r.json().catch(() => ({}));
  if (r.ok) {
    // Groq: danh sách mô hình → báo sớm nếu mã mô hình đã chọn không còn
    if (s.provider === 'groq' && Array.isArray(j.data) && j.data.length && !j.data.some(m => m.id === s.model))
      throw new Error('API key hợp lệ nhưng Groq không có mô hình "' + s.model + '". Chọn mô hình khác, ví dụ: ' + j.data.filter(m => !/whisper|tts|guard|orpheus/i.test(m.id)).slice(0, 5).map(m => m.id).join(', ') + '.');
    return j;
  }
  const err = Array.isArray(j) ? j[0] && j[0].error : j.error;
  const m = (err && (err.message || (typeof err === 'string' ? err : ''))) || j.message || '';
  if (r.status === 404) throw new Error('API key hợp lệ nhưng không tìm thấy mô hình "' + s.model + '". Chọn mô hình khác trong danh sách.');
  if (r.status === 400 || r.status === 401 || r.status === 403) throw new Error('API key ' + who + ' không hợp lệ hoặc không có quyền (' + r.status + '). ' + m + ' Hãy kiểm tra lại key (dán đủ, không thừa dấu cách) hoặc tạo key mới.');
  if (r.status === 429) throw new Error('Key đang bị giới hạn tốc độ/hạn mức (429). ' + m);
  throw new Error('Lỗi khi kiểm tra key ' + who + ' (' + r.status + '). ' + m);
}
function parseJSON(t) { const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b < a) return null; try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; } }

const GRADER_SYSTEM = `Bạn là giảng viên môn Kế toán tài chính (giáo trình Intermediate Accounting IFRS của Kieso và Chuẩn mực/Chế độ kế toán Việt Nam). Nhiệm vụ: chấm bài làm tự luận của sinh viên một cách công bằng, cụ thể, bằng tiếng Việt.
Quy tắc chấm:
- Thang điểm 0–10, cho phép số lẻ 0,25. Đối chiếu với lời giải tham khảo nhưng chấp nhận cách trình bày/cách giải khác nếu đúng bản chất và đúng chuẩn mực.
- Với bài tính toán: kiểm tra từng con số, bút toán (Nợ/Có, tài khoản, số tiền). Sai số do làm tròn nhỏ không trừ điểm.
- Với câu lý thuyết: đánh giá tính đúng, đủ ý, lập luận.
- Bài làm bỏ trống hoặc không liên quan: 0 điểm.
Chỉ trả về MỘT đối tượng JSON hợp lệ, không có văn bản nào khác, theo dạng:
{"score": số, "verdict": "nhận xét tổng quát 1-2 câu", "correct": ["ý làm đúng", ...], "mistakes": ["lỗi sai cụ thể và cách sửa", ...], "suggestion": "lời khuyên ôn tập ngắn gọn"}`;

/* ---------- Thanh điều hướng ---------- */
function renderNav() {
  const r = location.hash || '#/';
  const on = href => href === '#/' ? (r === '#/' || r === '#') : (r === href || r.startsWith(href + '/'));
  const item = (href, num, label, extra = '') => `<a href="${href}" class="${on(href) ? 'active' : ''}"><span class="num">${num}</span><span>${label}</span>${extra}</a>`;
  const best = c => { const b = bestScore(c.id); return b != null ? `<span class="best">${b.toFixed(1)}</span>` : ''; };
  const chItems = CH.map(c => item('#/ch/' + c.id, c.num === 0 ? 'VN' : c.num, esc(c.short || c.title), best(c))).join('');
  // Menu ngăn kéo (điện thoại)
  $('#nav').innerHTML = '<div class="sec">Tổng quan</div>' + item('#/', '⌂', 'Trang chủ') + '<div class="sec">Nội dung theo chương</div>' + chItems
    + '<div class="sec">Luyện thi</div>' + item('#/exam', '✎', 'Thi tổng hợp') + item('#/history', '☰', 'Kết quả học tập') + item('#/settings', '⚙', 'Cài đặt AI chấm bài');
  // Thanh menu ngang (máy tính)
  const inCh = r.startsWith('#/ch/');
  $('#topnav').innerHTML = `<a href="#/" class="${on('#/') ? 'active' : ''}">Trang chủ</a>
    <div class="dd ${inCh ? 'active' : ''}" id="dd"><button type="button" aria-haspopup="true">Chương học <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg></button><div class="ddpanel">${chItems}</div></div>
    <a href="#/exam" class="${on('#/exam') ? 'active' : ''}">Luyện đề</a>
    <a href="#/history" class="${on('#/history') ? 'active' : ''}">Kết quả</a>`;
  const dd = $('#dd'); dd.querySelector('button').onclick = e => { e.stopPropagation(); dd.classList.toggle('open'); };
  if (matchMedia('(hover:hover)').matches) { dd.onmouseenter = () => dd.classList.add('open'); dd.onmouseleave = () => dd.classList.remove('open'); }
  const s = settings();
  const st = s.apiKey ? 'AI chấm điểm: ' + esc(PROVIDERS[s.provider].name.split(' ')[0]) + ' · ' + esc(s.model) : 'AI chấm điểm: chưa có API key';
  $('#aistatus').innerHTML = `<span class="dot ${s.apiKey ? 'on' : ''}"></span>${st}`;
  const ab = $('#aibtn'); ab.title = st; ab.querySelector('.dot').className = 'dot' + (s.apiKey ? ' on' : '');
  ab.classList.toggle('active', on('#/settings'));
}
document.addEventListener('click', e => { const dd = $('#dd'); if (dd && !e.target.closest('#dd')) dd.classList.remove('open'); });

/* ---------- Hình minh họa (SVG tự vẽ) ---------- */
const ART = (() => {
  const L = '#eaf4f6', M = '#9fd3d6', T = '#2aa3a8', D = '#10304a', G = '#f2b53c', W = '#ffffff', S = '#b9cdd8';
  const doc = (x, y, w, h, head = T) => `<g><rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="6" fill="#000" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${W}"/><rect x="${x + 10}" y="${y + 10}" width="${w * .55}" height="7" rx="3" fill="${head}"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${x + 10}" y="${y + 26 + i * 12}" width="${w - 20 - (i % 2) * w * .2}" height="5" rx="2.5" fill="${S}"/>`).join('')}</g>`;
  const bars = (x, y, w, h) => { const bw = w / 7; return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${W}"/>${[.35, .55, .45, .8].map((k, i) => `<rect x="${x + bw * (1 + i * 1.4)}" y="${y + h - 12 - (h - 30) * k}" width="${bw}" height="${(h - 30) * k}" rx="2" fill="${i % 2 ? D : T}"/>`).join('')}<rect x="${x + 10}" y="${y + h - 12}" width="${w - 20}" height="2.5" fill="${D}"/></g>`; };
  const pie = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${M}"/><path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx + r * .95} ${cy + r * .3} Z" fill="${T}"/><path d="M${cx + 4} ${cy - 4} L${cx + 4} ${cy - r - 4} A${r} ${r} 0 0 1 ${cx + r + 3} ${cy - 6} Z" fill="${D}" opacity=".85"/></g>`;
  const calc = (x, y, w, h) => `<g><rect x="${x + 4}" y="${y + 6}" width="${w}" height="${h}" rx="8" fill="#000" opacity=".2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#183f58" stroke="${M}" stroke-width="2"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h * .2}" rx="3" fill="${G}"/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${x + 8 + c * (w - 16) / 3}" y="${y + h * .2 + 16 + r * (h * .8 - 24) / 4}" width="${(w - 16) / 3 - 5}" height="${(h * .8 - 24) / 4 - 5}" rx="2" fill="${L}"/>`).join('')).join('')}</g>`;
  const coins = (x, y, n = 4) => `<g>${[...Array(n)].map((_, i) => `<ellipse cx="${x}" cy="${y - i * 7}" rx="18" ry="6" fill="${i === n - 1 ? '#ffd36e' : G}" stroke="#c98d1a" stroke-width="1.5"/>`).join('')}</g>`;
  const box = (x, y, s) => `<g><path d="M${x} ${y + s * .25} L${x + s * .5} ${y} L${x + s * 1.25} ${y} L${x + s * .75} ${y + s * .25} Z" fill="#e9bf7d"/><rect x="${x}" y="${y + s * .25}" width="${s * .75}" height="${s * .75}" fill="#d9a35b"/><path d="M${x + s * .75} ${y + s * .25} L${x + s * 1.25} ${y} L${x + s * 1.25} ${y + s * .75} L${x + s * .75} ${y + s}" fill="#b9843f"/><rect x="${x + s * .3}" y="${y + s * .25}" width="${s * .15}" height="${s * .3}" fill="#f6dfb3"/></g>`;
  const mag = (cx, cy, r) => `<g><line x1="${cx + r * .7}" y1="${cy + r * .7}" x2="${cx + r * 1.5}" y2="${cy + r * 1.5}" stroke="${D}" stroke-width="${r * .32}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" fill-opacity=".25" stroke="${L}" stroke-width="${r * .22}"/></g>`;
  const clock = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${T}" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<circle cx="${cx + Math.sin(i * Math.PI / 2) * r * .78}" cy="${cy - Math.cos(i * Math.PI / 2) * r * .78}" r="2.5" fill="${D}"/>`).join('')}<path d="M${cx} ${cy} L${cx} ${cy - r * .55} M${cx} ${cy} L${cx + r * .4} ${cy + r * .15}" stroke="${D}" stroke-width="4" stroke-linecap="round"/></g>`;
  const scale = (x, y, w) => `<g stroke="${L}" stroke-width="4" stroke-linecap="round" fill="none"><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + w * .7}"/><line x1="${x + w * .2}" y1="${y + w * .78}" x2="${x + w * .8}" y2="${y + w * .78}"/><line x1="${x}" y1="${y + w * .12}" x2="${x + w}" y2="${y + w * .12}"/><path d="M${x} ${y + w * .12} l-14 34 h28 z M${x + w} ${y + w * .12} l-14 34 h28 z" fill="${M}" fill-opacity=".5"/></g>`;
  const pillars = (x, y, w) => `<g fill="${L}"><path d="M${x} ${y + w * .28} L${x + w / 2} ${y} L${x + w} ${y + w * .28} Z" fill="${M}"/>${[0, 1, 2, 3].map(i => `<rect x="${x + w * (.1 + i * .22)}" y="${y + w * .34}" width="${w * .12}" height="${w * .46}" rx="2"/>`).join('')}<rect x="${x - 4}" y="${y + w * .82}" width="${w + 8}" height="${w * .1}" rx="2" fill="${T}"/></g>`;
  const monitor = (x, y, w, h) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${W}" stroke="${M}" stroke-width="3"/><polyline points="${[[.1, .78], [.3, .55], [.48, .64], [.68, .32], [.88, .2]].map(p => (x + w * p[0]) + ',' + (y + h * p[1])).join(' ')}" fill="none" stroke="${T}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x + w * .88}" cy="${y + h * .2}" r="5" fill="${G}"/><rect x="${x + w * .44}" y="${y + h}" width="${w * .12}" height="12" fill="${M}"/><rect x="${x + w * .3}" y="${y + h + 12}" width="${w * .4}" height="5" rx="2" fill="${M}"/></g>`;
  const ccard = (x, y, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="${w * .62}" rx="8" fill="${T}"/><rect x="${x}" y="${y + w * .14}" width="${w}" height="${w * .1}" fill="${D}"/><rect x="${x + w * .1}" y="${y + w * .36}" width="${w * .18}" height="${w * .12}" rx="2" fill="${G}"/><rect x="${x + w * .1}" y="${y + w * .5}" width="${w * .6}" height="4" rx="2" fill="${L}"/></g>`;
  const check = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${T}"/><path d="M${cx - r * .45} ${cy} l${r * .3} ${r * .32} l${r * .6} ${r * .62 * -1}" fill="none" stroke="${W}" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const bag = (x, y, s) => `<g><path d="M${x + s * .3} ${y + s * .25} q${s * .2} -${s * .35} ${s * .4} 0" fill="none" stroke="${L}" stroke-width="5"/><rect x="${x}" y="${y + s * .22}" width="${s}" height="${s * .8}" rx="8" fill="${T}"/><rect x="${x + s * .2}" y="${y + s * .5}" width="${s * .6}" height="5" rx="2" fill="${L}"/></g>`;
  const blob = '<circle cx="250" cy="40" r="110" fill="#fff" opacity=".06"/><circle cx="60" cy="170" r="70" fill="#fff" opacity=".05"/>';
  const scenes = {
    ch0: () => scale(66, 26, 80) + doc(178, 28, 92, 112, G) + check(276, 40, 16),
    ch1: () => doc(70, 22, 88, 114) + bars(170, 40, 112, 88) + pie(286, 40, 22),
    ch2: () => pillars(78, 26, 110) + doc(206, 34, 84, 104),
    ch3: () => monitor(62, 26, 134, 84) + doc(212, 36, 80, 102) + coins(198, 150, 3),
    ch4: () => monitor(84, 22, 150, 92) + pie(270, 58, 26) + coins(252, 152, 3),
    ch5: () => doc(64, 26, 86, 110) + scale(170, 30, 92) + bars(268, 82, 64, 56),
    ch6: () => clock(118, 82, 46) + coins(208, 140, 5) + coins(250, 140, 3) + monitor(236, 22, 80, 54),
    ch7: () => bag(76, 40, 70) + doc(170, 26, 86, 112, G) + check(264, 46, 17),
    ch8: () => ccard(70, 52, 96) + coins(196, 142, 5) + calc(222, 24, 62, 104),
    ch9: () => box(64, 60, 70) + box(140, 84, 56) + bars(226, 30, 96, 86),
    ch10: () => box(70, 62, 66) + doc(170, 26, 84, 110) + mag(272, 64, 26),
    ch11: () => doc(76, 22, 92, 116) + mag(186, 62, 34) + check(272, 40, 18)
  };
  const card = id => `<svg viewBox="0 0 360 178" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${blob}${(scenes[id] || scenes.ch1)()}</svg>`;
  const hero = () => `<svg viewBox="0 0 520 400" aria-hidden="true">
    <circle class="hb" cx="300" cy="215" r="170" fill="#e0f0f1"/><circle class="hb2" cx="430" cy="90" r="40" fill="#eef7f7"/>
    <g class="dots">${[...Array(5)].map((_, i) => [...Array(4)].map((_, j) => `<circle cx="${40 + i * 16}" cy="${300 + j * 16}" r="2.6" fill="${M}"/>`).join('')).join('')}</g>
    <g transform="translate(96 40)"><rect x="6" y="8" width="170" height="130" rx="12" fill="${D}" opacity=".12"/><rect width="170" height="130" rx="12" fill="${W}" stroke="${D}" stroke-width="3"/><rect x="18" y="18" width="70" height="8" rx="4" fill="${S}"/><rect x="18" y="32" width="46" height="6" rx="3" fill="${S}"/>${[44, 70, 56, 92].map((h, i) => `<rect x="${30 + i * 32}" y="${112 - h}" width="20" height="${h}" rx="3" fill="${i % 2 ? T : D}"/>`).join('')}<rect x="18" y="112" width="134" height="3" fill="${D}"/></g>
    <g transform="translate(250 92)"><rect x="8" y="10" width="140" height="176" rx="12" fill="${D}" opacity=".12"/><rect width="140" height="176" rx="12" fill="${W}" stroke="${D}" stroke-width="3"/><rect x="16" y="16" width="80" height="8" rx="4" fill="${T}"/>${[0, 1, 2].map(i => `<rect x="16" y="${34 + i * 12}" width="${108 - i * 18}" height="6" rx="3" fill="${S}"/>`).join('')}<circle cx="52" cy="118" r="30" fill="${M}"/><path d="M52 118 L52 88 A30 30 0 0 1 80 128 Z" fill="${T}"/><path d="M56 113 L56 84 A30 30 0 0 1 84 109 Z" fill="${D}"/>${[0, 1, 2, 3].map(i => `<rect x="94" y="${100 + i * 11}" width="32" height="5" rx="2.5" fill="${S}"/>`).join('')}</g>
    <g transform="translate(372 30)"><rect width="112" height="84" rx="10" fill="${W}" stroke="${D}" stroke-width="3"/><rect width="112" height="18" rx="9" fill="${T}"/><rect y="9" width="112" height="9" fill="${T}"/>${[0, 1, 2].map(i => `<circle cx="${12 + i * 10}" cy="9" r="2.6" fill="${W}"/>`).join('')}${[24, 36, 30, 46, 40].map((h, i) => `<rect x="${16 + i * 17}" y="${74 - h}" width="10" height="${h}" rx="2" fill="${i % 2 ? D : T}"/>`).join('')}</g>
    <g transform="translate(64 196)"><rect x="6" y="10" width="112" height="160" rx="14" fill="${D}" opacity=".15"/><rect width="112" height="160" rx="14" fill="${D}"/><rect x="12" y="12" width="88" height="30" rx="5" fill="${G}"/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${12 + c * 31}" y="${52 + r * 26}" width="26" height="20" rx="4" fill="${c === 2 && r === 3 ? T : L}"/>`).join('')).join('')}</g>
    <g transform="translate(196 262)"><rect x="-6" y="6" width="150" height="104" rx="8" fill="${D}" opacity=".12"/><rect x="-14" y="-6" width="150" height="104" rx="8" fill="${W}" stroke="${D}" stroke-width="3" transform="rotate(-6)"/>${[0, 1, 2, 3, 4].map(i => `<rect x="4" y="${10 + i * 16}" width="${110 - (i % 2) * 30}" height="6" rx="3" fill="${S}" transform="rotate(-6)"/>`).join('')}</g>
    ${coins(398, 330, 5)}${coins(440, 330, 3)}
    <g transform="translate(408 168)"><path d="M0 12 a12 12 0 0 1 12 -12 h62 a12 12 0 0 1 12 12 v26 a12 12 0 0 1 -12 12 h-46 l-16 14 v-14 a12 12 0 0 1 -12 -12z" fill="${T}"/><rect x="14" y="16" width="56" height="6" rx="3" fill="${W}"/><rect x="14" y="28" width="38" height="6" rx="3" fill="${W}" opacity=".7"/></g>
    ${check(236, 70, 20)}
    <rect class="hl" x="40" y="378" width="460" height="3" rx="1.5" fill="${D}" opacity=".85"/>
  </svg>`;
  return { card, hero };
})();
const icon = {
  book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>',
  quiz: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg>',
  cap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2v3.6L12 21l7-4.2v-3.6L12 17z"/></svg>',
  pen: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  star: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  ai: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/></svg>',
  doc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>'
};
const stars = b => { const n = b == null ? 0 : Math.round(b / 2); return `<span class="stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span><small>${b == null ? 'Chưa làm' : b.toFixed(1)}</small></span>`; };
const level = b => b == null ? 'Chưa học' : b >= 8 ? 'Giỏi' : b >= 6.5 ? 'Khá' : b >= 5 ? 'Đạt' : 'Cần ôn thêm';

/* ---------- Trang chủ ---------- */
function viewHome() {
  const h = history();
  const quizzes = h.filter(x => x.kind === 'quiz' || x.kind === 'exam');
  const avg = quizzes.length ? quizzes.reduce((a, b) => a + b.score10, 0) / quizzes.length : 0;
  const totalQ = CH.reduce((a, c) => a + (c.quiz || []).length, 0), totalE = CH.reduce((a, c) => a + (c.exercises || []).length, 0);
  const done = CH.filter(c => bestScore(c.id) != null).length;
  let cards = CH.map(c => {
    const b = bestScore(c.id);
    return `<a class="chcard" href="#/ch/${c.id}"><div class="thumb">${ART.card(c.id)}<span class="tag">${esc(chLabel(c))}</span>
      <div class="ov"><span>${icon.book} ${(c.theory || []).length} mục lý thuyết</span><span>${icon.quiz} ${(c.quiz || []).length} câu hỏi</span></div></div>
      <div class="body"><h4>${esc(c.title)}</h4><p>${esc(c.desc || '')}</p>
      <div class="info">${icon.cap} ${(c.exercises || []).length} bài tập · ${(c.docs || []).length} tài liệu gốc</div>
      <div class="rate">${stars(b)}<b>${level(b)}</b></div>
      <span class="btn ghost">Vào học</span></div></a>`;
  }).join('');
  const last = store.get('lastCh', null), lastC = last && chById(last);
  // Gợi ý cài vào Màn hình chính khi mở bằng Safari trên iPhone/iPad
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const tip = IS_WEB && iOS && !standalone && !store.get('hideTip', false) ? `<div class="installtip" id="itip"><span style="font-size:20px">📲</span><div><b>Cài thành ứng dụng:</b> bấm nút <b>Chia sẻ</b> <span style="font-size:16px">⎋</span> của Safari → <b>Thêm vào Màn hình chính</b>. Ứng dụng sẽ mở toàn màn hình, chạy được khi không có mạng và giữ dữ liệu ổn định hơn.</div><button aria-label="Đóng" onclick="store.set('hideTip',true);this.parentNode.remove()">×</button></div>` : '';
  main.innerHTML = `<div class="homebg"><div class="wrap" style="padding-bottom:0">${tip}
  <section class="hero2"><div>
    <h1>Chinh phục<br><span>Kế toán tài chính</span></h1>
    <p>Ôn tập theo từng chương: tóm tắt lý thuyết IFRS và chuẩn mực Việt Nam, tài liệu gốc, trắc nghiệm chấm điểm ngay và bài tự luận được AI nhận xét.</p>
    <div class="row"><a class="btn big" href="#/ch/${lastC ? lastC.id : 'ch1'}">${lastC ? 'Học tiếp ' + esc(chLabel(lastC)) : 'Học ngay'}</a><a class="btn ghost big" href="#/exam">Thi thử tổng hợp</a></div>
  </div><div class="art">${ART.hero()}</div></section></div></div>
  <div class="wrap" style="padding-top:26px;padding-bottom:0"><div class="stats">
    <div class="stat"><span class="si">${icon.layers}</span><div><b>${CH.length}</b><span>chương / chuyên đề</span></div></div>
    <div class="stat"><span class="si">${icon.check}</span><div><b>${totalQ}</b><span>câu trắc nghiệm</span></div></div>
    <div class="stat"><span class="si">${icon.pen}</span><div><b>${totalE}</b><span>bài tập trắc nghiệm theo đề</span></div></div>
    <div class="stat"><span class="si">${icon.star}</span><div><b>${quizzes.length ? avg.toFixed(1) : '–'}</b><span>điểm TB · đã làm ${done}/${CH.length} chương</span></div></div>
  </div></div>
  <div class="wrap" style="padding-top:8px">
  <div class="sechead"><div><h3>Các chương học</h3><p>Chọn một chương để xem lý thuyết, tài liệu, trắc nghiệm và bài tập.</p></div><span class="spacer"></span>${settings().apiKey ? '' : '<a class="btn clay small" href="#/settings">Nhập API key để AI chấm bài</a>'}</div>
  <div class="grid">${cards}</div>
  <div class="features">
    <div class="feature"><div class="fi">${icon.check}</div><h4>Trắc nghiệm chấm ngay</h4><p>Chấm thang 10 khi nộp bài, có đáp án và giải thích từng câu; thi tổng hợp có đồng hồ đếm ngược.</p></div>
    <div class="feature"><div class="fi">${icon.ai}</div><h4>AI chấm bài tự luận</h4><p>Dùng API key Claude, Gemini, Groq hoặc Grok để AI cho điểm, chỉ ra ý đúng, lỗi sai và gợi ý ôn tập.</p></div>
    <div class="feature"><div class="fi">${icon.doc}</div><h4>Tài liệu gốc & của tôi</h4><p>Đọc slide, bài tập ngay trong ứng dụng và lưu thêm bài viết tay, ghi chép của riêng bạn.</p></div>
  </div></div>`;
}

/* ---------- Trang chương ---------- */
const quizState = {};
function viewChapter(id, tab, arg) {
  const c = chById(id); if (!c) return viewHome();
  tab = tab || 'theory';
  const tabs = [['theory', 'Lý thuyết', (c.theory || []).length], ['docs', 'Tài liệu gốc', (c.docs || []).length], ['quiz', 'Trắc nghiệm', (c.quiz || []).length], ['ex', 'Bài tập', (c.exercises || []).length]];
  store.set('lastCh', c.id);
  const k = CH.indexOf(c), prev = CH[k - 1], next = CH[k + 1], b = bestScore(c.id);
  const head = `<div class="chhead"><div class="txt"><div class="crumb">${chLabel(c)}</div><h2 class="title">${esc(c.title)}</h2><p class="subtitle">${esc(c.desc || '')}</p>
      <div class="chmeta"><span>${(c.theory || []).length} mục lý thuyết</span><span>${(c.quiz || []).length} câu trắc nghiệm</span><span>${(c.exercises || []).length} bài tập (trắc nghiệm)</span>${b != null ? `<span>Cao nhất ${b.toFixed(1)}/10</span>` : ''}</div>
      <div class="chnav">${prev ? `<a href="#/ch/${prev.id}">← ${esc(chLabel(prev))}</a>` : ''}${next ? `<a href="#/ch/${next.id}">${esc(chLabel(next))} →</a>` : ''}</div></div>
      <div class="art">${ART.card(c.id)}</div></div>
    <div class="tabs">${tabs.map(t => `<a href="#/ch/${c.id}/${t[0]}" class="${tab === t[0] ? 'active' : ''}">${t[1]}<span class="cnt">${t[2]}</span></a>`).join('')}</div>`;
  if (tab === 'docs') return viewDocs(c, head, arg);
  let body = '';
  if (tab === 'theory') body = theoryHTML(c);
  else if (tab === 'quiz') { main.innerHTML = `<div class="wrap">${head}<div id="quiz"></div></div>`; return renderQuizSetup(c); }
  else if (tab === 'ex') body = exercisesHTML(c);
  main.innerHTML = `<div class="wrap">${head}${body}</div>`;
  if (tab === 'ex') bindExercises(c);
  if (arg && tab === 'theory') { const el = document.getElementById('s-' + arg); if (el) setTimeout(() => el.scrollIntoView(), 30); }
}

function theoryHTML(c) {
  const secs = c.theory || [];
  return `<div class="toc">${secs.map((s, i) => `<a href="javascript:void(0)" onclick="document.getElementById('s-${i}').scrollIntoView()">${i + 1}. ${esc(s.h)}</a>`).join('')}</div>` +
    secs.map((s, i) => `<section class="card theory" id="s-${i}"><h3>${i + 1}. ${esc(s.h)}</h3>${s.html}</section>`).join('') +
    `<div class="row"><a class="btn" href="#/ch/${c.id}/quiz">Làm trắc nghiệm chương này →</a><a class="btn ghost" href="#/ch/${c.id}/docs">Xem tài liệu gốc</a></div>`;
}

/* ---------- Tài liệu gốc (PDF) ---------- */
/* Kho PDF trên máy (IndexedDB) – dùng cho bản web/iPhone/iPad, nơi không kèm sẵn PDF */
const pdfDB = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('ktc_pdfs', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('pdf', mode); const q = fn(t.objectStore('pdf')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  return { get: n => tx('readonly', s => s.get(n)), put: (n, blob) => tx('readwrite', s => s.put(blob, n)), del: n => tx('readwrite', s => s.delete(n)), keys: () => tx('readonly', s => s.getAllKeys()) };
})();
const ALL_DOCS = () => CH.flatMap(c => (c.docs || []).map(d => d.file));
let pdfURL = null;
async function pdfSource(file) { // trả về địa chỉ hiển thị được, hoặc null nếu chưa có
  const url = 'docs/' + encodeURIComponent(file);
  if (!IS_WEB) return url; // ứng dụng Windows: PDF nằm sẵn trong thư mục docs
  try { if (window.caches && await caches.match(new URL(url, location.href).href)) return url; } catch (e) {} // đã lưu để đọc ngoại tuyến
  try { const r = await fetch(url, { method: 'HEAD', cache: 'no-store' }); if (r.ok && /pdf/i.test(r.headers.get('content-type') || '')) return url; } catch (e) {}
  try { const b = await pdfDB.get(file); if (b) { if (pdfURL) URL.revokeObjectURL(pdfURL); pdfURL = URL.createObjectURL(b); return pdfURL; } } catch (e) {}
  return null;
}
async function savePDFs(files, forName) { // lưu file người dùng chọn; khớp theo tên nếu không chỉ định
  const names = ALL_DOCS(); const nrm = s => s.normalize('NFC').toLowerCase().trim();
  let saved = 0, skipped = [];
  for (const f of files) {
    const target = forName || names.find(n => nrm(n) === nrm(f.name));
    if (!target) { skipped.push(f.name); continue; }
    await pdfDB.put(target, f); saved++;
  }
  return { saved, skipped };
}
/* Tài liệu riêng của người học (bài viết tay, ghi chép…): lưu trong IndexedDB với khóa my/<chương>/<thời điểm>/<tên file> */
const MY_PREFIX = id => `my/${id}/`;
const myName = key => key.split('/').slice(3).join('/');
async function myDocs(id) { try { const keys = await Promise.race([pdfDB.keys(), new Promise(r => setTimeout(() => r([]), 1500))]); return (keys || []).filter(k => typeof k === 'string' && k.startsWith(MY_PREFIX(id))).sort(); } catch (e) { return []; } }
async function addMyDocs(id, files) {
  let n = 0;
  for (const f of files) { if (!/pdf|image\//i.test(f.type) && !/\.(pdf|png|jpe?g|heic|webp)$/i.test(f.name)) continue; await pdfDB.put(MY_PREFIX(id) + Date.now() + n + '/' + f.name.replace(/\//g, '-'), f); n++; }
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} // xin giữ dữ liệu lâu dài
  return n;
}
async function viewDocs(c, head, arg) {
  const docs = c.docs || [];
  const mine = await myDocs(c.id);
  const isMine = /^u\d+$/.test(arg || '');
  const mk = isMine ? Math.min(+arg.slice(1), mine.length - 1) : -1;
  const k = isMine ? -1 : Math.min(+arg || 0, docs.length - 1);
  const ic = t => t === 'Slide' ? 's' : t === 'Bài tập' ? 'b' : '';
  const list = docs.map((d, i) => `<button class="doc ${i === k ? 'active' : ''}" onclick="location.hash='#/ch/${c.id}/docs/${i}'"><span class="ic ${ic(d.type)}">PDF</span><span><b>${esc(d.type)}</b><small>${esc(d.file)}</small></span></button>`).join('')
    + mine.map((key, i) => `<button class="doc ${i === mk ? 'active' : ''}" onclick="location.hash='#/ch/${c.id}/docs/u${i}'"><span class="ic m">${/\.pdf$/i.test(key) ? 'PDF' : 'ẢNH'}</span><span><b>Của tôi</b><small>${esc(myName(key))}</small></span></button>`).join('')
    + `<label class="doc add" title="Thêm PDF hoặc ảnh của bạn (bài viết tay, ghi chép…) – chỉ lưu trên thiết bị này"><span class="ic m">＋</span><span><b>Thêm tài liệu của tôi</b><small>PDF hoặc ảnh: bài viết tay, ghi chép…</small></span><input type="file" accept="application/pdf,.pdf,image/*" multiple id="myup"></label>`;
  main.innerHTML = `<div class="wrap">${head}<div class="doclist">${list}</div><div id="docview"><div class="empty">Đang mở tài liệu…</div></div></div>`;
  $('#myup').onchange = async e => { const n = e.target.files.length ? await addMyDocs(c.id, e.target.files) : 0; if (n) { const all = await myDocs(c.id); location.hash = `#/ch/${c.id}/docs/u${all.length - 1}`; } else if (e.target.files.length) alert('Chỉ nhận file PDF hoặc ảnh.'); };
  const box = $('#docview');
  if (isMine && mine[mk]) {
    const key = mine[mk]; const b = await pdfDB.get(key); if (!b) return;
    if (pdfURL) URL.revokeObjectURL(pdfURL); pdfURL = URL.createObjectURL(b);
    const isPdf = /\.pdf$/i.test(key) || /pdf/.test(b.type);
    box.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="hint">Tài liệu của tôi: <b>${esc(myName(key))}</b> · chỉ lưu trên thiết bị này</span><span class="spacer"></span><a class="btn ghost small" href="${pdfURL}" target="_blank" rel="noopener">⤢ Mở toàn màn hình</a><button class="btn ghost small" id="myren">Đổi tên</button><button class="btn ghost small" id="mydel">Xóa</button></div>
      ${isPdf ? `<div class="viewer"><iframe src="${pdfURL}#view=FitH"></iframe></div>` : `<div class="viewer img"><img src="${pdfURL}" alt="${esc(myName(key))}"></div>`}`;
    $('#mydel').onclick = async () => { if (!confirm('Xóa “' + myName(key) + '” khỏi thiết bị này?')) return; await pdfDB.del(key); location.hash = `#/ch/${c.id}/docs/${mine.length > 1 ? 'u0' : '0'}`; if (mine.length > 1 && mk === 0) viewDocs(c, head, 'u0'); };
    $('#myren').onclick = async () => { const nn = prompt('Tên mới:', myName(key)); if (!nn || nn === myName(key)) return; const nk = key.split('/').slice(0, 3).join('/') + '/' + nn.replace(/\//g, '-'); await pdfDB.put(nk, b); await pdfDB.del(key); const all = await myDocs(c.id); viewDocs(c, head, 'u' + all.indexOf(nk)); };
    return;
  }
  const d = docs[k];
  if (!d) { box.innerHTML = '<div class="empty">Chưa có tài liệu.</div>'; return; }
  pdfSource(d.file).then(src => {
    if (!$('#docview') || $('#docview') !== box) return;
    if (src) {
      box.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="hint">Đang xem: <b>${esc(d.file)}</b>${IS_WEB ? '' : ' · dùng Ctrl+F trong khung để tìm.'}</span><span class="spacer"></span><a class="btn ghost small" href="${src}" target="_blank" rel="noopener">⤢ Mở toàn màn hình</a>${src.startsWith('blob:') ? '<button class="btn ghost small" id="pdfdel">Xóa khỏi máy</button>' : ''}</div>
        <div class="viewer"><iframe src="${src}#view=FitH"></iframe></div>
        ${IS_WEB ? '<p class="hint">Trên iPhone/iPad, khung xem có thể chỉ hiện trang đầu – bấm “Mở toàn màn hình” để xem và lật đủ các trang.</p>' : ''}`;
      const del = $('#pdfdel'); if (del) del.onclick = async () => { await pdfDB.del(d.file); viewDocs(c, head, arg); };
      return;
    }
    box.innerHTML = `<div class="pdfpick"><h3 style="font-family:var(--serif);color:var(--moss);margin:0">Chưa có file PDF này trên máy</h3>
      <p>${d.type === 'Giáo trình' ? 'Bản web không đăng kèm giáo trình Kieso (bản quyền của nhà xuất bản).' : 'Không tải được file này từ trang web (có thể do đang mất mạng).'} Chọn file PDF bạn có (từ ứng dụng <b>Tệp</b>, iCloud Drive, Google Drive…) – file chỉ lưu trên thiết bị này.<br>Cần file: <b>${esc(d.file)}</b></p>
      <div class="row" style="justify-content:center">
        <label class="btn">Chọn file cho tài liệu này<input type="file" accept="application/pdf,.pdf" id="pick1"></label>
        <label class="btn ghost">Nạp nhiều PDF cùng lúc<input type="file" accept="application/pdf,.pdf" multiple id="pickn"></label>
      </div><p class="hint" id="pickmsg" style="margin-top:12px">“Nạp nhiều PDF” tự khớp theo tên file (giữ nguyên tên gốc như trong danh sách).</p></div>`;
    const done = r => { $('#pickmsg').innerHTML = `Đã lưu ${r.saved} file.` + (r.skipped.length ? ` Bỏ qua ${r.skipped.length} file không khớp tên: ${esc(r.skipped.slice(0, 5).join(', '))}${r.skipped.length > 5 ? '…' : ''}` : ''); if (r.saved) setTimeout(() => viewDocs(c, head, arg), r.skipped.length ? 1800 : 300); };
    $('#pick1').onchange = async e => { if (e.target.files.length) done(await savePDFs(e.target.files, d.file)); };
    $('#pickn').onchange = async e => { if (e.target.files.length) done(await savePDFs(e.target.files)); };
  });
}

/* ---------- Trắc nghiệm chương ---------- */
function renderQuizSetup(c) {
  const n = (c.quiz || []).length;
  $('#quiz').innerHTML = `<div class="card"><h3>Bài trắc nghiệm – ${esc(c.short || c.title)}</h3>
   <p>Ngân hàng gồm <b>${n}</b> câu (biên soạn từ file bài tập của chương và các bộ câu hỏi tổng hợp của lớp). Chấm điểm thang 10 ngay khi nộp, kèm đáp án và giải thích.</p>
   <div class="row"><label>Số câu:&nbsp;<select id="qn">${[10, 15, 20, 30, 40].filter(x => x < n).map(x => `<option value="${x}">${x} câu</option>`).join('')}<option value="${n}" selected>Tất cả (${n})</option></select></label>
   <label class="row" style="gap:6px"><input type="checkbox" id="qs" checked> Xáo trộn thứ tự câu</label><span class="spacer"></span>
   <button class="btn" id="qstart">Bắt đầu làm bài</button></div></div>`;
  $('#qstart').onclick = () => {
    let idx = [...Array(n).keys()]; if ($('#qs').checked) idx = shuffle(idx);
    idx = idx.slice(0, +$('#qn').value);
    const items = idx.map(i => ({ ch: c.id, i }));
    runQuiz($('#quiz'), items, { kind: 'quiz', ch: c.id, title: c.short || c.title });
  };
}

function runQuiz(root, items, meta) {
  const st = { items, ans: {}, submitted: false, ai: {} }; // ai[k]: nhận xét AI đã có cho câu k
  let timerId = null;
  const qOf = it => chById(it.ch).quiz[it.i];
  function draw() {
    const answered = Object.keys(st.ans).length;
    let h = `<div class="qbar row"><b>${esc(meta.title)}</b><span class="hint">Đã trả lời ${answered}/${items.length}</span>${meta.minutes ? '<span class="timer" id="timer"></span>' : ''}<span class="spacer"></span>
      ${st.submitted ? `<button class="btn ghost small" id="again">Làm lại</button>` : `<button class="btn" id="submit">Nộp bài & chấm điểm</button>`}</div><div id="result"></div>`;
    items.forEach((it, k) => {
      const q = qOf(it); const a = st.ans[k];
      const ok = st.submitted && a === q.a;
      h += `<div class="q ${st.submitted ? 'done' : ''}"><div class="qn">Câu ${k + 1}${meta.kind === 'exam' ? ' · ' + esc(chLabel(chById(it.ch))) : ''}${st.submitted ? (ok ? '<span class="badge ok">Đúng</span>' : `<span class="badge no">${a == null ? 'Bỏ trống' : 'Sai'}</span>`) : ''}</div>
      <div class="qt">${q.q}</div>` +
        q.o.map((o, j) => {
          let cls = 'opt'; if (!st.submitted && a === j) cls += ' sel';
          if (st.submitted) { if (j === q.a) cls += ' right'; else if (a === j) cls += ' wrong'; }
          return `<label class="${cls}"><input type="radio" name="q${k}" value="${j}" ${a === j ? 'checked' : ''} ${st.submitted ? 'disabled' : ''}><span class="l">${LETTERS[j]}.</span><span>${o}</span></label>`;
        }).join('') +
        (st.submitted ? `<div class="expl"><b>Đáp án: ${LETTERS[q.a]}.</b> ${q.e || ''}</div>
        <div class="row aiq-row"><button class="btn ${ok ? 'ghost' : 'clay'} small aiq1" data-k="${k}">✦ ${st.ai[k] ? 'AI phân tích lại câu này' : 'AI phân tích câu này'}</button></div><div class="aiq1out" data-k="${k}">${st.ai[k] || ''}</div>` : '') + '</div>';
    });
    if (!st.submitted) h += `<div class="row"><span class="spacer"></span><button class="btn" id="submit2">Nộp bài & chấm điểm</button></div>`;
    root.innerHTML = h;
    root.querySelectorAll('input[type=radio]').forEach(r => r.onchange = e => { st.ans[+e.target.name.slice(1)] = +e.target.value; e.target.closest('.q').querySelectorAll('.opt').forEach(o => o.classList.remove('sel')); e.target.closest('.opt').classList.add('sel'); root.querySelector('.qbar .hint').textContent = `Đã trả lời ${Object.keys(st.ans).length}/${items.length}`; });
    const sub = () => { const miss = items.length - Object.keys(st.ans).length; if (miss && !confirm(`Còn ${miss} câu chưa trả lời. Vẫn nộp bài?`)) return; submit(); };
    ['#submit', '#submit2'].forEach(s => { const b = root.querySelector(s); if (b) b.onclick = sub; });
    const ag = root.querySelector('#again'); if (ag) ag.onclick = () => { if (meta.kind === 'exam') viewExam(); else renderQuizSetup(chById(meta.ch)); };
    if (st.submitted) showResult();
  }
  function submit() {
    if (timerId) clearInterval(timerId);
    st.submitted = true;
    st.correct = items.filter((it, k) => st.ans[k] === qOf(it).a).length;
    st.score10 = Math.round(st.correct / items.length * 100) / 10;
    addHistory({ kind: meta.kind, ch: meta.ch || null, title: meta.title, correct: st.correct, total: items.length, score10: st.score10 });
    renderNav(); draw(); root.scrollIntoView({ block: 'start' });
  }
  function showResult() {
    const p = st.correct / items.length * 100;
    const msg = p >= 85 ? 'Xuất sắc! Bạn nắm rất vững nội dung.' : p >= 70 ? 'Khá tốt. Xem lại các câu sai để hoàn thiện.' : p >= 50 ? 'Đạt. Nên ôn lại phần lý thuyết liên quan đến các câu sai.' : 'Chưa đạt. Hãy đọc lại lý thuyết và tài liệu gốc rồi làm lại.';
    const wrong = items.map((it, k) => ({ it, k })).filter(x => st.ans[x.k] !== qOf(x.it).a);
    root.querySelector('#result').innerHTML = `<div class="card"><div class="score"><div class="ring" style="${ringStyle(p)}"><div><span><b>${st.score10.toFixed(1)}</b><br><small>/ 10 điểm</small></span></div></div>
      <div><h3 style="margin:0">Kết quả: ${st.correct}/${items.length} câu đúng</h3><p>${msg}</p>
      <div class="row">${wrong.length ? `<button class="btn clay" id="gowrong">↓ Đến câu sai đầu tiên</button>` : ''}<span class="hint">Đáp án đúng được tô xanh, lựa chọn sai tô đỏ. Bấm “✦ AI phân tích câu này” dưới câu nào để AI giải thích riêng câu đó.</span></div></div></div></div>`;
    const g = root.querySelector('#gowrong');
    if (g) g.onclick = () => root.querySelectorAll('.q')[wrong[0].k].scrollIntoView({ behavior: 'smooth', block: 'start' });
    root.querySelectorAll('.aiq1').forEach(b => b.onclick = () => analyzeOne(b, +b.dataset.k));
  }
  // AI phân tích riêng từng câu – chỉ gửi đúng câu đó, trả lời nhanh và tập trung hơn
  async function analyzeOne(b, k) {
    const it = items[k], q = qOf(it), a = st.ans[k], ok = a === q.a;
    const out = root.querySelector(`.aiq1out[data-k="${k}"]`);
    root.querySelectorAll('.aiq1').forEach(x => x.disabled = true); // mỗi lần một câu, tránh chạm giới hạn lượt gọi
    b.innerHTML = '<span class="spin"></span> AI đang phân tích…';
    aiStatus = t => { b.innerHTML = '<span class="spin"></span> ' + esc(t); };
    const opts = q.o.map((o, j) => `${LETTERS[j]}. ${htmlToText(o)}`).join('\n');
    const pick = a == null ? '(bỏ trống)' : `${LETTERS[a]}. ${htmlToText(q.o[a])}`;
    const task = ok
      ? 'Sinh viên đã chọn ĐÚNG. Hãy: (1) giải thích ngắn gọn vì sao đáp án này đúng (nêu chuẩn mực/nguyên tắc liên quan, có số liệu thì trình bày cách tính); (2) vì sao từng phương án còn lại sai; (3) một mẹo ghi nhớ hoặc lưu ý dễ nhầm.'
      : `Sinh viên ${a == null ? 'BỎ TRỐNG' : 'chọn SAI'}. Hãy: (1) giải thích vì sao đáp án đúng là đúng (nêu chuẩn mực/nguyên tắc liên quan, có số liệu thì trình bày cách tính từng bước); ${a == null ? '(2) kiến thức cần ôn lại' : '(2) chỉ ra lựa chọn của sinh viên sai ở đâu và vì sao dễ nhầm; (3) kiến thức cần ôn lại'} và một mẹo ghi nhớ.`;
    try {
      const t = await callClaude('Bạn là giảng viên Kế toán tài chính (IFRS – Kieso, chuẩn mực kế toán Việt Nam). Trả lời bằng tiếng Việt, súc tích, dùng gạch đầu dòng, chỉ bàn về câu hỏi được hỏi.',
        `Câu trắc nghiệm [${chLabel(chById(it.ch))}]:\n${htmlToText(q.q)}\n\nCác phương án:\n${opts}\n\nĐáp án đúng: ${LETTERS[q.a]}. ${htmlToText(q.o[q.a])}\nSinh viên chọn: ${pick}\n${q.e ? 'Giải thích sẵn có: ' + htmlToText(q.e) + '\n' : ''}\n${task}`, 3000);
      st.ai[k] = `<div class="ai"><h4>✦ AI phân tích câu ${k + 1}</h4>${md(t)}${aiNotice ? `<div class="hint">ⓘ ${esc(aiNotice)}</div>` : ''}</div>`;
      out.innerHTML = st.ai[k];
    } catch (e) { out.innerHTML = `<div class="err">${esc(e.message)}</div>`; }
    root.querySelectorAll('.aiq1').forEach(x => x.disabled = false);
    b.innerHTML = st.ai[k] ? '✦ AI phân tích lại câu này' : '✦ AI phân tích câu này';
  }
  draw();
  if (meta.minutes) {
    let left = meta.minutes * 60;
    const tick = () => { const el = $('#timer'); if (!el) { clearInterval(timerId); return; } el.textContent = '⏱ ' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); if (left-- <= 0) { clearInterval(timerId); alert('Hết giờ! Bài làm được nộp tự động.'); submit(); } };
    tick(); timerId = setInterval(tick, 1000);
  }
}

/* ---------- Bài tập: trắc nghiệm theo đề (EXMCQ) + tự luận chấm AI (tùy chọn) ---------- */
const exMcq = id => (typeof EXMCQ !== 'undefined' && EXMCQ[id]) || null;
const exOrder = {}; // thứ tự phương án đã xáo cho từng câu, giữ nguyên khi vẽ lại
function exOptOrder(id, i, n) {
  const k = id + '_' + i;
  if (!exOrder[k]) exOrder[k] = n <= 2 ? [...Array(n).keys()] : shuffle([...Array(n).keys()]); // câu Đúng/Sai giữ nguyên thứ tự
  return exOrder[k];
}
function exMcqHTML(e) {
  const qs = exMcq(e.id);
  return `<div class="exq" data-exq="${e.id}"><h4 class="exq-h">Câu hỏi trắc nghiệm (${qs.length} câu) <span class="hint">dựa trên số liệu của đề bài ở trên</span></h4>` +
    qs.map(([q, o], i) => `<div class="q" data-qi="${i}"><div class="qn">Câu ${i + 1}<span class="qres"></span></div><div class="qt">${esc(q)}</div>` +
      exOptOrder(e.id, i, o.length).map((j, p) => `<label class="opt"><input type="radio" name="${e.id}_${i}" value="${j}"><span class="l">${LETTERS[p]}.</span><span>${esc(o[j])}</span></label>`).join('') +
      `<div class="exq-after"></div></div>`).join('') +
    `<div class="row exq-bar"><button class="btn" data-exsubmit="${e.id}">Nộp & chấm điểm</button><button class="btn ghost" data-exreset="${e.id}" style="display:none">Làm lại</button><button class="btn ghost" data-sol="${e.id}">Lời giải tham khảo</button><span class="spacer"></span><span class="exq-score" data-exscore="${e.id}"></span></div></div>`;
}
function essayHTML(e, ans, ai, open) {
  const inner = `<label class="f">Bài làm của bạn</label><textarea data-ex="${e.id}" placeholder="Nhập lời giải…">${esc(ans[e.id] || '')}</textarea>
    <div class="row" style="margin-top:10px"><button class="btn" data-grade="${e.id}">✦ Chấm bằng AI</button>${open ? `<button class="btn ghost" data-sol="${e.id}">Lời giải tham khảo</button>` : ''}<span class="spacer"></span><span class="hint" data-saved="${e.id}"></span></div>
    <div data-aibox="${e.id}">${ai[e.id] ? aiResultHTML(ai[e.id]) : ''}</div>`;
  return open ? inner : `<details class="essay"${ans[e.id] || ai[e.id] ? ' open' : ''}><summary>✎ Muốn tự trình bày lời giải? Làm tự luận và nhờ AI chấm</summary>${inner}</details>`;
}
function exercisesHTML(c) {
  const ex = c.exercises || [];
  if (!ex.length) return '<div class="empty">Chương này chưa có bài tập.</div>';
  const ans = store.get('answers', {}), ai = store.get('aires', {});
  return `<div class="note">Đọc đề bài và số liệu, sau đó trả lời các <b>câu hỏi trắc nghiệm</b> bên dưới rồi bấm <b>Nộp & chấm điểm</b> để xem đáp án và giải thích. Bấm <b>Lời giải tham khảo</b> để xem lời giải đầy đủ. Muốn luyện trình bày thì mở mục <b>Làm tự luận</b> ở cuối mỗi bài để AI chấm.</div>` +
    ex.map(e => `<div class="card ex" id="ex-${e.id}"><div class="exh"><span class="pill c">${esc(e.tag || '')}</span><h3>${esc(e.title)}</h3></div>
    <div>${e.q}</div>
    ${exMcq(e.id) ? exMcqHTML(e) : ''}
    <div class="sol" data-solbox="${e.id}" style="display:none"><h4>Lời giải tham khảo</h4>${e.sol}</div>
    ${essayHTML(e, ans, ai, !exMcq(e.id))}</div>`).join('');
}
function bindExMcq(c, only) {
  const best = () => store.get('exbest', {});
  (only ? [only] : main.querySelectorAll('[data-exq]')).forEach(box => {
    const id = box.dataset.exq, e = c.exercises.find(x => x.id === id), qs = exMcq(id);
    const sc = box.querySelector(`[data-exscore="${id}"]`), sub = box.querySelector(`[data-exsubmit="${id}"]`), rst = box.querySelector(`[data-exreset="${id}"]`);
    const b0 = best()[id]; if (b0) sc.innerHTML = `<span class="hint">Cao nhất: ${b0.c}/${b0.n}</span>`;
    box.querySelectorAll('input[type=radio]').forEach(r => r.onchange = () => { r.closest('.q').querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o.contains(r))); });
    sub.onclick = () => {
      const pick = qs.map((_, i) => { const r = box.querySelector(`input[name="${id}_${i}"]:checked`); return r ? +r.value : null; });
      const miss = pick.filter(x => x == null).length;
      if (miss && !confirm(`Còn ${miss} câu chưa trả lời. Vẫn nộp bài?`)) return;
      let ok = 0;
      box.querySelectorAll('.q').forEach((qe, i) => {
        const [q, o, a, ex] = qs[i], right = pick[i] === a; if (right) ok++;
        qe.classList.add('done');
        qe.querySelector('.qres').innerHTML = right ? '<span class="badge ok">Đúng</span>' : `<span class="badge no">${pick[i] == null ? 'Bỏ trống' : 'Sai'}</span>`;
        qe.querySelectorAll('.opt').forEach(l => { const inp = l.querySelector('input'), v = +inp.value; inp.disabled = true; l.classList.remove('sel'); if (v === a) l.classList.add('right'); else if (v === pick[i]) l.classList.add('wrong'); });
        const letter = LETTERS[exOptOrder(id, i, o.length).indexOf(a)];
        qe.querySelector('.exq-after').innerHTML = `<div class="expl"><b>Đáp án: ${letter}.</b> ${esc(ex || '')}</div>
          <div class="row aiq-row"><button class="btn ${right ? 'ghost' : 'clay'} small" data-exai="${i}">✦ AI phân tích câu này</button></div><div class="aiq1out"></div>`;
        qe.querySelector('[data-exai]').onclick = ev => exAiOne(ev.currentTarget, box, e, i, pick[i]);
      });
      const s10 = Math.round(ok / qs.length * 100) / 10;
      sc.innerHTML = `<b>${ok}/${qs.length} câu đúng · ${s10.toFixed(1)}/10</b>`;
      const all = best(); if (!all[id] || ok > all[id].c) { all[id] = { c: ok, n: qs.length }; store.set('exbest', all); }
      addHistory({ kind: 'exq', ch: c.id, title: `${e.tag} – ${e.title}`, correct: ok, total: qs.length, score10: s10 });
      renderNav();
      sub.style.display = 'none'; rst.style.display = '';
    };
    rst.onclick = () => {
      qs.forEach((_, i) => delete exOrder[id + '_' + i]);
      const tmp = document.createElement('div'); tmp.innerHTML = exMcqHTML(e); const nb = tmp.firstElementChild; box.replaceWith(nb);
      bindExMcq(c, nb); bindSolBtn(nb.querySelector(`[data-sol="${id}"]`));
      nb.scrollIntoView({ block: 'start' });
    };
  });
}
// AI giải thích riêng một câu trắc nghiệm của bài tập (kèm số liệu đề bài)
async function exAiOne(b, box, e, i, pick) {
  const [q, o, a, ex] = exMcq(e.id)[i], out = b.closest('.q').querySelector('.aiq1out');
  box.querySelectorAll('[data-exai]').forEach(x => x.disabled = true);
  b.innerHTML = '<span class="spin"></span> AI đang phân tích…';
  aiStatus = t => { b.innerHTML = '<span class="spin"></span> ' + esc(t); };
  const opts = o.map((x, j) => `- ${x}${j === a ? ' (đáp án đúng)' : ''}`).join('\n');
  try {
    const t = await callClaude('Bạn là giảng viên Kế toán tài chính (IFRS – Kieso, chuẩn mực kế toán Việt Nam). Trả lời bằng tiếng Việt, súc tích, dùng gạch đầu dòng, chỉ bàn về câu hỏi được hỏi.',
      `ĐỀ BÀI (${e.tag} – ${e.title}):\n${htmlToText(e.q)}\n\nLỜI GIẢI THAM KHẢO:\n${htmlToText(e.sol)}\n\nCÂU TRẮC NGHIỆM: ${q}\nCác phương án:\n${opts}\nSinh viên chọn: ${pick == null ? '(bỏ trống)' : o[pick]}\nGiải thích sẵn có: ${ex || ''}\n\nHãy giải thích từng bước vì sao đáp án đúng là đúng (có số liệu thì trình bày cách tính)${pick != null && pick !== a ? ', lựa chọn của sinh viên sai ở đâu' : ''}, và nêu một lưu ý dễ nhầm.`, 3000);
    out.innerHTML = `<div class="ai"><h4>✦ AI phân tích câu ${i + 1}</h4>${md(t)}${aiNotice ? `<div class="hint">ⓘ ${esc(aiNotice)}</div>` : ''}</div>`;
    b.innerHTML = '✦ AI phân tích lại câu này';
  } catch (err) { out.innerHTML = `<div class="err">${esc(err.message)}</div>`; b.innerHTML = '✦ AI phân tích câu này'; }
  box.querySelectorAll('[data-exai]').forEach(x => x.disabled = false);
}
function bindSolBtn(b) {
  b.onclick = () => { const box = main.querySelector(`[data-solbox="${b.dataset.sol}"]`); const show = box.style.display === 'none'; box.style.display = show ? 'block' : 'none'; b.textContent = show ? 'Ẩn lời giải' : 'Lời giải tham khảo'; };
}
function aiResultHTML(r) {
  if (r.raw) return `<div class="ai"><h4>✦ AI chấm điểm</h4>${md(r.raw)}<div class="hint">${fmtDate(r.t)}</div></div>`;
  const li = a => (a || []).length ? '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p class="hint">—</p>';
  return `<div class="ai"><div class="row"><h4 style="margin:0">✦ AI chấm điểm</h4><span class="spacer"></span><span class="sc">${(+r.score).toFixed(2).replace(/\.?0+$/, '')}/10</span></div>
   <p><b>${esc(r.verdict || '')}</b></p><b style="color:var(--ok)">Điểm làm đúng</b>${li(r.correct)}<b style="color:var(--bad)">Lỗi cần sửa</b>${li(r.mistakes)}
   ${r.suggestion ? `<p><b>Gợi ý ôn tập:</b> ${esc(r.suggestion)}</p>` : ''}<div class="hint">Chấm lúc ${fmtDate(r.t)} · ${esc(r.model || '')}</div></div>`;
}
function bindExercises(c) {
  let tmr;
  main.querySelectorAll('textarea[data-ex]').forEach(t => t.oninput = () => {
    clearTimeout(tmr); tmr = setTimeout(() => { const a = store.get('answers', {}); a[t.dataset.ex] = t.value; store.set('answers', a); const s = main.querySelector(`[data-saved="${t.dataset.ex}"]`); if (s) s.textContent = 'Đã lưu ' + new Date().toLocaleTimeString('vi-VN'); }, 400);
  });
  main.querySelectorAll('[data-sol]').forEach(bindSolBtn);
  bindExMcq(c);
  main.querySelectorAll('[data-grade]').forEach(b => b.onclick = async () => {
    const id = b.dataset.grade, e = c.exercises.find(x => x.id === id);
    const answer = main.querySelector(`textarea[data-ex="${id}"]`).value.trim();
    const out = main.querySelector(`[data-aibox="${id}"]`);
    if (!answer) { out.innerHTML = '<div class="err">Bạn chưa nhập bài làm.</div>'; return; }
    b.disabled = true; b.innerHTML = '<span class="spin"></span> Đang chấm…';
    aiStatus = t => { b.innerHTML = '<span class="spin"></span> ' + esc(t); };
    try {
      const txt = await callClaude(GRADER_SYSTEM, `ĐỀ BÀI (${e.tag} – ${e.title}):\n${htmlToText(e.q)}\n\nLỜI GIẢI THAM KHẢO:\n${htmlToText(e.sol)}\n\nBÀI LÀM CỦA SINH VIÊN:\n${answer}`);
      const j = parseJSON(txt);
      const res = j && j.score != null ? Object.assign(j, { t: Date.now(), model: aiUsedModel || settings().model }) : { raw: txt, t: Date.now() };
      const all = store.get('aires', {}); all[id] = res; store.set('aires', all);
      out.innerHTML = aiResultHTML(res) + (aiNotice ? `<div class="hint">ⓘ ${esc(aiNotice)}</div>` : '');
      if (j && j.score != null) addHistory({ kind: 'essay', ch: c.id, title: `${e.tag} – ${e.title}`, score10: +j.score });
    } catch (err) { out.innerHTML = `<div class="err">${esc(err.message)}</div>`; }
    b.disabled = false; b.innerHTML = '✦ Chấm lại bằng AI';
  });
}

/* ---------- Thi tổng hợp ---------- */
function viewExam() {
  main.innerHTML = `<div class="wrap"><div class="crumb">Luyện thi</div><h2 class="title">Thi tổng hợp</h2><p class="subtitle">Đề ngẫu nhiên từ ngân hàng câu hỏi của các chương đã chọn, có đồng hồ đếm ngược, tự động chấm điểm.</p>
  <div class="card"><label class="f">Chọn chương</label><div class="chk">${CH.map(c => `<label><input type="checkbox" value="${c.id}" checked> ${esc(chLabel(c))}: ${esc(c.short || c.title)}</label>`).join('')}</div>
  <div class="row" style="margin-top:14px"><label>Số câu&nbsp;<select id="en"><option>20</option><option selected>30</option><option>40</option><option>50</option></select></label>
  <label>Thời gian&nbsp;<select id="et"><option value="0">Không giới hạn</option><option value="20">20 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option><option value="60">60 phút</option></select></label>
  <span class="spacer"></span><button class="btn ghost small" id="eall">Bỏ chọn tất cả</button><button class="btn" id="estart">Bắt đầu thi</button></div></div><div id="quiz"></div></div>`;
  $('#eall').onclick = () => { const boxes = main.querySelectorAll('.chk input'); const any = [...boxes].some(b => b.checked); boxes.forEach(b => b.checked = !any); $('#eall').textContent = any ? 'Chọn tất cả' : 'Bỏ chọn tất cả'; };
  $('#estart').onclick = () => {
    const sel = [...main.querySelectorAll('.chk input:checked')].map(i => i.value);
    if (!sel.length) return alert('Hãy chọn ít nhất một chương.');
    const pool = []; sel.forEach(id => chById(id).quiz.forEach((q, i) => pool.push({ ch: id, i })));
    const items = shuffle(pool).slice(0, +$('#en').value);
    main.querySelector('.card').style.display = 'none';
    runQuiz($('#quiz'), items, { kind: 'exam', title: `Thi tổng hợp (${items.length} câu)`, minutes: +$('#et').value });
  };
}

/* ---------- Lịch sử ---------- */
function viewHistory() {
  const h = history();
  const kind = { quiz: 'Trắc nghiệm', exam: 'Thi tổng hợp', essay: 'Tự luận (AI)', exq: 'Bài tập (trắc nghiệm)', ai: 'AI phân tích' };
  const rows = h.map(x => `<tr><td>${fmtDate(x.t)}</td><td>${kind[x.kind] || x.kind}</td><td>${esc(x.title || '')}</td><td>${x.total ? x.correct + '/' + x.total : ''}</td><td><b>${x.score10 != null ? (+x.score10).toFixed(1) : ''}</b></td></tr>`).join('');
  const per = CH.map(c => { const s = h.filter(x => x.ch === c.id && (x.kind === 'quiz' || x.kind === 'essay')); const a = s.length ? s.reduce((p, q) => p + q.score10, 0) / s.length : null; return `<tr><td>${esc(chLabel(c))}</td><td>${esc(c.short || c.title)}</td><td>${s.length}</td><td>${a != null ? a.toFixed(1) : '–'}</td><td>${bestScore(c.id) != null ? bestScore(c.id).toFixed(1) : '–'}</td></tr>`; }).join('');
  main.innerHTML = `<div class="wrap"><div class="crumb">Luyện thi</div><h2 class="title">Lịch sử & điểm số</h2><p class="subtitle">Toàn bộ kết quả được lưu trên máy này.</p>
  <div class="card"><h3>Theo chương</h3><table class="hist"><tr><th>Chương</th><th>Tên</th><th>Số lần làm</th><th>Điểm TB</th><th>Cao nhất (TN)</th></tr>${per}</table></div>
  <div class="card"><div class="row"><h3 style="margin:0">Chi tiết</h3><span class="spacer"></span>${h.length ? '<button class="btn ghost small" id="clr">Xóa lịch sử</button>' : ''}</div>
  ${h.length ? `<table class="hist"><tr><th>Thời gian</th><th>Loại</th><th>Nội dung</th><th>Đúng</th><th>Điểm</th></tr>${rows}</table>` : '<div class="empty">Chưa có bài làm nào.</div>'}</div></div>`;
  const c = $('#clr'); if (c) c.onclick = () => { if (confirm('Xóa toàn bộ lịch sử điểm? Không thể hoàn tác.')) { store.set('history', []); renderNav(); viewHistory(); } };
}

/* ---------- Cài đặt AI ---------- */
function viewSettings() {
  const s = settings();
  let prov = s.provider;
  main.innerHTML = `<div class="wrap"><div class="crumb">Cấu hình</div><h2 class="title">Cài đặt AI chấm điểm</h2><p class="subtitle">Chọn nhà cung cấp AI để chấm bài tự luận và phân tích bài trắc nghiệm: Claude (Anthropic), Gemini (Google), Groq hoặc Grok (xAI).</p>
  <div class="card">
    <label class="f">Nhà cung cấp AI</label>
    <select id="prov" style="min-width:380px">${Object.entries(PROVIDERS).map(([k, p]) => `<option value="${k}" ${prov === k ? 'selected' : ''}>${p.name}${s.keys[k] ? ' – đã có key' : ''}</option>`).join('')}</select>
    <div id="pbox"></div>
    <div class="row" style="margin-top:18px"><button class="btn" id="save">Lưu cài đặt</button><button class="btn ghost" id="test">Kiểm tra kết nối</button><span id="msg" class="hint"></span></div>
  </div>
  <div class="card"><h3>Cách AI chấm bài</h3><ul><li><b>Trắc nghiệm:</b> chấm tự động ngay trên máy (không cần AI); AI chỉ dùng khi bạn bấm “AI phân tích câu này” dưới từng câu.</li><li><b>Tự luận:</b> AI đối chiếu bài làm với đề và lời giải tham khảo, cho điểm thang 10 kèm ý đúng, lỗi sai và gợi ý ôn tập.</li><li>Mỗi nhà cung cấp lưu key riêng; ứng dụng dùng nhà cung cấp đang được chọn. Cần Internet khi dùng AI; chi phí tính theo bảng giá của nhà cung cấp đó.</li></ul></div></div>`;
  const renderProv = () => {
    const p = PROVIDERS[prov], model = s.models[prov] || p.def, custom = !p.models.some(m => m[0] === model);
    $('#pbox').innerHTML = `
    <label class="f">API key ${esc(p.name)}</label>
    <div class="row"><input type="password" id="key" style="flex:1;min-width:320px" placeholder="${p.keyHint}" value="${esc(s.keys[prov] || '')}"><button class="btn ghost small" id="show">Hiện</button></div>
    <p class="hint">Lấy key tại ${p.keyUrl}. Key chỉ được lưu trên máy này (trong hồ sơ riêng của ứng dụng) và chỉ gửi tới ${p.host}.</p>
    <label class="f">Mô hình</label>
    <select id="model" style="min-width:380px">${p.models.map(m => `<option value="${m[0]}" ${model === m[0] ? 'selected' : ''}>${m[1]}</option>`).join('')}<option value="__c" ${custom ? 'selected' : ''}>Khác (tự nhập mã mô hình)…</option></select>
    <input type="text" id="mcustom" style="margin-left:8px;${custom ? '' : 'display:none'}" placeholder="vd: ${p.def}" value="${custom ? esc(model) : ''}">
    <label class="f">Mức suy luận khi chấm bài</label>
    <select id="effort"><option value="low" ${s.effort === 'low' ? 'selected' : ''}>Thấp – nhanh nhất</option><option value="medium" ${s.effort === 'medium' ? 'selected' : ''}>Trung bình (khuyến nghị)</option><option value="high" ${s.effort === 'high' ? 'selected' : ''}>Cao – chấm kỹ hơn, chậm hơn</option></select>
    <p class="hint">Mức suy luận càng cao thì AI trả lời càng chậm. Nút “Kiểm tra kết nối” luôn dùng mức Thấp. Với Groq, mức suy luận chỉ áp dụng cho mô hình GPT-OSS.</p>`;
    $('#show').onclick = () => { const k = $('#key'); k.type = k.type === 'password' ? 'text' : 'password'; $('#show').textContent = k.type === 'password' ? 'Hiện' : 'Ẩn'; };
    $('#model').onchange = () => { $('#mcustom').style.display = $('#model').value === '__c' ? '' : 'none'; };
  };
  const stash = () => { // giữ lại giá trị đang nhập của nhà cung cấp hiện tại
    s.keys[prov] = $('#key').value.trim();
    const m = $('#model').value === '__c' ? $('#mcustom').value.trim() : $('#model').value;
    s.models[prov] = m || PROVIDERS[prov].def;
    if ($('#effort')) s.effort = $('#effort').value;
  };
  renderProv();
  $('#prov').onchange = () => { stash(); prov = $('#prov').value; renderProv(); $('#msg').textContent = ''; };
  const save = () => { stash(); store.set('settings', { provider: prov, keys: s.keys, models: s.models, effort: s.effort }); renderNav(); };
  $('#save').onclick = () => { save(); $('#msg').textContent = '✓ Đã lưu.'; };
  $('#test').onclick = async () => {
    save();
    const btn = $('#test'); btn.disabled = true;
    const sec = t0 => ((performance.now() - t0) / 1000).toFixed(1).replace('.', ',') + ' giây';
    const ok = h => '<span style="color:var(--ok)">✓ ' + h + '</span>', bad = h => '<span style="color:var(--bad)">✗ ' + h + '</span>';
    let keyLine = '';
    try {
      // Bước 1: kiểm tra key nhanh (không sinh văn bản, thường dưới 1 giây)
      $('#msg').textContent = 'Bước 1/2: đang kiểm tra API key…';
      let t0 = performance.now();
      await checkKey(settings());
      keyLine = ok('API key hợp lệ (' + sec(t0) + ').');
      // Bước 2: cho AI trả lời thử một câu ngắn, mức suy luận thấp
      $('#msg').innerHTML = keyLine + '<br>Bước 2/2: đang chờ AI trả lời thử…';
      aiStatus = t => { $('#msg').innerHTML = keyLine + '<br>' + esc(t); };
      t0 = performance.now();
      const t = await callClaude('Trả lời đúng một câu ngắn bằng tiếng Việt.', 'Xin chào, hãy xác nhận kết nối thành công.', 1024, { effort: 'low', timeout: 60000 });
      if (aiUsedModel && settings().model === aiUsedModel) { s.models[prov] = aiUsedModel; renderProv(); renderNav(); } // chỉ khi mô hình mới đã được ghi nhớ
      $('#msg').innerHTML = keyLine + '<br>' + ok('AI trả lời sau ' + sec(t0) + ':') + ' ' + esc(t.slice(0, 120)) + (aiNotice ? '<br><span style="color:var(--clay)">ⓘ ' + esc(aiNotice) + '</span>' : '');
    } catch (e) { $('#msg').innerHTML = (keyLine ? keyLine + '<br>' : '') + bad(esc(e.message)); }
    btn.disabled = false;
  };
}

/* ---------- Tìm kiếm ---------- */
function viewSearch(term) {
  term = decodeURIComponent(term || '').trim(); document.querySelectorAll('.qinput').forEach(i => i.value = term);
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const nt = norm(term); const res = [];
  if (nt.length >= 2) CH.forEach(c => {
    (c.theory || []).forEach((s, i) => { const txt = htmlToText(s.html); const n = norm(s.h + ' ' + txt); const p = n.indexOf(nt); if (p >= 0) { const raw = (s.h + ' ' + txt); res.push({ href: `#/ch/${c.id}/theory/${i}`, where: chLabel(c) + ' · Lý thuyết', h: s.h, snip: raw.slice(Math.max(0, p - 80), p + 160) }); } });
    (c.quiz || []).forEach((q, i) => { const n = norm(htmlToText(q.q)); const p = n.indexOf(nt); if (p >= 0) res.push({ href: `#/ch/${c.id}/quiz`, where: chLabel(c) + ' · Trắc nghiệm', h: 'Câu hỏi', snip: htmlToText(q.q).slice(0, 220) }); });
  });
  const hl = s => { const e = esc(s); const ne = norm(e); const p = ne.indexOf(nt); return p < 0 ? e : e.slice(0, p) + '<mark>' + e.slice(p, p + term.length) + '</mark>' + e.slice(p + term.length); };
  main.innerHTML = `<div class="wrap"><div class="crumb">Tìm kiếm</div><h2 class="title">Kết quả cho “${esc(term)}”</h2><p class="subtitle">${res.length} kết quả trong lý thuyết và câu hỏi. (Để tìm trong file PDF gốc, mở tab Tài liệu gốc và dùng Ctrl+F.)</p>
  ${res.slice(0, 80).map(r => `<a class="sr" href="${r.href}"><small>${esc(r.where)}</small> — <b>${esc(r.h)}</b><div>…${hl(r.snip)}…</div></a>`).join('') || '<div class="empty">Không tìm thấy.</div>'}</div>`;
}

/* ---------- Router ---------- */
function route() {
  const p = (location.hash || '#/').slice(2).split('/');
  document.body.classList.remove('menu-open');
  renderNav(); window.scrollTo({ top: 0, behavior: 'instant' });
  if (p[0] === 'ch') viewChapter(p[1], p[2], p[3]);
  else if (p[0] === 'exam') viewExam();
  else if (p[0] === 'history') viewHistory();
  else if (p[0] === 'settings') viewSettings();
  else if (p[0] === 'search') viewSearch(p.slice(1).join('/'));
  else viewHome();
}
document.querySelectorAll('.qinput').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) { location.hash = '#/search/' + encodeURIComponent(e.target.value.trim()); e.target.blur(); } }));
window.addEventListener('hashchange', route);
/* Chế độ sáng/tối: mặc định theo hệ thống, bấm nút để chọn và ghi nhớ */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0e1e29' : '#ffffff';
  const b = $('#themeBtn'); if (b) b.title = t === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
}
applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
$('#themeBtn').onclick = () => { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; store.set('theme', t); applyTheme(t); };
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => { if (!store.get('theme', null)) applyTheme(e.matches ? 'dark' : 'light'); });
/* Menu trượt trên màn hình nhỏ */
$('#menuBtn').onclick = () => document.body.classList.toggle('menu-open');
$('#backdrop').onclick = () => document.body.classList.remove('menu-open');
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('menu-open'); });
/* Bản web (PWA): chạy không cần mạng sau lần mở đầu tiên */
const IS_WEB = /^https?:$/.test(location.protocol);
if (IS_WEB && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
route();
