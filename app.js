"use strict";
/* 線上單字冊 v1
   單字資料來源：大考中心《高中英文參考詞彙表》108 版 Level 1–2（共 2093 字），
   取自開源 repo ucicrh/high-school-6k-vocab（含中譯與例句）。 */
const STAGE2_BOOK_WORDS = STAGE2_BOOK_GROUPS.flatMap((g) => g.words);
const STAGE2_MAG_WORDS = STAGE2_MAG_GROUPS.flatMap((g) => g.words);
const STAGE2_MIX_WORDS = (() => {
  const seen = new Set(), out = [];
  for (const w of [...STAGE2_BOOK_WORDS, ...STAGE2_MAG_WORDS]) {
    const k = w[0].toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push(w); }
  }
  return out;
})();
const RANGES = {
  "2000": { name: "2000單", sub: "大考中心 Level 1–2", words: WORDS_2000 },
  "stage3book": { name: "三段・課本單字", sub: "龍騰課本 L7–L9", words: STAGE3_BOOK_GROUPS.flatMap((g) => g.words), groups: STAGE3_BOOK_GROUPS },
  "stage2book": { name: "二段・課本單字", sub: "龍騰課本 L4–L6", words: STAGE2_BOOK_WORDS, groups: STAGE2_BOOK_GROUPS },
  "stage2mag": { name: "二段・雜誌單字", sub: "雜誌文章 9/15–9/30", words: STAGE2_MAG_WORDS, groups: STAGE2_MAG_GROUPS },
  "stage2mix": { name: "二段・混合模式", sub: "課本＋雜誌", words: STAGE2_MIX_WORDS, groups: [
    { label: "課本單字", words: STAGE2_BOOK_WORDS },
    { label: "雜誌單字", words: STAGE2_MAG_WORDS }
  ] },
  "4500": { name: "4500單", sub: "學測 Level 1–4", words: [] },
  "7000": { name: "7000單", sub: "分科 Level 1–6", words: [] }
};
const MODES = { enzh: "英文選中文", zhen: "中文選英文", fill: "填入英文" };
const STORE_KEY = "onlineWordbook.v1";
const BLOCK_SIZE = 500;
const RING_LEN = 326.73;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const fmtDate = (ts) => {
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

const state = {
  range: "2000", block: "all", mode: "enzh", count: 20,
  autoNext: false, hint: true, sound: true, history: []
};
let quiz = null;
let autoTimer = null, toastTimer = null, splashTimer = null, modalResolve = null;

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    for (const k of ["range", "block", "mode", "autoNext", "hint", "sound"]) {
      if (d[k] !== undefined) state[k] = d[k];
    }
    if (Number.isInteger(d.count) && d.count > 0) state.count = d.count;
    if (Array.isArray(d.history)) state.history = d.history;
    if (!RANGES[state.range] || !RANGES[state.range].words.length) state.range = "2000";
    if (!MODES[state.mode]) state.mode = "enzh";
    if (state.count > RANGES[state.range].words.length) state.count = RANGES[state.range].words.length;
  } catch (e) { /* 儲存損壞時改用預設值 */ }
}
function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 私密瀏覽等情況略過 */ }
}

/* ---------- 音效 ---------- */
let actx = null;
function tone(freq, off, dur, type = "sine", gain = 0.1) {
  if (!state.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const t = actx.currentTime + off;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.03);
  } catch (e) { /* 無音訊環境略過 */ }
}
const sfx = {
  click: () => tone(520, 0, 0.06, "triangle", 0.045),
  correct: () => { tone(660, 0, 0.1); tone(880, 0.09, 0.15); },
  wrong: () => { tone(196, 0, 0.2, "sawtooth", 0.06); tone(147, 0.08, 0.22, "sawtooth", 0.05); },
  finish: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.17, "triangle", 0.08))
};

/* ---------- 畫面切換 ---------- */
function show(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === "screen-" + name));
  document.body.dataset.screen = name;
  window.scrollTo({ top: 0 });
}
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2300);
}
function confirmModal(title, text, okLabel = "確定") {
  return new Promise((resolve) => {
    modalResolve = resolve;
    $("modalTitle").textContent = title;
    $("modalText").textContent = text;
    $("modalOk").textContent = okLabel;
    $("modal").hidden = false;
    $("modalOk").focus();
  });
}
function closeModal(val) {
  $("modal").hidden = true;
  if (modalResolve) { modalResolve(val); modalResolve = null; }
}

/* ---------- 主頁 ---------- */
function renderHome() {
  const h = state.history;
  const answered = h.reduce((s, r) => s + r.total, 0);
  const correct = h.reduce((s, r) => s + r.correct, 0);
  $("statQuizzes").textContent = h.length;
  $("statAnswered").textContent = answered;
  $("statAcc").textContent = answered ? Math.round((correct / answered) * 100) + "%" : "—";
  $("count2000").textContent = `${RANGES["2000"].words.length} 字 ・ 已開放`;
  $("countStage2").textContent = `${RANGES.stage2mix.words.length} 字 ・ 已開放`;
  $("countStage3").textContent = `${RANGES.stage3book.words.length} 字 ・ 已開放L7–L9課`;
  const list = $("historyList");
  list.innerHTML = h.slice(0, 6).map((r) => {
    const pct = Math.round((r.correct / r.total) * 100);
    const cls = pct >= 80 ? "pct-good" : pct >= 60 ? "pct-mid" : "pct-bad";
    return `<li><div class="history-main"><b>${esc(MODES[r.mode] || r.mode)} ・ ${r.total} 題</b><span>${esc(RANGES[r.range] ? RANGES[r.range].name : r.range)} ・ ${fmtDate(r.ts)}</span></div><span class="history-pct ${cls}">${pct}%</span></li>`;
  }).join("");
  $("historyEmpty").hidden = h.length > 0;
  list.hidden = h.length === 0;
}

/* ---------- 二段範圍：來源選擇 ---------- */
function renderSource() {
  $("srcBookCount").textContent = `${RANGES.stage2book.words.length} 字 ・ L4–L6`;
  $("srcMagCount").textContent = `${RANGES.stage2mag.words.length} 字 ・ ${RANGES.stage2mag.groups.length} 篇文章`;
  $("srcMixCount").textContent = `${RANGES.stage2mix.words.length} 字 ・ 已去重`;
}
function enterSource() {
  renderSource();
  show("source");
}

/* ---------- 設定頁 ---------- */
function blocks() {
  const r = RANGES[state.range];
  const n = r.words.length;
  const out = [{ id: "all", label: `全部 ${n} 字` }];
  if (r.groups) {
    r.groups.forEach((g, i) => out.push({ id: String(i), label: `${g.label}（${g.words.length}）` }));
    return out;
  }
  for (let i = 0; i * BLOCK_SIZE < n; i++) {
    const s = i * BLOCK_SIZE + 1, e = Math.min((i + 1) * BLOCK_SIZE, n);
    out.push({ id: String(i), label: `第 ${s}–${e} 字` });
  }
  return out;
}
function blockPool() {
  const r = RANGES[state.range];
  if (state.block === "all") return r.words;
  const i = Number(state.block);
  if (r.groups) return (r.groups[i] && r.groups[i].words) || r.words;
  return r.words.slice(i * BLOCK_SIZE, (i + 1) * BLOCK_SIZE);
}
const isFillable = (w) => /^[A-Za-z][A-Za-z'’-]*$/.test(w[0]);
function activePool() {
  const p = blockPool();
  return state.mode === "fill" ? p.filter(isFillable) : p;
}
function blockLabel() {
  const b = blocks().find((x) => x.id === state.block);
  return b ? b.label : blocks()[0].label;
}
function countValid() {
  const n = parseInt($("countInput").value, 10);
  return Number.isInteger(n) && n >= 1 && n <= activePool().length;
}
function renderSetup() {
  const r = RANGES[state.range];
  $("setupTitle").textContent = r.name;
  $("setupSub").textContent = `${r.sub} ・ 共 ${r.words.length} 字`;
  if (state.block !== "all" && !blocks().some((b) => b.id === state.block)) state.block = "all";
  if (state.block !== "all" && !activePool().length) state.block = "all";
  const pool = activePool();
  $("rangeChips").innerHTML = blocks().map((b) =>
    `<button class="chip${b.id === state.block ? " on" : ""}" type="button" data-block="${b.id}">${esc(b.label)}</button>`).join("");
  document.querySelectorAll("#modeCards .mode-card").forEach((c) => c.classList.toggle("on", c.dataset.mode === state.mode));
  $("countInput").max = pool.length;
  $("autoNextToggle").checked = state.autoNext;
  $("hintToggle").checked = state.hint;
  refreshSetup();
}
function refreshSetup() {
  const pool = activePool();
  const skipped = state.mode === "fill" ? blockPool().length - pool.length : 0;
  const ok = countValid();
  const hint = $("countHint");
  const fillNote = skipped > 0 ? `填入題僅出單一單字，${skipped} 個片語不列入。` : "";
  hint.textContent = (ok
    ? `可出題數 1–${pool.length} 題，隨機抽取、不重複。`
    : `題數需介於 1–${pool.length} 之間（目前範圍共 ${pool.length} 字）。`) + fillNote;
  hint.classList.toggle("bad", !ok);
  const n = parseInt($("countInput").value, 10);
  $("setupSummary").textContent = ok
    ? `將從「${blockLabel()}」隨機抽 ${n} 題 ・ 模式：${MODES[state.mode]}${state.mode === "fill" && state.hint ? " ・ 附首字母提示" : ""}`
    : "請先調整題數，才能開始測驗。";
  $("startBtn").disabled = !ok;
}
function setCount(n) {
  const max = activePool().length;
  $("countInput").value = Math.min(Math.max(1, n), max);
  state.count = parseInt($("countInput").value, 10);
  saveStore();
  refreshSetup();
}

/* ---------- 測驗 ---------- */
function cleanChineseMeaning(value) {
  return String(value || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\b(?:art|aux|conj|det|interj|n|phr|prep|pron|v|vi|vt|adj|adv)\.(?=\s|$)/gi, "")
    .split(/[;；]/)
    .map((part) => part.replace(/[A-Za-z][A-Za-z'-]*/g, "").replace(/\s+/g, " ").trim())
    .filter((part) => /[\u3400-\u9fff]/.test(part))
    .join(";")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/\s*([，、：；])\s*/g, "$1")
    .trim();
}
function formatChineseOption(word) {
  const meaning = cleanChineseMeaning(word[2]);
  if (/\bphr\.?\b/i.test(word[1] || "")) return meaning;
  const partsOfSpeech = String(word[1] || "")
    .replace(/\[[^\]]*\]/g, "")
    .split(/[\/;,，；]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" / ");
  return [partsOfSpeech, meaning].filter(Boolean).join(" ");
}
function makeQuestion(w, mode) {
  const all = RANGES[state.range].words.length ? RANGES[state.range].words : WORDS_2000;
  const seen = new Set([w[0], w[2]]);
  const distractors = [];
  for (const x of shuffle(all)) {
    if (seen.has(x[0]) || seen.has(x[2])) continue;
    seen.add(x[0]); seen.add(x[2]);
    distractors.push(x);
    if (distractors.length === 3) break;
  }
  const picked = shuffle([w, ...distractors]);
  const options = mode === "enzh" ? picked.map(formatChineseOption) : mode === "zhen" ? picked.map((x) => x[0]) : null;
  return { w, options, answer: mode === "enzh" ? formatChineseOption(w) : w[0], given: null };
}
function buildQuiz(pool, mode, count, opts = {}) {
  const words = opts.words || shuffle(pool).slice(0, count);
  quiz = {
    questions: words.map((w) => makeQuestion(w, mode)),
    i: 0, correct: 0, streak: 0, maxStreak: 0, wrong: [],
    mode, range: state.range, start: Date.now(), answered: false,
    snapshot: opts.snapshot || { range: state.range, block: state.block, mode, count }
  };
  renderQuestion();
  show("quiz");
}
function renderQuestion() {
  const q = quiz.questions[quiz.i];
  const N = quiz.questions.length;
  quiz.answered = false;
  clearTimeout(autoTimer);
  $("quizProgress").textContent = `第 ${quiz.i + 1} / ${N} 題`;
  $("quizScore").textContent = `答對 ${quiz.correct}`;
  $("progressFill").style.width = (quiz.i / N) * 100 + "%";
  $("quizPos").textContent = q.w[1];
  $("quizPos").hidden = !q.w[1];
  const head = $("quizHeadword");
  head.classList.toggle("zh", quiz.mode !== "enzh");
  head.textContent = quiz.mode === "enzh" ? q.w[0] : q.w[2];
  $("quizHint").textContent = quiz.mode === "fill" && state.hint
    ? `提示：${q.w[0][0].toUpperCase()} 開頭 ・ ${q.w[0].length} 個字母` : "";
  const opts = $("quizOptions"), fill = $("quizFill");
  if (quiz.mode === "fill") {
    opts.hidden = true; fill.hidden = false;
    const inp = $("fillInput");
    inp.value = ""; inp.disabled = false; inp.classList.remove("bad");
    $("fillSubmit").disabled = false;
    setTimeout(() => inp.focus({ preventScroll: true }), 60);
  } else {
    opts.hidden = false; fill.hidden = true;
    opts.innerHTML = q.options.map((t, i) =>
      `<button class="opt" type="button" data-i="${i}"><span class="opt-key">${i + 1}</span><span class="opt-text">${esc(t)}</span></button>`).join("");
  }
  $("quizFeedback").hidden = true;
  $("nextBtn").hidden = true;
  $("skipBtn").hidden = false;
  const card = $("quizCard");
  card.classList.remove("pop");
  void card.offsetWidth;
  card.classList.add("pop");
}
function answerQuestion(given, optIdx) {
  if (!quiz || quiz.answered) return;
  quiz.answered = true;
  clearTimeout(autoTimer);
  const q = quiz.questions[quiz.i];
  const ok = quiz.mode === "fill" ? norm(given) === norm(q.answer) : given === q.answer;
  q.given = given;
  if (quiz.mode === "fill") {
    $("fillInput").disabled = true;
    $("fillSubmit").disabled = true;
    if (!ok) $("fillInput").classList.add("bad");
  } else {
    document.querySelectorAll("#quizOptions .opt").forEach((b) => {
      const i = Number(b.dataset.i);
      b.disabled = true;
      if (q.options[i] === q.answer) b.classList.add("correct");
      else if (i === optIdx) b.classList.add("wrong");
      else b.classList.add("dim");
    });
  }
  if (ok) {
    quiz.correct++; quiz.streak++;
    quiz.maxStreak = Math.max(quiz.maxStreak, quiz.streak);
    sfx.correct();
  } else {
    quiz.streak = 0;
    quiz.wrong.push({ word: q.w[0], pos: q.w[1], zh: q.w[2], given: given || "（跳過）" });
    sfx.wrong();
  }
  const N = quiz.questions.length;
  $("quizScore").textContent = `答對 ${quiz.correct}`;
  $("progressFill").style.width = ((quiz.i + 1) / N) * 100 + "%";
  const fb = $("quizFeedback");
  fb.hidden = false;
  fb.className = "quiz-feedback " + (ok ? "ok" : "no");
  $("feedbackTitle").textContent = ok ? "答對了！" : `答錯了，正確答案：${q.answer}`;
  const m = q.w[3].match(/^(.*?)（(.*)）$/s);
  $("feedbackExample").innerHTML = m ? `${esc(m[1])}<i>${esc(m[2])}</i>` : esc(q.w[3]);
  $("feedbackExample").hidden = !q.w[3];
  $("skipBtn").hidden = true;
  const next = $("nextBtn");
  next.hidden = false;
  next.textContent = quiz.i + 1 >= N ? "看結果" : "下一題";
  if (state.autoNext) autoTimer = setTimeout(nextQuestion, 1300);
}
function nextQuestion() {
  clearTimeout(autoTimer);
  if (!quiz) return;
  if (quiz.i + 1 >= quiz.questions.length) finishQuiz();
  else { quiz.i++; renderQuestion(); }
}
function finishQuiz() {
  clearTimeout(autoTimer);
  const N = quiz.questions.length;
  const rec = {
    ts: Date.now(), range: quiz.range, mode: quiz.mode,
    total: N, correct: quiz.correct, maxStreak: quiz.maxStreak,
    seconds: Math.max(1, Math.round((Date.now() - quiz.start) / 1000)),
    wrong: quiz.wrong, settings: quiz.snapshot
  };
  state.history.unshift(rec);
  if (state.history.length > 30) state.history.length = 30;
  saveStore();
  renderResult(rec);
  show("result");
  sfx.finish();
  if (Math.round((rec.correct / rec.total) * 100) >= 80) confetti();
  quiz = null;
}
function renderResult(rec) {
  const pct = Math.round((rec.correct / rec.total) * 100);
  const ring = $("ringFill");
  ring.style.stroke = pct >= 80 ? "var(--hl-green)" : pct >= 60 ? "var(--hl-yellow)" : "var(--hl-pink)";
  ring.style.strokeDashoffset = RING_LEN;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = RING_LEN * (1 - pct / 100);
  }));
  $("resultPct").textContent = pct + "%";
  const grade = pct === 100 ? "完美！單字王就是你" : pct >= 90 ? "超穩！段考沒問題" : pct >= 75 ? "不錯！錯題再複習就更穩" : pct >= 60 ? "及格邊緣，錯題練起來" : "別灰心，錯題重測見真章";
  $("resultGrade").textContent = grade;
  $("resultSub").textContent = `${RANGES[rec.range] ? RANGES[rec.range].name : rec.range} ・ ${MODES[rec.mode]} ・ ${fmtDate(rec.ts)}`;
  $("rCorrect").textContent = rec.correct;
  $("rTotal").textContent = rec.total;
  $("rTime").textContent = fmtTime(rec.seconds);
  $("rStreak").textContent = rec.maxStreak || 0;
  const hasWrong = rec.wrong.length > 0;
  $("wrongWrap").hidden = !hasWrong;
  $("retryWrongBtn").hidden = !hasWrong;
  $("wrongCount").textContent = rec.wrong.length;
  $("wrongList").innerHTML = rec.wrong.map((w, i) =>
    `<li style="animation-delay:${i * 0.06}s"><div class="wrong-head"><b>${esc(w.word)}</b><span>${esc(w.pos)}</span></div><p class="wrong-zh">${esc(w.zh)}</p><p class="wrong-given">你的答案：${esc(w.given)}</p></li>`).join("");
  lastResult = rec;
}
let lastResult = null;
function confetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = $("confetti");
  layer.innerHTML = "";
  const colors = ["#ffd23f", "#ff5d8f", "#4cc9f0", "#06d6a0", "#ff9f1c"];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    const size = 6 + Math.random() * 7;
    p.style.left = Math.random() * 100 + "vw";
    p.style.width = size + "px";
    p.style.height = size * 1.4 + "px";
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = 1.9 + Math.random() * 1.4 + "s";
    p.style.animationDelay = Math.random() * 0.5 + "s";
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(p);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 4000);
}

/* ---------- 事件 ---------- */
function enterHome() {
  clearTimeout(splashTimer);
  renderHome();
  show("home");
}
function wire() {
  $("screen-splash").addEventListener("click", enterHome);
  splashTimer = setTimeout(enterHome, 2000);

  $("brandBtn").addEventListener("click", async () => {
    if (document.body.dataset.screen === "quiz" && quiz) {
      if (await confirmModal("離開測驗？", "本次作答進度不會保存。", "離開")) { quiz = null; clearTimeout(autoTimer); enterHome(); }
      return;
    }
    enterHome();
  });
  $("soundBtn").addEventListener("click", () => {
    state.sound = !state.sound;
    $("soundBtn").classList.toggle("muted", !state.sound);
    $("soundBtn").setAttribute("aria-pressed", String(state.sound));
    saveStore();
    if (state.sound) sfx.click();
    toast(state.sound ? "音效已開啟" : "音效已關閉");
  });

  document.querySelectorAll("#screen-home .range-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.dataset.range === "stage2") { sfx.click(); enterSource(); return; }
      const r = RANGES[card.dataset.range];
      if (!r.words.length) { sfx.click(); toast(`${r.name}的單字庫還在建置中，先練 2000 單吧！`); return; }
      state.range = card.dataset.range;
      state.block = "all";
      saveStore();
      sfx.click();
      renderSetup();
      show("setup");
    });
  });
  $("srcBackBtn").addEventListener("click", () => { sfx.click(); enterHome(); });
  document.querySelectorAll("#sourceList .range-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.range = card.dataset.range;
      state.block = "all";
      saveStore();
      sfx.click();
      renderSetup();
      show("setup");
    });
  });
  $("clearHistoryBtn").addEventListener("click", async () => {
    if (!state.history.length) { toast("目前沒有測驗紀錄"); return; }
    if (await confirmModal("清除紀錄？", "將刪除全部測驗紀錄與統計，此動作無法復原。", "清除")) {
      state.history = [];
      saveStore();
      renderHome();
      toast("已清除所有測驗紀錄");
    }
  });

  document.querySelector('[data-back="home"]').addEventListener("click", () => {
    sfx.click();
    if (state.range.startsWith("stage2")) enterSource();
    else enterHome();
  });
  $("rangeChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.block = chip.dataset.block;
    saveStore(); sfx.click();
    renderSetup();
  });
  $("modeCards").addEventListener("click", (e) => {
    const card = e.target.closest(".mode-card");
    if (!card) return;
    state.mode = card.dataset.mode;
    saveStore(); sfx.click();
    renderSetup();
  });
  $("countInput").addEventListener("input", () => {
    const n = parseInt($("countInput").value, 10);
    if (Number.isInteger(n) && n > 0) state.count = n;
    refreshSetup();
  });
  $("countInput").addEventListener("change", () => { saveStore(); });
  $("countMinus").addEventListener("click", () => setCount((parseInt($("countInput").value, 10) || 0) - 5));
  $("countPlus").addEventListener("click", () => setCount((parseInt($("countInput").value, 10) || 0) + 5));
  $("countPresets").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) { sfx.click(); setCount(Number(chip.dataset.count)); }
  });
  $("autoNextToggle").addEventListener("change", (e) => { state.autoNext = e.target.checked; saveStore(); });
  $("hintToggle").addEventListener("change", (e) => { state.hint = e.target.checked; saveStore(); refreshSetup(); });
  $("startBtn").addEventListener("click", () => {
    if (!countValid()) { toast("題數超出範圍，請先調整"); return; }
    const n = parseInt($("countInput").value, 10);
    state.count = n; saveStore();
    sfx.click();
    buildQuiz(activePool(), state.mode, n);
  });

  $("quizOptions").addEventListener("click", (e) => {
    const btn = e.target.closest(".opt");
    if (btn && !btn.disabled) answerQuestion(btn.querySelector(".opt-text").textContent, Number(btn.dataset.i));
  });
  $("fillSubmit").addEventListener("click", () => {
    const v = $("fillInput").value.trim();
    if (!v) { $("fillInput").classList.add("bad"); toast("請先輸入答案"); setTimeout(() => $("fillInput").classList.remove("bad"), 400); return; }
    answerQuestion(v, -1);
  });
  $("fillInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); $("fillSubmit").click(); }
  });
  $("skipBtn").addEventListener("click", () => answerQuestion("（跳過）", -1));
  $("nextBtn").addEventListener("click", nextQuestion);
  $("quizExitBtn").addEventListener("click", async () => {
    if (await confirmModal("離開測驗？", "本次作答進度不會保存。", "離開")) {
      quiz = null; clearTimeout(autoTimer);
      renderSetup(); show("setup");
    }
  });

  $("retryWrongBtn").addEventListener("click", () => {
    if (!lastResult || !lastResult.wrong.length) return;
    const all = RANGES[lastResult.range].words;
    const words = lastResult.wrong.map((w) => all.find((x) => x[0] === w.word)).filter(Boolean);
    sfx.click();
    buildQuiz(all, lastResult.mode, words.length, { words, snapshot: lastResult.settings });
  });
  $("againBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const s = lastResult.settings;
    state.range = s.range; state.block = s.block; state.mode = s.mode;
    const pool = activePool();
    sfx.click();
    buildQuiz(pool, s.mode, Math.min(s.count, pool.length), { snapshot: s });
  });
  $("homeBtn").addEventListener("click", () => { sfx.click(); enterHome(); });

  $("modalOk").addEventListener("click", () => closeModal(true));
  $("modalCancel").addEventListener("click", () => closeModal(false));
  $("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(false); });

  document.addEventListener("keydown", (e) => {
    if (!$("modal").hidden) {
      if (e.key === "Escape") closeModal(false);
      if (e.key === "Enter") { e.preventDefault(); closeModal(true); }
      return;
    }
    if (document.body.dataset.screen !== "quiz" || !quiz) return;
    if (!quiz.answered && quiz.mode !== "fill" && ["1", "2", "3", "4"].includes(e.key)) {
      const btn = document.querySelector(`#quizOptions .opt[data-i="${Number(e.key) - 1}"]`);
      if (btn) btn.click();
    } else if (quiz.answered && e.key === "Enter") {
      e.preventDefault(); nextQuestion();
    }
  });
}

loadStore();
$("soundBtn").classList.toggle("muted", !state.sound);
$("soundBtn").setAttribute("aria-pressed", String(state.sound));
$("countInput").value = state.count;
renderHome();
wire();
