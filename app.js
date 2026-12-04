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
/* Nhà cung cấp AI: Claude (Anthropic), Gemini (Google), Grok (xAI) */
const PROVIDERS = {
  claude: { name: 'Claude (Anthropic)', host: 'api.anthropic.com', keyHint: 'sk-ant-…', keyUrl: 'console.anthropic.com → API Keys', def: 'claude-opus-5-5',
    models: [['claude-opus-5-5', 'Claude Opus 5.5 – chính xác nhất (mặc định)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 – cân bằng tốc độ/chi phí'], ['claude-haiku-5-5', 'Claude Haiku 5.5 – nhanh, rẻ nhất']] },
  gemini: { name: 'Gemini (Google)', host: 'generativelanguage.googleapis.com', keyHint: 'AIza… hoặc AQ.…', keyUrl: 'aistudio.google.com → Get API key', def: 'gemini-flash-latest',
    models: [['gemini-flash-latest', 'Gemini Flash (bản mới nhất) – nhanh, rẻ (mặc định)'], ['gemini-pro-latest', 'Gemini Pro (bản mới nhất) – chấm kỹ hơn, cần bật thanh toán'], ['gemini-3.8-flash', 'Gemini 3.8 Flash'], ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash-Lite – rẻ nhất']] },
  grok: { name: 'Grok (xAI)', host: 'api.x.ai', keyHint: 'xai-…', keyUrl: 'console.x.ai → API Keys', def: 'grok-4.7',
    models: [['grok-4.7', 'Grok 4.7 (mặc định)']] }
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
  aiTimeout = opts.timeout || 180000;
  if (s.provider === 'gemini') return callGemini(s, system, user, maxTokens);
  if (s.provider === 'grok') return callGrok(s, system, user, maxTokens);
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
const BUSY = [500, 502, 503, 504, 529];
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
async function postJSON(url, headers, body, who, model, retries = 2) {
  let r, j;
  for (let attempt = 0; ; attempt++) {
    try { r = await fetchT(url, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, headers), body: JSON.stringify(body) }); }
    catch (e) { throw netErr(e, who); }
    j = await r.json().catch(() => ({}));
    if (!BUSY.includes(r.status) || attempt >= retries) break;
    const wait = [2000, 5000, 8000][attempt] || 8000;   // máy chủ quá tải tạm thời → chờ rồi thử lại
    aiStatus('Máy chủ ' + who + ' đang quá tải, thử lại sau ' + wait / 1000 + ' giây… (' + model + ', lần ' + (attempt + 2) + ')');
    await sleep(wait);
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
const NO_THINK = new Set(); // mô hình Gemini không nhận thinkingLevel
let grokLegacy = false;     // máy chủ xAI không nhận Responses API → dùng Chat Completions
async function callGemini(s, system, user, maxTokens) {
  aiNotice = ''; aiUsedModel = '';
  // Mô hình đã chọn không có hạn mức miễn phí hoặc đang quá tải → tự thử các mô hình Flash khác
  const chain = [...new Set([s.model, 'gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'])];
  let j, lastErr, quotaFallback = false, busyFallback = false;
  for (let i = 0; i < chain.length; i++) {
    const model = chain[i];
    if (i > 0) aiStatus('Đang thử mô hình ' + model + '…');
    try {
      const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
      const body = {
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { maxOutputTokens: Math.max(maxTokens, 2048) }
      };
      // Mức suy luận (thinkingLevel) – thấp hơn thì trả lời nhanh hơn; mô hình không hỗ trợ thì bỏ tham số này
      if (!NO_THINK.has(model)) body.generationConfig.thinkingConfig = { thinkingLevel: s.effort };
      try { j = await postJSON(url, { 'x-goog-api-key': s.apiKey }, body, 'Gemini', model, i === 0 ? 2 : 1); }
      catch (e) {
        if (e.status !== 400 || !/think/i.test(e.raw || '')) throw e;
        NO_THINK.add(model); delete body.generationConfig.thinkingConfig;
        j = await postJSON(url, { 'x-goog-api-key': s.apiKey }, body, 'Gemini', model, i === 0 ? 2 : 1);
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
  if (!j) {
    if (busyFallback) throw new Error('Máy chủ Gemini đang quá tải ở tất cả các mô hình đã thử (' + chain.join(', ') + '). Đây là lỗi tạm thời từ phía Google, không phải do key hay ứng dụng – vui lòng thử lại sau vài phút, hoặc chuyển sang Claude/Grok trong Cài đặt AI.');
    if (lastErr && lastErr.zeroQuota) throw new Error('API key Gemini này không có hạn mức miễn phí cho cả mô hình Pro lẫn Flash (Google đặt giới hạn 0). Hãy tạo key mới tại aistudio.google.com/apikey, hoặc bật thanh toán (billing) cho key, hoặc chuyển sang Claude/Grok.');
    throw lastErr;
  }
  if (j.promptFeedback && j.promptFeedback.blockReason) throw new Error('Gemini từ chối yêu cầu (' + j.promptFeedback.blockReason + '). Hãy thử diễn đạt lại bài làm.');
  const c = (j.candidates || [])[0] || {};
  const text = ((c.content && c.content.parts) || []).filter(p => p.text && !p.thought).map(p => p.text).join('\n').trim();
  if (!text) throw new Error('Gemini không trả về nội dung (finishReason: ' + (c.finishReason || '?') + ').');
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
// Kiểm tra nhanh key + mô hình bằng API liệt kê mô hình (không tốn lượt sinh văn bản)
async function checkKey(s) {
  if (!s.apiKey) throw new Error('Chưa nhập API key.');
  const who = PROVIDERS[s.provider].name.split(' ')[0];
  let url, headers;
  if (s.provider === 'gemini') { url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(s.model); headers = { 'x-goog-api-key': s.apiKey }; }
  else if (s.provider === 'grok') { url = 'https://api.x.ai/v1/models'; headers = { authorization: 'Bearer ' + s.apiKey }; }
  else { url = 'https://api.anthropic.com/v1/models/' + encodeURIComponent(s.model); headers = { 'x-api-key': s.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }; }
  let r;
  try { r = await fetchT(url, { headers }, 15000); } catch (e) { throw netErr(e, who); }
  const j = await r.json().catch(() => ({}));
  if (r.ok) return j;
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
  const item = (href, num, label, extra = '') => `<a href="${href}" class="${(href === '#/' ? (r === '#/' || r === '#') : (r === href || r.startsWith(href + '/'))) ? 'active' : ''}"><span class="num">${num}</span><span>${label}</span>${extra}</a>`;
  let h = '<div class="sec">Tổng quan</div>' + item('#/', '⌂', 'Trang chủ');
  h += '<div class="sec">Nội dung theo chương</div>';
  CH.forEach(c => { const b = bestScore(c.id); h += item('#/ch/' + c.id, c.num === 0 ? 'VN' : c.num, c.short || c.title, b != null ? `<span class="best">${b.toFixed(1)}</span>` : ''); });
  h += '<div class="sec">Luyện thi</div>' + item('#/exam', '✎', 'Thi tổng hợp') + item('#/history', '☰', 'Lịch sử & điểm số') + item('#/settings', '⚙', 'Cài đặt AI');
  $('#nav').innerHTML = h;
  const s = settings();
  $('#aistatus').innerHTML = `<span class="dot ${s.apiKey ? 'on' : ''}"></span>${s.apiKey ? 'AI chấm điểm: ' + esc(PROVIDERS[s.provider].name.split(' ')[0]) + ' · ' + esc(s.model) : 'AI chấm điểm: chưa có API key'}`;
}

/* ---------- Trang chủ ---------- */
function viewHome() {
  const h = history();
  const quizzes = h.filter(x => x.kind === 'quiz' || x.kind === 'exam');
  const avg = quizzes.length ? quizzes.reduce((a, b) => a + b.score10, 0) / quizzes.length : 0;
  const totalQ = CH.reduce((a, c) => a + (c.quiz || []).length, 0), totalE = CH.reduce((a, c) => a + (c.exercises || []).length, 0);
  const done = CH.filter(c => bestScore(c.id) != null).length;
  let cards = CH.map(c => {
    const b = bestScore(c.id);
    return `<a class="chcard" href="#/ch/${c.id}"><span class="n">${chLabel(c)}</span><h4>${esc(c.title)}</h4><p>${esc(c.desc || '')}</p>
    <div class="progress"><i style="width:${b != null ? b * 10 : 0}%"></i></div>
    <div class="meta"><span class="pill g">${(c.theory || []).length} mục lý thuyết</span><span class="pill">${(c.quiz || []).length} trắc nghiệm</span><span class="pill c">${(c.exercises || []).length} tự luận</span>${b != null ? `<span class="pill g">Cao nhất ${b.toFixed(1)}/10</span>` : ''}</div></a>`;
  }).join('');
  // Gợi ý cài vào Màn hình chính khi mở bằng Safari trên iPhone/iPad
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const tip = IS_WEB && iOS && !standalone && !store.get('hideTip', false) ? `<div class="installtip" id="itip"><span style="font-size:20px">📲</span><div><b>Cài thành ứng dụng:</b> bấm nút <b>Chia sẻ</b> <span style="font-size:16px">⎋</span> của Safari → <b>Thêm vào Màn hình chính</b>. Ứng dụng sẽ mở toàn màn hình, chạy được khi không có mạng và giữ dữ liệu ổn định hơn.</div><button aria-label="Đóng" onclick="store.set('hideTip',true);this.parentNode.remove()">×</button></div>` : '';
  main.innerHTML = `<div class="wrap">${tip}
  <div class="hero"><h2>Ôn tập Kế toán tài chính</h2><p>Nội dung đầy đủ theo chương: tóm tắt lý thuyết, tài liệu gốc (slide, giáo trình Kieso, bài tập), trắc nghiệm có chấm điểm & đáp án, bài tập tự luận được AI chấm điểm và nhận xét.</p></div>
  <div class="stats">
    <div class="stat"><b>${CH.length}</b><span>chương / chuyên đề</span></div>
    <div class="stat"><b>${totalQ}</b><span>câu trắc nghiệm</span></div>
    <div class="stat"><b>${totalE}</b><span>bài tập tự luận</span></div>
    <div class="stat"><b>${quizzes.length ? avg.toFixed(1) : '–'}</b><span>điểm TB · đã làm ${done}/${CH.length} chương</span></div>
  </div>
  <div class="row" style="margin-bottom:14px"><h3 style="font-family:var(--serif);color:var(--moss);margin:0">Các chương</h3><span class="spacer"></span><a class="btn ghost small" href="#/exam">Thi tổng hợp</a>${settings().apiKey ? '' : '<a class="btn clay small" href="#/settings">Nhập API key để AI chấm bài</a>'}</div>
  <div class="grid">${cards}</div>
  <p class="credit-line">Thực hiện bởi <a href="https://github.com/nhuyng2701" target="_blank" rel="noopener">@nhuyng2701</a> · <a href="https://github.com/nhuyng2701/on-tap-ke-toan-tai-chinh" target="_blank" rel="noopener">Mã nguồn trên GitHub</a></p></div>`;
}

/* ---------- Trang chương ---------- */
const quizState = {};
function viewChapter(id, tab, arg) {
  const c = chById(id); if (!c) return viewHome();
  tab = tab || 'theory';
  const tabs = [['theory', 'Lý thuyết', (c.theory || []).length], ['docs', 'Tài liệu gốc', (c.docs || []).length], ['quiz', 'Trắc nghiệm', (c.quiz || []).length], ['ex', 'Bài tập tự luận', (c.exercises || []).length]];
  const head = `<div class="crumb">${chLabel(c)}</div><h2 class="title">${esc(c.title)}</h2><p class="subtitle">${esc(c.desc || '')}</p>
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
async function myDocs(id) { try { return ((await pdfDB.keys()) || []).filter(k => typeof k === 'string' && k.startsWith(MY_PREFIX(id))).sort(); } catch (e) { return []; } }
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
   <p>Ngân hàng gồm <b>${n}</b> câu (biên soạn từ file bài tập của chương và bộ câu hỏi “Xác định khoản mục IFRS”). Chấm điểm thang 10 ngay khi nộp, kèm đáp án và giải thích.</p>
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
  const st = { items, ans: {}, submitted: false };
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
        (st.submitted ? `<div class="expl"><b>Đáp án: ${LETTERS[q.a]}.</b> ${q.e || ''}</div>` : '') + '</div>';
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
    renderNav(); draw(); main.scrollTop = 0;
  }
  function showResult() {
    const p = st.correct / items.length * 100;
    const msg = p >= 85 ? 'Xuất sắc! Bạn nắm rất vững nội dung.' : p >= 70 ? 'Khá tốt. Xem lại các câu sai để hoàn thiện.' : p >= 50 ? 'Đạt. Nên ôn lại phần lý thuyết liên quan đến các câu sai.' : 'Chưa đạt. Hãy đọc lại lý thuyết và tài liệu gốc rồi làm lại.';
    const wrong = items.map((it, k) => ({ it, k })).filter(x => st.ans[x.k] !== qOf(x.it).a);
    root.querySelector('#result').innerHTML = `<div class="card"><div class="score"><div class="ring" style="${ringStyle(p)}"><div><span><b>${st.score10.toFixed(1)}</b><br><small>/ 10 điểm</small></span></div></div>
      <div><h3 style="margin:0">Kết quả: ${st.correct}/${items.length} câu đúng</h3><p>${msg}</p>
      <div class="row">${wrong.length ? `<button class="btn clay" id="aiq">✦ AI phân tích bài làm & gợi ý ôn tập</button>` : ''}<span class="hint">Đáp án đúng được tô xanh, lựa chọn sai tô đỏ bên dưới.</span></div></div></div><div id="aiqout"></div></div>`;
    const b = root.querySelector('#aiq');
    if (b) b.onclick = async () => {
      b.disabled = true; b.innerHTML = '<span class="spin"></span> AI đang phân tích…';
      aiStatus = t => { b.innerHTML = '<span class="spin"></span> ' + esc(t); };
      const lst = wrong.slice(0, 30).map(x => { const q = qOf(x.it); return `- [${chLabel(chById(x.it.ch))}] ${htmlToText(q.q)}\n  Sinh viên chọn: ${st.ans[x.k] == null ? '(bỏ trống)' : htmlToText(q.o[st.ans[x.k]])}\n  Đáp án đúng: ${htmlToText(q.o[q.a])}`; }).join('\n');
      try {
        const t = await callClaude('Bạn là giảng viên Kế toán tài chính (IFRS – Kieso, chuẩn mực kế toán Việt Nam). Trả lời bằng tiếng Việt, súc tích, dùng gạch đầu dòng.',
          `Sinh viên vừa làm bài trắc nghiệm "${meta.title}" được ${st.correct}/${items.length} câu (điểm ${st.score10}/10). Các câu làm sai:\n${lst}\n\nHãy: (1) giải thích ngắn gọn vì sao đáp án đúng là đúng và lựa chọn của sinh viên sai ở đâu cho từng câu; (2) chỉ ra các mảng kiến thức còn yếu; (3) đề xuất kế hoạch ôn tập cụ thể.`, 6000);
        root.querySelector('#aiqout').innerHTML = `<div class="ai"><h4>✦ Nhận xét của AI</h4>${md(t)}${aiNotice ? `<div class="hint">ⓘ ${esc(aiNotice)}</div>` : ''}</div>`;
        addHistory({ kind: 'ai', ch: meta.ch || null, title: 'AI phân tích: ' + meta.title, score10: st.score10, correct: st.correct, total: items.length });
      } catch (e) { root.querySelector('#aiqout').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
      b.disabled = false; b.innerHTML = '✦ Phân tích lại bằng AI';
    };
  }
  draw();
  if (meta.minutes) {
    let left = meta.minutes * 60;
    const tick = () => { const el = $('#timer'); if (!el) { clearInterval(timerId); return; } el.textContent = '⏱ ' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); if (left-- <= 0) { clearInterval(timerId); alert('Hết giờ! Bài làm được nộp tự động.'); submit(); } };
    tick(); timerId = setInterval(tick, 1000);
  }
}

/* ---------- Bài tập tự luận + chấm AI ---------- */
function exercisesHTML(c) {
  const ex = c.exercises || [];
  if (!ex.length) return '<div class="empty">Chương này chưa có bài tập tự luận.</div>';
  const ans = store.get('answers', {}), ai = store.get('aires', {});
  return `<div class="note">Làm bài vào ô trả lời (có thể trình bày bút toán dạng <i>Nợ TK… / Có TK…</i> hoặc tiếng Anh). Bấm <b>Chấm bằng AI</b> để nhận điểm (thang 10) và nhận xét chi tiết; bấm <b>Lời giải tham khảo</b> để đối chiếu. Bài làm được lưu tự động.</div>` +
    ex.map(e => `<div class="card ex" id="ex-${e.id}"><div class="exh"><span class="pill c">${esc(e.tag || '')}</span><h3>${esc(e.title)}</h3></div>
    <div>${e.q}</div>
    <label class="f">Bài làm của bạn</label><textarea data-ex="${e.id}" placeholder="Nhập lời giải…">${esc(ans[e.id] || '')}</textarea>
    <div class="row" style="margin-top:10px"><button class="btn" data-grade="${e.id}">✦ Chấm bằng AI</button><button class="btn ghost" data-sol="${e.id}">Lời giải tham khảo</button><span class="spacer"></span><span class="hint" data-saved="${e.id}"></span></div>
    <div class="sol" data-solbox="${e.id}" style="display:none"><h4>Lời giải tham khảo</h4>${e.sol}</div>
    <div data-aibox="${e.id}">${ai[e.id] ? aiResultHTML(ai[e.id]) : ''}</div></div>`).join('');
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
  main.querySelectorAll('[data-sol]').forEach(b => b.onclick = () => { const box = main.querySelector(`[data-solbox="${b.dataset.sol}"]`); const show = box.style.display === 'none'; box.style.display = show ? 'block' : 'none'; b.textContent = show ? 'Ẩn lời giải' : 'Lời giải tham khảo'; });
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
  const kind = { quiz: 'Trắc nghiệm', exam: 'Thi tổng hợp', essay: 'Tự luận (AI)', ai: 'AI phân tích' };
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
  main.innerHTML = `<div class="wrap"><div class="crumb">Cấu hình</div><h2 class="title">Cài đặt AI chấm điểm</h2><p class="subtitle">Chọn nhà cung cấp AI để chấm bài tự luận và phân tích bài trắc nghiệm: Claude (Anthropic), Gemini (Google) hoặc Grok (xAI).</p>
  <div class="card">
    <label class="f">Nhà cung cấp AI</label>
    <select id="prov" style="min-width:380px">${Object.entries(PROVIDERS).map(([k, p]) => `<option value="${k}" ${prov === k ? 'selected' : ''}>${p.name}${s.keys[k] ? ' – đã có key' : ''}</option>`).join('')}</select>
    <div id="pbox"></div>
    <div class="row" style="margin-top:18px"><button class="btn" id="save">Lưu cài đặt</button><button class="btn ghost" id="test">Kiểm tra kết nối</button><span id="msg" class="hint"></span></div>
  </div>
  <div class="card"><h3>Cách AI chấm bài</h3><ul><li><b>Trắc nghiệm:</b> chấm tự động ngay trên máy (không cần AI); AI chỉ dùng khi bạn bấm “AI phân tích bài làm”.</li><li><b>Tự luận:</b> AI đối chiếu bài làm với đề và lời giải tham khảo, cho điểm thang 10 kèm ý đúng, lỗi sai và gợi ý ôn tập.</li><li>Mỗi nhà cung cấp lưu key riêng; ứng dụng dùng nhà cung cấp đang được chọn. Cần Internet khi dùng AI; chi phí tính theo bảng giá của nhà cung cấp đó.</li></ul></div></div>`;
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
    <p class="hint">Mức suy luận càng cao thì AI trả lời càng chậm. Nút “Kiểm tra kết nối” luôn dùng mức Thấp.</p>`;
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
  term = decodeURIComponent(term || '').trim(); $('#q').value = term;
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
  renderNav(); main.scrollTop = 0; window.scrollTo(0, 0);
  if (p[0] === 'ch') viewChapter(p[1], p[2], p[3]);
  else if (p[0] === 'exam') viewExam();
  else if (p[0] === 'history') viewHistory();
  else if (p[0] === 'settings') viewSettings();
  else if (p[0] === 'search') viewSearch(p.slice(1).join('/'));
  else viewHome();
}
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.hash = '#/search/' + encodeURIComponent(e.target.value.trim()); });
window.addEventListener('hashchange', route);
/* Menu trượt trên màn hình nhỏ */
$('#menuBtn').onclick = () => document.body.classList.toggle('menu-open');
$('#backdrop').onclick = () => document.body.classList.remove('menu-open');
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('menu-open'); });
/* Bản web (PWA): chạy không cần mạng sau lần mở đầu tiên */
const IS_WEB = /^https?:$/.test(location.protocol);
if (IS_WEB && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
route();
