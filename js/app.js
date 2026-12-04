'use strict';
/* =========================================================
   HSK5 cùng Boya — ứng dụng học tiếng Trung (chạy hoàn toàn trên trình duyệt)
   Dữ liệu tiến độ lưu trong localStorage.
   ========================================================= */

// ---------- tiện ích ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAY = 86400000;
const fmtDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => fmtDate(new Date());
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

// nút xác nhận 2 lần bấm (thay cho confirm(), vốn bị chặn ở một số trình xem)
function confirmClick(btn, label, fn) {
  if (btn.dataset.armed) { fn(); return; }
  const old = btn.innerHTML; btn.dataset.armed = '1'; btn.innerHTML = label;
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.innerHTML = old; } }, 3000);
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 1800);
}

// ---------- trạng thái ----------
const KEY = 'hsk5-boya-v1';
const defaults = () => ({
  cards: {}, newLog: {}, days: [], roadmap: {}, weekNotes: {}, custom: [], daily: {}, grammarDone: {},
  settings: { newPerDay: 10, showPinyin: false, reverse: false, rate: 0.85, startDate: today(), examDate: '', deck: '4' },
  stats: { quizRight: 0, quizTotal: 0 },
});
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) { const d = defaults(); return { ...d, ...s, settings: { ...d.settings, ...s.settings }, stats: { ...d.stats, ...s.stats } }; }
  } catch (e) { /* bỏ qua */ }
  return defaults();
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Không lưu được tiến độ'); } }
function markStudied() { const t = today(); if (!S.days.includes(t)) S.days.push(t); save(); }
function streak() {
  const set = new Set(S.days); const d = new Date(); let n = 0;
  if (!set.has(fmtDate(d))) d.setDate(d.getDate() - 1);
  while (set.has(fmtDate(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- từ vựng ----------
function customWords() { return S.custom.map(c => ({ ...c, id: 'c:' + c.h, level: 'c' })); }
function allWords() { return [...VOCAB, ...customWords()]; }
function wordById(id) { return allWords().find(w => w.id === id); }
function wordsOfDeck(deck) {
  if (deck === 'all') return allWords();
  if (deck === 'c') return customWords();
  return VOCAB.filter(w => w.level === deck);
}
const levelName = l => ({ '4': 'HSK4', '5': 'HSK5', 'c': 'Của tôi' }[l] || l);
function status(id) {
  const c = S.cards[id];
  if (!c) return ['new', 'Chưa học'];
  if (c.i >= 21) return ['master', 'Thành thạo'];
  return ['learn', 'Đang học'];
}

// ---------- SRS (lặp lại ngắt quãng, kiểu SM-2 rút gọn) ----------
function nextState(c, g) {
  const now = Date.now();
  c = c ? { ...c } : { e: 2.5, i: 0, r: 0, l: 0, d: now };
  if (g === 0) { c.l++; c.r = 0; c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.d = now + 10 * 60000; return c; }
  if (g === 1) { c.i = c.r === 0 ? 1 : Math.max(c.i + 1, Math.round(c.i * 1.2)); c.e = Math.max(1.3, c.e - 0.15); }
  else if (g === 2) { c.i = c.r === 0 ? 2 : c.r === 1 ? 4 : Math.max(c.i + 1, Math.round(c.i * c.e)); }
  else { c.i = c.r === 0 ? 4 : Math.max(c.i + 2, Math.round(Math.max(c.i, 1) * c.e * 1.3)); c.e += 0.15; }
  c.r++; c.d = startOfDay() + c.i * DAY;
  return c;
}
const intervalLabel = c => c.i === 0 ? '10 phút' : c.i < 30 ? `${c.i} ngày` : c.i < 365 ? `${Math.round(c.i / 30)} tháng` : `${(c.i / 365).toFixed(1)} năm`;
function dueIds(deck = 'all') { const now = Date.now(); return wordsOfDeck(deck).filter(w => S.cards[w.id] && S.cards[w.id].d <= now).map(w => w.id); }
function newLeftToday() { return Math.max(0, S.settings.newPerDay - (S.newLog[today()] || 0)); }

// ---------- phát âm (Web Speech API) ----------
let zhVoice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  zhVoice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('Trình duyệt không hỗ trợ đọc tiếng'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; if (zhVoice) u.voice = zhVoice; u.rate = rate || S.settings.rate;
  speechSynthesis.speak(u);
  return u;
}
const sayBtn = (text, title = 'Nghe') => `<button class="icon-btn" data-say="${esc(text)}" title="${title}">🔊</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.stopPropagation(); speak(b.dataset.say, b.dataset.rate ? +b.dataset.rate : undefined); }
});

// ---------- router ----------
const routes = {};
let current = '';
function go(hash) { location.hash = hash; }
function render() {
  const [r, ...rest] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  current = routes[r] ? r : 'home';
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === current));
  // thay phần tử mới để không cộng dồn các event listener của trang trước
  const old = $('#app'); const app = old.cloneNode(false); old.replaceWith(app);
  routes[current](app, rest.map(decodeURIComponent));
  renderTopStats();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
function renderTopStats() {
  const due = dueIds().length;
  $('#topStats').innerHTML = `<span title="Chuỗi ngày học">🔥 <b>${streak()}</b><span class="hide-xs"> ngày</span></span>
    <span title="Thẻ cần ôn hôm nay">🃏 <b>${due}</b><span class="hide-xs"> cần ôn</span></span>`;
}

function currentWeek() {
  const start = new Date(S.settings.startDate + 'T00:00:00').getTime();
  const w = Math.floor((startOfDay() - start) / (7 * DAY)) + 1;
  return Math.min(24, Math.max(1, w));
}
function weekProgress(w) {
  const wk = WEEKS[w - 1]; const done = wk.tasks.filter((_, i) => S.roadmap[`w${w}-${i}`]).length;
  return [done, wk.tasks.length];
}

/* =========================================================
   TRANG: HÔM NAY
   ========================================================= */
routes.home = (app) => {
  const w = currentWeek(); const wk = WEEKS[w - 1]; const ph = PHASES.find(p => p.id === wk.phase);
  const learned = id => !!S.cards[id];
  const lv = l => { const ws = VOCAB.filter(x => x.level === l); return [ws.filter(x => learned(x.id)).length, ws.length]; };
  const [l4, n4] = lv('4'), [l5, n5] = lv('5');
  const cw = customWords(); const lc = cw.filter(x => learned(x.id)).length;
  const mastered = Object.values(S.cards).filter(c => c.i >= 21).length;
  const due = dueIds().length;
  const daily = S.daily[today()] || {};
  let countdown = '';
  if (S.settings.examDate) {
    const days = Math.ceil((new Date(S.settings.examDate + 'T00:00:00') - startOfDay()) / DAY);
    countdown = days >= 0 ? `Còn <b>${days}</b> ngày đến kỳ thi HSK5` : 'Kỳ thi đã qua — cập nhật ngày thi mới nhé!';
  }
  const links = { review: '#/flash', new: '#/flash', hanzi: '#/hanzi', boya: '#/words/add', talk: '#/talk', write: '#/grammar/order' };

  // lịch hoạt động 12 tuần
  const set = new Set(S.days); const cells = [];
  const end = new Date(); const startD = new Date(); startD.setDate(end.getDate() - 83 - end.getDay());
  for (let d = new Date(startD); d <= end; d.setDate(d.getDate() + 1)) {
    const f = fmtDate(d); cells.push(`<i class="${set.has(f) ? 'on' : ''} ${f === today() ? 'today' : ''}" title="${f}"></i>`);
  }

  app.innerHTML = `
  <div class="stack">
    <div class="card hero">
      <h1>加油！Mục tiêu: HSK5 🎯</h1>
      <p>Tuần <b>${w}</b>/24 · Giai đoạn ${ph.id}: <b>${ph.name}</b></p>
      <p>${countdown || 'Đặt ngày thi ở phần Cài đặt bên dưới để xem đếm ngược.'}</p>
    </div>

    <div class="grid g4">
      <div class="card stat"><div class="num">🔥 ${streak()}</div><div class="lbl">Chuỗi ngày học</div></div>
      <div class="card stat"><div class="num">${Object.keys(S.cards).length}</div><div class="lbl">Từ đã học</div></div>
      <div class="card stat"><div class="num">${mastered}</div><div class="lbl">Từ thành thạo (≥ 21 ngày)</div></div>
      <div class="card stat"><div class="num" style="color:var(--red)">${due}</div><div class="lbl">Thẻ cần ôn hôm nay</div></div>
    </div>

    <div class="grid g2">
      <div class="card">
        <div class="row"><h2 style="margin:0">📅 Hôm nay (~60 phút)</h2><span class="spacer"></span>
          <a class="btn primary sm" href="#/flash">Bắt đầu ôn →</a></div>
        <p class="muted small" style="margin:6px 0 8px">Ôn ${due} thẻ · ${newLeftToday()} từ mới còn lại hôm nay</p>
        ${DAILY_ROUTINE.map(([k, t, m]) => `
          <label class="check ${daily[k] ? 'done' : ''}">
            <input type="checkbox" data-daily="${k}" ${daily[k] ? 'checked' : ''}>
            <span>${t} <span class="muted small">· ${m}</span></span>
            <span class="spacer"></span><a href="${links[k]}" class="small">Mở</a>
          </label>`).join('')}
      </div>
      <div class="card">
        <div class="row"><h2 style="margin:0">🗺️ Tuần ${w}: việc cần làm</h2><span class="spacer"></span>
          <a class="btn sm" href="#/roadmap">Lộ trình</a></div>
        <p class="muted small" style="margin:6px 0 8px">${esc(ph.book)}</p>
        ${wk.tasks.map((t, i) => { const k = `w${w}-${i}`; return `
          <label class="check ${S.roadmap[k] ? 'done' : ''}"><input type="checkbox" data-road="${k}" ${S.roadmap[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`; }).join('')}
      </div>
    </div>

    <div class="grid g2">
      <div class="card">
        <h2>📈 Tiến độ từ vựng</h2>
        ${[['HSK4 trọng điểm', l4, n4, '#/flash/4'], ['HSK5 trọng điểm', l5, n5, '#/flash/5'], ['Từ của tôi (Boya)', lc, cw.length, '#/words/add']].map(([n, a, b, h]) => `
          <div style="margin-bottom:12px"><div class="row small"><a href="${h}">${n}</a><span class="spacer"></span><span class="muted">${a}/${b}</span></div>
          <div class="progress"><div style="width:${pct(a, b)}%"></div></div></div>`).join('')}
        <p class="small muted" style="margin:0">Mẹo: HSK5 cần ~2.500 từ. Hãy thêm từ mới từng bài Boya vào <a href="#/words/add">Từ của tôi</a> để học bằng thẻ.</p>
      </div>
      <div class="card">
        <h2>🗓️ 12 tuần gần đây</h2>
        <div class="heat">${cells.join('')}</div>
        <p class="small muted">Mỗi ô là một ngày có học. Đừng để đứt chuỗi!</p>
        <p class="small">Quiz mặt chữ: <b>${S.stats.quizRight}</b>/${S.stats.quizTotal} đúng (${pct(S.stats.quizRight, S.stats.quizTotal)}%)</p>
      </div>
    </div>

    <details class="card" id="settings">
      <summary><b>⚙️ Cài đặt & sao lưu</b></summary>
      <div class="grid g3" style="margin-top:14px">
        <label class="field">Từ mới mỗi ngày<input type="number" min="0" max="100" id="sNew" value="${S.settings.newPerDay}"></label>
        <label class="field">Tốc độ đọc (0.5–1.2)<input type="number" step="0.05" min="0.5" max="1.2" id="sRate" value="${S.settings.rate}"></label>
        <label class="field">Ngày bắt đầu lộ trình<input type="date" id="sStart" value="${S.settings.startDate}"></label>
        <label class="field">Ngày thi HSK5 dự kiến<input type="date" id="sExam" value="${S.settings.examDate}"></label>
        <label class="check" style="align-self:end"><input type="checkbox" id="sPy" ${S.settings.showPinyin ? 'checked' : ''}><span>Hiện pinyin ở mặt trước thẻ</span></label>
      </div>
      <div class="row" style="margin-top:14px">
        <button class="btn" id="bExport">⬇️ Xuất tiến độ (JSON)</button>
        <button class="btn" id="bCopy">📋 Sao chép dữ liệu</button>
        <label class="btn">⬆️ Nhập tiến độ<input type="file" id="bImport" accept=".json" hidden></label>
        <span class="spacer"></span>
        <button class="btn" id="bReset" style="color:var(--red)">Xóa toàn bộ tiến độ</button>
      </div>
      <p class="small muted">Tiến độ được lưu trên trình duyệt này. Xuất file JSON để chuyển sang máy khác.</p>
    </details>
  </div>`;

  app.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.daily) { S.daily[today()] = { ...(S.daily[today()] || {}), [t.dataset.daily]: t.checked }; markStudied(); t.closest('.check').classList.toggle('done', t.checked); renderTopStats(); }
    if (t.dataset.road) { S.roadmap[t.dataset.road] = t.checked; save(); t.closest('.check').classList.toggle('done', t.checked); }
    if (t.id === 'sNew') { S.settings.newPerDay = Math.max(0, Math.min(100, +t.value || 0)); save(); }
    if (t.id === 'sRate') { S.settings.rate = Math.max(0.5, Math.min(1.2, +t.value || 0.85)); save(); }
    if (t.id === 'sStart' && t.value) { S.settings.startDate = t.value; save(); render(); }
    if (t.id === 'sExam') { S.settings.examDate = t.value; save(); render(); }
    if (t.id === 'sPy') { S.settings.showPinyin = t.checked; save(); }
    if (t.id === 'bImport' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { try { const d = JSON.parse(r.result); if (!d.cards) throw 0; localStorage.setItem(KEY, JSON.stringify(d)); S = load(); toast('Đã nhập tiến độ'); render(); } catch (err) { toast('File không hợp lệ'); } };
      r.readAsText(t.files[0]);
    }
  });
  $('#bExport').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
    a.download = `hsk5-tien-do-${today()}.json`; a.click();
  };
  $('#bCopy').onclick = async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(S)); toast('Đã sao chép — dán vào file .json để lưu'); }
    catch (e) { toast('Không sao chép được'); }
  };
  $('#bReset').onclick = e => confirmClick(e.currentTarget, 'Bấm lần nữa để xóa hết', () => { S = defaults(); save(); toast('Đã xóa tiến độ'); render(); });
};

/* =========================================================
   TRANG: LỘ TRÌNH
   ========================================================= */
routes.roadmap = (app) => {
  const cw = currentWeek();
  app.innerHTML = `
  <h1>🗺️ Lộ trình HSK4 → HSK5 (24 tuần)</h1>
  <p class="sub">Bắt đầu: ${S.settings.startDate} · Bạn đang ở <b>tuần ${cw}</b>. Mỗi ngày ~60 phút, mỗi tuần 1 bài Boya. Đổi ngày bắt đầu trong <a href="#/home">Cài đặt</a>.</p>

  <div class="timeline">${PHASES.map(p => {
    let d = 0, t = 0; for (let w = p.from; w <= p.to; w++) { const [a, b] = weekProgress(w); d += a; t += b; }
    return `<div class="phase ${cw >= p.from && cw <= p.to ? 'current' : ''}" style="--c:${p.color}">
      <div class="small muted">Tuần ${p.from}–${p.to}</div><b>GĐ ${p.id}. ${p.name}</b>
      <p class="small" style="margin:6px 0">${esc(p.goal)}</p>
      <div class="progress"><div style="width:${pct(d, t)}%;background:${p.color}"></div></div>
      <div class="small muted" style="margin-top:4px">${pct(d, t)}% hoàn thành</div></div>`;
  }).join('')}</div>

  <div class="grid g2" style="margin-top:16px">
    <div class="card">
      <h2>📝 Cấu trúc đề HSK5 (HSK 2.0)</h2>
      <table class="exam-table">
        <tr><th>Phần</th><th>Số câu</th><th>Thời gian</th></tr>
        <tr><td>听力 Nghe</td><td>45</td><td>~30 phút</td></tr>
        <tr><td>阅读 Đọc</td><td>45</td><td>45 phút</td></tr>
        <tr><td>书写 Viết</td><td>10 (8 sắp xếp câu + 2 đoạn văn 80 chữ)</td><td>40 phút</td></tr>
      </table>
      <p class="small muted">Tổng 300 điểm, đạt từ 180. Lượng từ yêu cầu ~2.500. Nếu bạn thi theo chuẩn HSK 3.0 mới, hãy kiểm tra lại cấu trúc đề tại điểm thi.</p>
    </div>
    <div class="card">
      <h2>📘 Gắn với giáo trình Boya</h2>
      ${PHASES.map(p => `<p style="margin:0 0 8px"><b style="color:${p.color}">GĐ ${p.id}</b> · ${esc(p.book)}</p>`).join('')}
      <p class="small muted">Ghi số bài Boya bạn học mỗi tuần ở ô "Bài Boya" bên dưới, và nhập từ mới của bài vào <a href="#/words/add">Từ của tôi</a> để ôn bằng thẻ.</p>
    </div>
  </div>

  <div class="stack" style="margin-top:16px">
    ${PHASES.map(p => `
      <h2 style="margin-top:22px;color:${p.color}">Giai đoạn ${p.id}: ${p.name}</h2>
      ${WEEKS.filter(w => w.phase === p.id).map(wk => {
        const [d, t] = weekProgress(wk.w);
        return `<details class="week ${wk.w === cw ? 'current' : ''} ${d === t ? 'complete' : ''}" ${wk.w === cw ? 'open' : ''}>
          <summary><div class="wnum">${wk.w}</div><div style="flex:1"><b>Tuần ${wk.w}</b>${wk.w === cw ? ' <span class="badge" style="background:var(--red);color:#fff;border:none">Tuần này</span>' : ''}
            <div class="small muted">${d}/${t} việc${S.weekNotes[wk.w] ? ' · Boya: ' + esc(S.weekNotes[wk.w]) : ''}</div></div>
            <div style="width:90px" class="progress"><div style="width:${pct(d, t)}%"></div></div></summary>
          <div class="wbody">
            ${wk.tasks.map((task, i) => { const k = `w${wk.w}-${i}`; return `<label class="check ${S.roadmap[k] ? 'done' : ''}"><input type="checkbox" data-road="${k}" ${S.roadmap[k] ? 'checked' : ''}><span>${esc(task)}</span></label>`; }).join('')}
            <label class="field" style="margin-top:8px">Bài Boya tuần này (ví dụ: 冲刺篇 I – 第3课)<input type="text" data-note="${wk.w}" value="${esc(S.weekNotes[wk.w] || '')}"></label>
          </div></details>`;
      }).join('')}`).join('')}
  </div>`;

  app.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.road) { S.roadmap[t.dataset.road] = t.checked; markStudied(); t.closest('.check').classList.toggle('done', t.checked); }
    if (t.dataset.note) { S.weekNotes[t.dataset.note] = t.value.trim(); save(); toast('Đã lưu'); }
  });
};

/* =========================================================
   TRANG: THẺ TỪ (SRS)
   ========================================================= */
let FS = null;
routes.flash = (app, [deckArg]) => {
  if (deckArg && ['4', '5', 'c', 'all'].includes(deckArg)) { S.settings.deck = deckArg; save(); }
  const deck = S.settings.deck;
  const words = wordsOfDeck(deck);
  const due = dueIds(deck);
  const left = newLeftToday();
  const fresh = words.filter(w => !S.cards[w.id]);

  if (!FS || FS.deck !== deck || FS.done) {
    FS = { deck, queue: [...shuffle(due), ...fresh.slice(0, left).map(w => w.id)], revealed: false, count: 0, done: false };
  }

  app.innerHTML = `
  <div class="flash-wrap">
    <h1>🃏 Thẻ từ</h1>
    <p class="sub">Lặp lại ngắt quãng: thẻ nhớ tốt sẽ xuất hiện thưa dần, thẻ hay quên sẽ quay lại sớm.</p>
    <div class="tabs">${['4', '5', 'c', 'all'].map(d => `<a class="tab ${d === deck ? 'active' : ''}" href="#/flash/${d}">${d === 'all' ? 'Tất cả' : levelName(d)}</a>`).join('')}</div>
    <div class="row small muted" style="margin-bottom:10px">
      <span>Cần ôn: <b id="fDue">${due.length}</b></span><span>· Từ mới còn: <b id="fNew">${Math.min(left, fresh.length)}</b></span>
      <span class="spacer"></span>
      <label class="row"><input type="checkbox" id="fRev" ${S.settings.reverse ? 'checked' : ''}> Việt → Trung</label>
      <label class="row"><input type="checkbox" id="fPy" ${S.settings.showPinyin ? 'checked' : ''}> Pinyin</label>
    </div>
    <div id="fcard"></div>
  </div>`;
  $('#fRev').onchange = e => { S.settings.reverse = e.target.checked; save(); drawCard(); };
  $('#fPy').onchange = e => { S.settings.showPinyin = e.target.checked; save(); drawCard(); };
  drawCard();
};

function drawCard() {
  const box = $('#fcard'); if (!box) return;
  const fd = $('#fDue'), fn = $('#fNew');
  if (fd) fd.textContent = dueIds(FS.deck).length;
  if (fn) fn.textContent = Math.min(newLeftToday(), wordsOfDeck(FS.deck).filter(w => !S.cards[w.id]).length);
  if (!FS.queue.length) {
    FS.done = true;
    const deckWords = wordsOfDeck(FS.deck);
    box.innerHTML = `<div class="card empty"><div class="e">🎉</div>
      <h2>${FS.count ? `Xong! Bạn đã ôn ${FS.count} thẻ.` : (deckWords.length ? 'Không còn thẻ nào cho hôm nay.' : 'Bộ thẻ này đang trống.')}</h2>
      <p>${deckWords.length ? 'Quay lại vào ngày mai, hoặc luyện thêm:' : 'Thêm từ trong mục Từ vựng → Thêm từ Boya.'}</p>
      <div class="row" style="justify-content:center">
        <a class="btn" href="#/hanzi">Quiz mặt chữ</a>
        ${S.settings.newPerDay ? `<button class="btn" id="moreNew">+5 từ mới</button>` : ''}
        <a class="btn" href="#/words">Xem danh sách từ</a></div></div>`;
    const m = $('#moreNew'); if (m) m.onclick = () => { S.settings.newPerDay += 5; save(); FS = null; render(); };
    return;
  }
  const id = FS.queue[0]; const w = wordById(id);
  if (!w) { FS.queue.shift(); return drawCard(); }
  const c = S.cards[id]; const isNew = !c; const rev = S.settings.reverse;
  const front = rev
    ? `<div class="mean" style="font-size:26px">${esc(w.v)}</div><div class="muted small" style="margin-top:8px">Nhớ lại chữ Hán & cách đọc (tốt nhất viết ra giấy)</div>`
    : `<div class="big">${esc(w.h)}</div>${S.settings.showPinyin ? `<div class="py">${esc(w.p)}</div>` : ''}`;
  const back = `
    ${rev ? `<div class="big">${esc(w.h)}</div>` : ''}
    <div class="py">${esc(w.p)}</div>
    ${rev ? '' : `<div class="mean">${esc(w.v)}</div>`}
    ${w.ex ? `<div class="ex"><div class="row" style="justify-content:center"><span class="zh">${esc(w.ex)}</span>${sayBtn(w.ex)}</div><div class="muted small">${esc(w.exv || '')}</div></div>` : ''}`;
  box.innerHTML = `
    <div class="card flash">
      <div class="corner"><span class="badge l${w.level}">${levelName(w.level)}</span> ${isNew ? '<span class="badge" style="background:#fff3cd">Mới</span>' : ''}</div>
      <div class="corner-r">${sayBtn(w.h)}<a class="icon-btn" href="#/hanzi/write/${encodeURIComponent(w.h)}" title="Luyện viết">✍️</a></div>
      ${front}
      ${FS.revealed ? back : ''}
    </div>
    ${FS.revealed
      ? `<div class="grades">${[['Quên', 0], ['Khó', 1], ['Được', 2], ['Dễ', 3]].map(([n, g]) => `<button class="grade g${g}" data-g="${g}">${n}<small>${intervalLabel(nextState(c, g))}</small></button>`).join('')}</div>
         <div class="kbd">Phím tắt: 1 Quên · 2 Khó · 3 Được · 4 Dễ</div>`
      : `<button class="btn primary" style="width:100%;margin-top:14px;padding:14px" id="reveal">Lật thẻ</button><div class="kbd">Phím cách (Space) để lật · Còn ${FS.queue.length} thẻ</div>`}`;
  if (!FS.revealed) $('#reveal').onclick = reveal;
  else $$('.grade', box).forEach(b => b.onclick = () => grade(+b.dataset.g));
}
function reveal() { FS.revealed = true; drawCard(); const w = wordById(FS.queue[0]); if (w) speak(w.h); }
function grade(g) {
  const id = FS.queue.shift();
  if (!S.cards[id]) S.newLog[today()] = (S.newLog[today()] || 0) + 1;
  S.cards[id] = nextState(S.cards[id], g);
  if (g === 0) FS.queue.splice(Math.min(3, FS.queue.length), 0, id);
  FS.count++; FS.revealed = false;
  markStudied(); renderTopStats(); drawCard();
}
document.addEventListener('keydown', e => {
  if (current !== 'flash' || !FS || e.target.matches('input, textarea, select')) return;
  if (!FS.revealed && (e.code === 'Space' || e.key === 'Enter') && FS.queue.length) { e.preventDefault(); reveal(); }
  else if (FS.revealed && ['1', '2', '3', '4'].includes(e.key)) grade(+e.key - 1);
});

/* =========================================================
   TRANG: NHỚ MẶT CHỮ
   ========================================================= */
let QZ = { mode: 'h2v', right: 0, total: 0, q: null };
routes.hanzi = (app, [tab = 'quiz', arg]) => {
  const tabs = [['quiz', '🎯 Quiz mặt chữ'], ['confuse', '👀 Chữ dễ nhầm'], ['radical', '🧩 Bộ thủ'], ['write', '✍️ Luyện viết']];
  app.innerHTML = `
    <h1>字 Nhớ mặt chữ</h1>
    <p class="sub">Nhận diện chữ không cần pinyin, phân biệt chữ giống nhau, hiểu bộ thủ và tập viết đúng thứ tự nét.</p>
    <div class="tabs">${tabs.map(([k, n]) => `<a class="tab ${k === tab ? 'active' : ''}" href="#/hanzi/${k}">${n}</a>`).join('')}</div>
    <div id="hz"></div>`;
  const box = $('#hz');
  if (tab === 'quiz') hanziQuiz(box);
  else if (tab === 'confuse') confusePage(box);
  else if (tab === 'radical') radicalPage(box);
  else writePage(box, arg);
};

function quizPool() {
  const learned = allWords().filter(w => S.cards[w.id]);
  return learned.length >= 12 ? learned : VOCAB;
}
function distractors(w, pool, n = 3) {
  const others = pool.filter(x => x.h !== w.h && x.v !== w.v);
  const share = shuffle(others.filter(x => [...x.h].some(ch => w.h.includes(ch))));
  const same = shuffle(others.filter(x => x.h.length === w.h.length && !share.includes(x)));
  const rest = shuffle(others);
  const out = [];
  for (const x of [...share, ...same, ...rest]) { if (out.length >= n) break; if (!out.includes(x)) out.push(x); }
  return out;
}
function hanziQuiz(box) {
  const modes = [['h2v', 'Chữ → Nghĩa'], ['v2h', 'Nghĩa → Chữ'], ['listen', 'Nghe → Chữ'], ['fill', 'Điền chữ dễ nhầm']];
  box.innerHTML = `
    <div class="row" style="margin-bottom:12px">${modes.map(([k, n]) => `<button class="chip ${QZ.mode === k ? 'active' : ''}" data-m="${k}">${n}</button>`).join('')}
      <span class="spacer"></span><span class="muted small">Phiên này: <b>${QZ.right}</b>/${QZ.total}</span></div>
    <div class="card" id="qbox" style="max-width:640px"></div>
    <p class="small muted">Quiz lấy từ những từ bạn đã học trong Thẻ từ (nếu đã học ≥ 12 từ), nếu chưa thì lấy toàn bộ danh sách.</p>`;
  $$('[data-m]', box).forEach(b => b.onclick = () => { QZ.mode = b.dataset.m; QZ.q = null; hanziQuiz(box); });
  newQuestion();
}
function newQuestion() {
  const qb = $('#qbox'); if (!qb) return;
  let prompt, options, answer, after = '';
  if (QZ.mode === 'fill') {
    const g = pick(CONFUSABLES); const ch = pick(g.chars);
    const word = ch[3]; const blank = word.replace(ch[0], '＿');
    answer = ch[0]; options = shuffle(g.chars.map(c => c[0]));
    prompt = `<div class="q-prompt"><div class="muted small">Chọn chữ đúng điền vào chỗ trống</div><div class="big">${esc(blank)}</div>${sayBtn(word)}</div>`;
    after = `<b class="hz" style="font-size:20px">${esc(word)}</b> — ${g.chars.map(c => `<span class="hz">${c[0]}</span> ${c[1]}: ${c[2]}`).join(' · ')}<div class="tip">💡 ${esc(g.tip)}</div>`;
    QZ.q = { answer, options, prompt, after, hz: true };
  } else {
    const pool = quizPool(); const w = pick(pool); const ds = distractors(w, pool);
    const all = shuffle([w, ...ds]);
    if (QZ.mode === 'h2v') {
      prompt = `<div class="q-prompt"><div class="muted small">Chữ này nghĩa là gì?</div><div class="big">${esc(w.h)}</div></div>`;
      options = all.map(x => x.v); answer = w.v;
    } else if (QZ.mode === 'v2h') {
      prompt = `<div class="q-prompt"><div class="muted small">Chọn chữ Hán đúng</div><div class="mean">${esc(w.v)}</div></div>`;
      options = all.map(x => x.h); answer = w.h;
    } else {
      prompt = `<div class="q-prompt"><div class="muted small">Nghe và chọn chữ đúng</div><button class="btn primary" data-say="${esc(w.h)}" style="font-size:22px;padding:12px 26px">🔊 Nghe</button>
        <button class="btn" data-say="${esc(w.h)}" data-rate="0.6">🐢 Chậm</button></div>`;
      options = all.map(x => x.h); answer = w.h;
      setTimeout(() => speak(w.h), 250);
    }
    after = `<span class="hz" style="font-size:22px">${esc(w.h)}</span> <span style="color:var(--red)">${esc(w.p)}</span> — ${esc(w.v)} ${sayBtn(w.h)}
      <div class="small" style="margin-top:6px"><span class="hz">${esc(w.ex)}</span> <span class="muted">${esc(w.exv)}</span></div>`;
    QZ.q = { answer, options, prompt, after, hz: QZ.mode !== 'h2v' };
  }
  const q = QZ.q;
  qb.innerHTML = `${q.prompt}<div class="options">${q.options.map(o => `<button class="opt ${q.hz ? 'hz' : ''}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="qfb"></div>`;
  $$('.opt', qb).forEach(b => b.onclick = () => {
    const ok = b.dataset.o === q.answer;
    $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    QZ.total++; if (ok) QZ.right++;
    S.stats.quizTotal++; if (ok) S.stats.quizRight++; markStudied();
    $('#qfb').innerHTML = `<div class="feedback">${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'} ${q.after}</div>
      <button class="btn primary" id="qnext" style="margin-top:12px;width:100%">Câu tiếp →</button>`;
    const sc = $$('.muted.small b', $('#hz'))[0]; if (sc) sc.parentElement.innerHTML = `Phiên này: <b>${QZ.right}</b>/${QZ.total}`;
    $('#qnext').onclick = newQuestion; $('#qnext').focus();
  });
}
function confusePage(box) {
  box.innerHTML = `<p class="muted">Bấm vào chữ để nghe từ ví dụ. Cùng làm <a href="#/hanzi/quiz" onclick="QZ.mode='fill'">quiz điền chữ dễ nhầm</a>.</p>
  <div class="grid g2">${CONFUSABLES.map((g, i) => `
    <div class="card"><div class="small muted" style="margin-bottom:6px">Nhóm ${i + 1}</div>
      <div class="conf-group">${g.chars.map(([c, p, m, w]) => `
        <div class="conf-char" data-say="${esc(w)}"><div class="c">${c}</div><div class="p">${p}</div><div class="m">${esc(m)}</div><div class="w">${w}</div></div>`).join('')}</div>
      <div class="tip">💡 ${esc(g.tip)}</div></div>`).join('')}</div>`;
}
function radicalPage(box) {
  box.innerHTML = `<p class="muted">Bộ thủ gợi ý nghĩa của chữ. Khi gặp chữ lạ, hãy tách bộ thủ (nghĩa) + phần âm (cách đọc).</p>
  <div class="grid g3">${RADICALS.map(([r, n, ex]) => `
    <div class="card radical"><div class="r">${r}</div><div><b>${esc(n)}</b><div class="ex">${ex}</div>
      <div class="row" style="gap:4px;margin-top:4px">${ex.split(' ').map(c => `<a class="btn sm" href="#/hanzi/write/${encodeURIComponent(c)}">${c}</a>`).join('')}</div></div></div>`).join('')}</div>`;
}

// --- Luyện viết với Hanzi Writer (tải từ CDN) ---
let hwLoading = null;
function loadHanziWriter() {
  if (window.HanziWriter) return Promise.resolve();
  if (hwLoading) return hwLoading;
  hwLoading = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
    s.onload = res; s.onerror = () => { hwLoading = null; rej(); };
    document.head.appendChild(s);
  });
  return hwLoading;
}
function writePage(box, arg) {
  const learned = allWords().filter(w => S.cards[w.id]);
  const initial = arg || (learned.length ? pick(learned).h : pick(VOCAB).h);
  box.innerHTML = `
    <div class="card">
      <div class="row">
        <input type="text" id="wInput" value="${esc(initial)}" style="max-width:220px;font-family:var(--hz);font-size:20px" placeholder="Nhập chữ Hán">
        <button class="btn primary" id="wGo">Hiển thị</button>
        <button class="btn" id="wRand">🎲 Từ ngẫu nhiên</button>
        <span class="spacer"></span>
        <button class="btn" id="wAnim">▶ Xem thứ tự nét</button>
        <button class="btn" id="wQuiz">✍️ Tự viết</button>
        <label class="row small"><input type="checkbox" id="wOutline" checked> Hiện chữ mờ</label>
      </div>
      <div id="wInfo" style="margin:12px 0" class="center"></div>
      <div class="writer-row" id="wRow"></div>
      <p class="small muted center" id="wMsg">Ở chế độ "Tự viết", dùng chuột/ngón tay viết từng nét lên ô. Sai 3 lần sẽ có gợi ý.</p>
    </div>`;
  let writers = [];
  const show = async () => {
    const text = [...$('#wInput').value.trim()].filter(c => /\p{Script=Han}/u.test(c)).slice(0, 4).join('');
    if (!text) { toast('Hãy nhập chữ Hán'); return; }
    const w = allWords().find(x => x.h === text);
    $('#wInfo').innerHTML = w ? `<span class="hz" style="font-size:24px">${esc(w.h)}</span> <span style="color:var(--red)">${esc(w.p)}</span> — ${esc(w.v)} ${sayBtn(w.h)}` : sayBtn(text);
    const row = $('#wRow'); row.innerHTML = '<div class="muted">Đang tải dữ liệu nét chữ…</div>';
    try { await loadHanziWriter(); } catch (e) { row.innerHTML = '<div class="empty">⚠️ Không tải được thư viện viết chữ. Cần kết nối Internet.</div>'; return; }
    row.innerHTML = '';
    const size = window.innerWidth < 480 ? 160 : 220;
    writers = [...text].map((ch, i) => {
      const d = document.createElement('div'); d.className = 'writer-box'; d.id = 'hw' + i; row.appendChild(d);
      return HanziWriter.create(d.id, ch, {
        width: size, height: size, padding: 10, showOutline: $('#wOutline').checked,
        strokeColor: '#1f2328', radicalColor: '#c0392b', outlineColor: '#e6dfd3', drawingColor: '#c0392b',
        strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
        onLoadCharDataError: () => { d.innerHTML = '<div class="empty small">Không có dữ liệu cho chữ này</div>'; },
      });
    });
  };
  $('#wGo').onclick = show;
  $('#wInput').onkeydown = e => { if (e.key === 'Enter') show(); };
  $('#wRand').onclick = () => { $('#wInput').value = pick(learned.length ? learned : VOCAB).h; show(); };
  $('#wAnim').onclick = async () => { for (const w of writers) { w.cancelQuiz?.(); await w.animateCharacter(); } };
  $('#wQuiz').onclick = () => {
    let i = 0;
    const next = () => {
      if (i >= writers.length) { $('#wMsg').textContent = '🎉 Viết xong! Bấm "Tự viết" để làm lại.'; markStudied(); return; }
      $('#wMsg').textContent = `Viết chữ thứ ${i + 1}/${writers.length}…`;
      writers[i].quiz({ showHintAfterMisses: 3, onComplete: () => { i++; next(); } });
    };
    next();
  };
  $('#wOutline').onchange = e => writers.forEach(w => e.target.checked ? w.showOutline() : w.hideOutline());
  show();
}

/* =========================================================
   TRANG: GIAO TIẾP
   ========================================================= */
let TK = { topic: PHRASE_TOPICS[0].id, hide: '', dlg: DIALOGUES[0].id, role: 'B', step: 0, shown: {} };
routes.talk = (app, [tab = 'phrases']) => {
  const tabs = [['phrases', '🗣️ Mẫu câu theo chủ đề'], ['role', '🎭 Hội thoại nhập vai'], ['listen', '👂 Luyện nghe']];
  app.innerHTML = `
    <h1>💬 Giao tiếp</h1>
    <p class="sub">Nghe → nhại lại (shadowing) → che đi và tự nói. Mỗi ngày 10 phút là đủ để phản xạ tốt hơn.</p>
    <div class="tabs">${tabs.map(([k, n]) => `<a class="tab ${k === tab ? 'active' : ''}" href="#/talk/${k}">${n}</a>`).join('')}</div>
    <div id="tk"></div>`;
  const box = $('#tk');
  if (tab === 'phrases') phrasesPage(box);
  else if (tab === 'role') rolePage(box);
  else listenPage(box);
};
function phrasesPage(box) {
  const t = PHRASE_TOPICS.find(x => x.id === TK.topic);
  const h = TK.hide;
  box.innerHTML = `
    <div class="row scroll-x" style="margin-bottom:12px">${PHRASE_TOPICS.map(x => `<button class="chip ${x.id === TK.topic ? 'active' : ''}" data-t="${x.id}">${x.icon} ${esc(x.name)}</button>`).join('')}</div>
    <div class="card">
      <div class="row" style="margin-bottom:6px"><h2 style="margin:0">${t.icon} ${esc(t.name)}</h2><span class="spacer"></span>
        <span class="small muted">Tự kiểm tra – che:</span>
        ${[['', 'Không'], ['zh', 'Chữ Hán'], ['vi', 'Tiếng Việt']].map(([k, n]) => `<button class="chip ${h === k ? 'active' : ''}" data-h="${k}">${n}</button>`).join('')}
        <button class="btn sm" id="playAll">▶ Nghe tất cả</button></div>
      ${t.items.map(([zh, py, vi]) => `
        <div class="phrase">${sayBtn(zh)}<div style="flex:1">
          <div class="zh ${h === 'zh' ? 'hidden-text' : ''}">${esc(zh)}</div>
          <div class="py ${h === 'zh' ? 'hidden-text' : ''}">${esc(py)}</div>
          <div class="vi ${h === 'vi' ? 'hidden-text' : ''}">${esc(vi)}</div></div>
          <button class="icon-btn" data-say="${esc(zh)}" data-rate="0.6" title="Nghe chậm">🐢</button></div>`).join('')}
    </div>
    <p class="small muted">Mẹo: chọn "che Chữ Hán", đọc nghĩa tiếng Việt rồi tự nói tiếng Trung, sau đó bấm vào ô xám để kiểm tra.</p>`;
  $$('[data-t]', box).forEach(b => b.onclick = () => { TK.topic = b.dataset.t; phrasesPage(box); });
  $$('[data-h]', box).forEach(b => b.onclick = () => { TK.hide = b.dataset.h; phrasesPage(box); });
  $$('.hidden-text', box).forEach(el => el.onclick = () => el.classList.remove('hidden-text'));
  $('#playAll').onclick = () => {
    let i = 0; const items = t.items;
    const next = () => { if (i >= items.length || current !== 'talk') return; const u = speak(items[i][0]); i++; if (u) u.onend = () => setTimeout(next, 900); };
    next(); markStudied();
  };
}
function rolePage(box) {
  const d = DIALOGUES.find(x => x.id === TK.dlg);
  const other = TK.role === 'A' ? 'B' : 'A';
  const lines = d.lines.slice(0, TK.step);
  box.innerHTML = `
    <div class="row scroll-x" style="margin-bottom:12px">${DIALOGUES.map(x => `<button class="chip ${x.id === TK.dlg ? 'active' : ''}" data-d="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    <div class="card" style="max-width:720px">
      <div class="row"><b>Bạn đóng vai:</b>
        ${['A', 'B'].map(r => `<button class="chip ${TK.role === r ? 'active' : ''}" data-r="${r}">${esc(d.roles[r])}</button>`).join('')}
        <span class="spacer"></span><button class="btn sm" id="rRestart">↺ Làm lại</button></div>
      <p class="small muted">Lời của "${esc(d.roles[other])}" sẽ được đọc to. Đến lượt bạn: nhìn gợi ý tiếng Việt, nói to bằng tiếng Trung, rồi bấm "Xem đáp án".</p>
      <div id="chat">${lines.map((l, i) => bubble(d, l, i)).join('')}</div>
      ${TK.step < d.lines.length ? nextPrompt(d) : `<div class="feedback center">🎉 Hoàn thành hội thoại! Hãy đổi vai và luyện lại.</div>`}
    </div>`;
  $$('[data-d]', box).forEach(b => b.onclick = () => { TK.dlg = b.dataset.d; TK.step = 0; TK.shown = {}; rolePage(box); });
  $$('[data-r]', box).forEach(b => b.onclick = () => { TK.role = b.dataset.r; TK.step = 0; TK.shown = {}; rolePage(box); });
  $('#rRestart').onclick = () => { TK.step = 0; TK.shown = {}; rolePage(box); };
  const nb = $('#rNext'); if (nb) nb.onclick = () => {
    const l = d.lines[TK.step]; TK.shown[TK.step] = true; TK.step++;
    if (l[0] !== TK.role) speak(l[1]);
    markStudied(); rolePage(box);
  };
  const sb = $('#rShow'); if (sb) sb.onclick = () => { const l = d.lines[TK.step]; TK.shown[TK.step] = true; TK.step++; speak(l[1]); rolePage(box); };
}
function bubble(d, [who, zh, py, vi]) {
  const me = who === TK.role;
  return `<div class="bubble ${me ? 'me' : 'them'}"><div class="who">${esc(d.roles[who])}${me ? ' (bạn)' : ''}</div>
    <div class="row" style="gap:6px"><span class="zh">${esc(zh)}</span>${sayBtn(zh)}</div>
    <div class="small" style="color:var(--red)">${esc(py)}</div><div class="small muted">${esc(vi)}</div></div>`;
}
function nextPrompt(d) {
  const l = d.lines[TK.step];
  if (l[0] === TK.role) {
    return `<div class="bubble me" style="border:2px dashed var(--red)"><div class="who">Đến lượt bạn — hãy nói:</div><b>${esc(l[3])}</b></div>
      <button class="btn primary" id="rShow" style="width:100%">Xem đáp án & nghe</button>`;
  }
  return `<button class="btn primary" id="rNext" style="width:100%">${TK.step === 0 ? '▶ Bắt đầu' : `▶ ${esc(d.roles[l[0]])} nói tiếp`}</button>`;
}
function listenPage(box) {
  const pool = PHRASE_TOPICS.flatMap(t => t.items).concat(DIALOGUES.flatMap(d => d.lines.map(l => l.slice(1))));
  const ans = pick(pool);
  const opts = shuffle([ans, ...shuffle(pool.filter(x => x !== ans)).slice(0, 3)]);
  box.innerHTML = `<div class="card" style="max-width:640px">
    <div class="q-prompt"><div class="muted small">Nghe câu và chọn nghĩa đúng</div>
      <button class="btn primary" data-say="${esc(ans[0])}" style="font-size:22px;padding:12px 26px">🔊 Nghe</button>
      <button class="btn" data-say="${esc(ans[0])}" data-rate="0.6">🐢 Chậm</button></div>
    <div class="options">${opts.map((o, i) => `<button class="opt" data-i="${i}" style="font-size:15px">${esc(o[2])}</button>`).join('')}</div>
    <div id="lfb"></div></div>`;
  setTimeout(() => speak(ans[0]), 250);
  $$('.opt', box).forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i] === ans;
    $$('.opt', box).forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === ans) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    markStudied();
    $('#lfb').innerHTML = `<div class="feedback">${ok ? '✅ Đúng!' : '❌ Chưa đúng.'}<div class="row" style="margin-top:6px"><span class="hz" style="font-size:20px">${esc(ans[0])}</span>${sayBtn(ans[0])}</div>
      <div class="small" style="color:var(--red)">${esc(ans[1])}</div><div class="small muted">Nói lại câu này 3 lần theo đúng ngữ điệu.</div></div>
      <button class="btn primary" id="lnext" style="margin-top:12px;width:100%">Câu tiếp →</button>`;
    $('#lnext').onclick = () => listenPage(box);
  });
}

/* =========================================================
   TRANG: NGỮ PHÁP
   ========================================================= */
let ORD = null;
routes.grammar = (app, [tab = 'list']) => {
  const tabs = [['list', '📐 Cấu trúc trọng điểm'], ['order', '🧱 Sắp xếp câu (dạng đề HSK5)']];
  app.innerHTML = `
    <h1>📐 Ngữ pháp HSK4 → HSK5</h1>
    <p class="sub">Liên từ và cấu trúc câu phức là chìa khóa cho phần Đọc và Viết của HSK5.</p>
    <div class="tabs">${tabs.map(([k, n]) => `<a class="tab ${k === tab ? 'active' : ''}" href="#/grammar/${k}">${n}</a>`).join('')}</div>
    <div id="gm"></div>`;
  const box = $('#gm');
  if (tab === 'list') {
    const done = GRAMMAR.filter((_, i) => S.grammarDone[i]).length;
    box.innerHTML = `<div class="row" style="margin-bottom:12px"><span class="muted">Đã nắm: <b>${done}</b>/${GRAMMAR.length}</span>
      <div class="progress" style="flex:1;max-width:300px"><div style="width:${pct(done, GRAMMAR.length)}%"></div></div></div>
      <div class="grid g2">${GRAMMAR.map((g, i) => `
      <div class="card gram">
        <div class="row"><span class="pat">${esc(g.pat)}</span><span class="spacer"></span>
          <label class="row small"><input type="checkbox" data-gd="${i}" ${S.grammarDone[i] ? 'checked' : ''}> Đã nắm</label></div>
        <div style="font-weight:600;margin:2px 0 8px">${esc(g.vi)}</div>
        <div class="row" style="gap:6px"><span class="ex">${esc(g.ex)}</span>${sayBtn(g.ex)}</div>
        <div class="small muted">${esc(g.exv)}</div>
        <div class="tip">📌 ${esc(g.note)}</div></div>`).join('')}</div>`;
    box.addEventListener('change', e => { if (e.target.dataset.gd) { S.grammarDone[e.target.dataset.gd] = e.target.checked; markStudied(); routes.grammar(app, ['list']); } });
  } else orderPage(box);
};
function orderPage(box) {
  if (!ORD || ORD.done) {
    const [s, vi] = pick(ORD ? ORD_SENTENCES_FILTER(ORD.idx) : ORDER_SENTENCES);
    const chunks = s.split(' ');
    let sh = shuffle(chunks.map((c, i) => ({ c, i })));
    if (sh.every((x, k) => x.i === k) && chunks.length > 1) sh = sh.reverse();
    ORD = { idx: ORDER_SENTENCES.findIndex(x => x[0] === s), answer: chunks.join(''), vi, pool: sh, picked: [], done: false, checked: null, right: ORD?.right || 0, total: ORD?.total || 0 };
  }
  box.innerHTML = `<div class="card" style="max-width:720px">
    <div class="muted small">Bấm các cụm từ theo đúng thứ tự để tạo thành câu hoàn chỉnh. (Đúng: ${ORD.right}/${ORD.total})</div>
    <div class="chunks answer" id="oAns" style="margin:12px 0">${ORD.picked.map((x, k) => `<button class="chunk" data-k="${k}">${esc(x.c)}</button>`).join('') || '<span class="muted small" style="align-self:center">Câu của bạn sẽ hiện ở đây…</span>'}</div>
    <div class="chunks" id="oPool">${ORD.pool.map((x, k) => `<button class="chunk" data-k="${k}">${esc(x.c)}</button>`).join('')}</div>
    ${ORD.checked === null ? '' : `<div class="feedback">${ORD.checked ? '✅ Chính xác!' : '❌ Chưa đúng.'} Đáp án: <span class="hz" style="font-size:19px">${esc(ORD.answer)}。</span> ${sayBtn(ORD.answer)}<div class="small muted">${esc(ORD.vi)}</div>
      ${ORD.checked ? '' : '<div class="small muted">Lưu ý: một số câu có thể có nhiều cách sắp xếp hợp lý — hãy so với đáp án gợi ý.</div>'}</div>`}
    <div class="row" style="margin-top:12px">
      ${ORD.checked === null ? `<button class="btn primary" id="oCheck" ${ORD.pool.length ? 'disabled' : ''}>Kiểm tra</button><button class="btn" id="oClear">Xóa</button>` : ''}
      <span class="spacer"></span><button class="btn ${ORD.checked === null ? '' : 'primary'}" id="oNext">Câu khác →</button></div>
  </div>
  <p class="small muted">Trong đề HSK5 phần 书写 có 8 câu dạng này. Gợi ý: tìm chủ ngữ → động từ chính → tân ngữ, rồi đặt trạng ngữ (thời gian, 把/被, phó từ) trước động từ.</p>`;
  $$('#oPool .chunk', box).forEach(b => b.onclick = () => { if (ORD.checked !== null) return; ORD.picked.push(ORD.pool.splice(+b.dataset.k, 1)[0]); orderPage(box); });
  $$('#oAns .chunk', box).forEach(b => b.onclick = () => { if (ORD.checked !== null) return; ORD.pool.push(ORD.picked.splice(+b.dataset.k, 1)[0]); orderPage(box); });
  const ck = $('#oCheck', box); if (ck) ck.onclick = () => {
    ORD.checked = ORD.picked.map(x => x.c).join('') === ORD.answer; ORD.total++; if (ORD.checked) ORD.right++;
    ORD.done = false; markStudied(); orderPage(box); if (ORD.checked) speak(ORD.answer);
  };
  const cl = $('#oClear', box); if (cl) cl.onclick = () => { ORD.pool.push(...ORD.picked); ORD.picked = []; orderPage(box); };
  $('#oNext', box).onclick = () => { ORD.done = true; orderPage(box); };
}
function ORD_SENTENCES_FILTER(lastIdx) { return ORDER_SENTENCES.filter((_, i) => i !== lastIdx); }

/* =========================================================
   TRANG: TỪ VỰNG
   ========================================================= */
let WF = { q: '', lv: 'all', st: 'all', lesson: '' };
routes.words = (app, [tab = 'list']) => {
  const tabs = [['list', '📚 Danh sách từ'], ['add', '➕ Thêm từ Boya']];
  app.innerHTML = `
    <h1>📚 Từ vựng</h1>
    <p class="sub">${VOCAB.filter(w => w.level === '4').length} từ HSK4 + ${VOCAB.filter(w => w.level === '5').length} từ HSK5 trọng điểm, cộng với từ bạn tự thêm từ giáo trình Boya.</p>
    <div class="tabs">${tabs.map(([k, n]) => `<a class="tab ${k === tab ? 'active' : ''}" href="#/words/${k}">${n}</a>`).join('')}</div>
    <div id="wd"></div>`;
  const box = $('#wd');
  if (tab === 'list') wordList(box); else addWords(box);
};
function wordList(box) {
  const lessons = [...new Set(S.custom.map(c => c.lesson).filter(Boolean))];
  box.innerHTML = `
    <div class="card">
      <div class="row" style="margin-bottom:10px">
        <input type="search" id="wq" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa…" value="${esc(WF.q)}" style="flex:2;min-width:180px">
        <select id="wlv" style="flex:1;min-width:120px">${[['all', 'Tất cả cấp'], ['4', 'HSK4'], ['5', 'HSK5'], ['c', 'Của tôi']].map(([v, n]) => `<option value="${v}" ${WF.lv === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <select id="wst" style="flex:1;min-width:120px">${[['all', 'Mọi trạng thái'], ['new', 'Chưa học'], ['learn', 'Đang học'], ['master', 'Thành thạo']].map(([v, n]) => `<option value="${v}" ${WF.st === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
        ${lessons.length ? `<select id="wls" style="flex:1;min-width:140px"><option value="">Mọi bài Boya</option>${lessons.map(l => `<option ${WF.lesson === l ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>` : ''}
      </div>
      <div id="wtable"></div>
    </div>`;
  const draw = () => {
    const q = WF.q.toLowerCase();
    const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const list = allWords().filter(w =>
      (WF.lv === 'all' || w.level === WF.lv) &&
      (WF.st === 'all' || status(w.id)[0] === WF.st) &&
      (!WF.lesson || w.lesson === WF.lesson) &&
      (!q || w.h.includes(WF.q) || strip(w.p).replace(/\s/g, '').includes(strip(q).replace(/\s/g, '')) || strip(w.v).includes(strip(q))));
    $('#wtable').innerHTML = list.length ? `<div class="small muted" style="margin-bottom:6px">${list.length} từ</div>
      <table class="wtable"><tr><th>Chữ</th><th>Pinyin</th><th>Nghĩa</th><th class="hide-sm">Cấp</th><th class="hide-sm">Trạng thái</th><th></th></tr>
      ${list.map(w => { const [k, n] = status(w.id); const c = S.cards[w.id]; return `<tr>
        <td class="h">${esc(w.h)}</td><td class="p">${esc(w.p)}</td>
        <td>${esc(w.v)}${w.lesson ? `<div class="small muted">${esc(w.lesson)}</div>` : ''}</td>
        <td class="hide-sm"><span class="badge l${w.level}">${levelName(w.level)}</span></td>
        <td class="hide-sm"><span class="badge ${k}" title="${c ? 'Ôn lại: ' + fmtDate(new Date(c.d)) : ''}">${n}</span></td>
        <td style="white-space:nowrap">${sayBtn(w.h)} <a class="icon-btn" href="#/hanzi/write/${encodeURIComponent(w.h)}" title="Luyện viết">✍️</a>
          ${w.level === 'c' ? `<button class="icon-btn" data-del="${esc(w.h)}" title="Xóa">🗑️</button>` : ''}</td></tr>`; }).join('')}</table>`
      : '<div class="empty"><div class="e">🔍</div>Không tìm thấy từ nào.</div>';
    $$('[data-del]', box).forEach(b => b.onclick = () => confirmClick(b, '✓?', () => {
      S.custom = S.custom.filter(c => c.h !== b.dataset.del); delete S.cards['c:' + b.dataset.del]; save(); draw();
    }));
  };
  $('#wq').oninput = e => { WF.q = e.target.value.trim(); draw(); };
  $('#wlv').onchange = e => { WF.lv = e.target.value; draw(); };
  $('#wst').onchange = e => { WF.st = e.target.value; draw(); };
  const ls = $('#wls'); if (ls) ls.onchange = e => { WF.lesson = e.target.value; draw(); };
  draw();
}
function addWords(box) {
  box.innerHTML = `
  <div class="grid g2">
    <div class="card">
      <h2>➕ Thêm một từ</h2>
      <div class="stack">
        <label class="field">Chữ Hán *<input type="text" id="aH" placeholder="例如：坚持" style="font-family:var(--hz)"></label>
        <label class="field">Pinyin *<input type="text" id="aP" placeholder="jiānchí"></label>
        <label class="field">Nghĩa tiếng Việt *<input type="text" id="aV" placeholder="kiên trì"></label>
        <label class="field">Câu ví dụ (không bắt buộc)<input type="text" id="aEx" style="font-family:var(--hz)"></label>
        <label class="field">Dịch câu ví dụ<input type="text" id="aExv"></label>
        <label class="field">Bài Boya<input type="text" id="aL" list="lessonList" placeholder="冲刺篇 I – 第1课" value="${esc(S._lastLesson || '')}"></label>
        <datalist id="lessonList">${[...new Set(S.custom.map(c => c.lesson).filter(Boolean))].map(l => `<option value="${esc(l)}">`).join('')}</datalist>
        <button class="btn primary" id="aAdd">Thêm vào "Từ của tôi"</button>
      </div>
    </div>
    <div class="card">
      <h2>📋 Nhập nhiều từ cùng lúc</h2>
      <p class="small muted">Mỗi dòng một từ, các phần cách nhau bằng dấu <b>|</b> hoặc phím Tab:<br>
      <code>chữ Hán | pinyin | nghĩa | câu ví dụ | dịch</code> (2 phần cuối không bắt buộc)</p>
      <textarea id="bulk" placeholder="坚持|jiānchí|kiên trì&#10;克服|kèfú|khắc phục"></textarea>
      <label class="field" style="margin-top:10px">Gắn tất cả vào bài Boya<input type="text" id="bL" list="lessonList" placeholder="冲刺篇 I – 第2课"></label>
      <button class="btn primary" id="bAdd" style="margin-top:10px">Nhập danh sách</button>
      <p class="small muted">Có thể copy từ Excel/Google Sheets (các cột tự cách nhau bằng Tab).</p>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <div class="row"><h2 style="margin:0">Từ của tôi (${S.custom.length})</h2><span class="spacer"></span>
      <a class="btn sm" href="#/flash/c">Học bằng thẻ →</a><a class="btn sm" href="#/words/list" onclick="WF.lv='c'">Xem dạng bảng</a></div>
    <div style="margin-top:10px">${S.custom.length ? S.custom.slice(-15).reverse().map(c => `<span class="chip" style="margin:3px"><span class="hz">${esc(c.h)}</span> <span class="muted small">${esc(c.v)}</span></span>`).join('') : '<p class="muted">Chưa có từ nào. Hãy thêm từ mới của bài Boya bạn đang học!</p>'}</div>
  </div>`;
  const addOne = (h, p, v, ex, exv, lesson) => {
    h = (h || '').trim(); p = (p || '').trim(); v = (v || '').trim();
    if (!h || !p || !v) return false;
    const old = S.custom.find(c => c.h === h);
    const item = { h, p, v, ex: (ex || '').trim(), exv: (exv || '').trim(), lesson: (lesson || '').trim() };
    if (old) Object.assign(old, item); else S.custom.push(item);
    return true;
  };
  $('#aAdd').onclick = () => {
    const ok = addOne($('#aH').value, $('#aP').value, $('#aV').value, $('#aEx').value, $('#aExv').value, $('#aL').value);
    if (!ok) { toast('Cần nhập chữ Hán, pinyin và nghĩa'); return; }
    S._lastLesson = $('#aL').value.trim(); save(); toast('Đã thêm ✓'); addWords(box); $('#aH').focus();
  };
  $('#bAdd').onclick = () => {
    const lesson = $('#bL').value;
    let n = 0, bad = 0;
    $('#bulk').value.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
      const parts = l.split(/\s*[|\t]\s*/);
      if (addOne(parts[0], parts[1], parts[2], parts[3], parts[4], lesson)) n++; else bad++;
    });
    save(); toast(`Đã nhập ${n} từ${bad ? `, bỏ qua ${bad} dòng lỗi` : ''}`); addWords(box);
  };
}

// ---------- khởi động ----------
render();
