/* ====== ДАННЫЕ ======
   Положи mp3 в папку audio/ и поправь имена файлов (f) под свои. */
/* [название, исполнители, (имя файла без .mp3, если оно отличается от названия)] */
const RAW = [
  ["Депнул в Роблокс-Казино", "NikKat"],
  ["70 БАРС", "NikKat"],
  ["Денег нет", "NikKat"],
  ["После зим придёт жара", "NikKat"],
  ["Наверх", "NikKat, Artefakt"],
  ["Нет и не было проблем", "NikKat"],
  ["НЕТ ЦЕНЗУРЫ ***", "NikKat", "НЕТ ЦЕНЗУРЫ"],
  ["GRANTA 8", "NikKat"],
  ["Баланс", "NikKat"],
  ["OPIUM WIWIWI", "NikKat"],
  ["Колбасенко", "NikKat"],
  ["BROTHER HALLELUJAH", "NikKat"],
  ["DISKS (Corridor 5)", "NikKat · prod. CookieMail · mix/master klorbot", "DISKS"],
  ["КУПЕР", "klorbot, Курьер-звукарь"],
  ["ИТД рэп", "klorbot, CookieMail, gr1mor, Faneencik"],
  ["ЛЕБЕДЕВ АРТЕМИЙ", "CookieMail, klorbot, KRDO"],
  ["Лесенки", "klorbot, Ksenon, TE_KAYTER, CookieMail, Delenfy, Snufls, MUSVICH, IVASBANAS"],
  ["ПИТЧИТЬ", "klorbot, enkore, MUSVICH, мистер деньги"],
  ["Угадай чё я выкину", "klorbot, Arti Sun, Ksenon"],
  ["Пофиг + Уши", "klorbot, Arti Sun, CookieMail"],
  ["ГОЛОВА ВИНТОМ", "CookieMail, klorbot"],
  ["ТОТЯ FUNK REMIX", "XYLO GANG, klorbot, MATFU, enkore, MUSVICH"],
  ["МНЕ ЛЕНЬ", "klorbot, Arti Sun"],
  ["паранойя", "Arti Sun, klorbot, MUSVICH"],
  ["FL", "klorbot, Arti Sun, Невер"],
  ["+REP", "klorbot, CookieMail"],
  ["СДЕЛАЛ КАЧ", "klorbot, CookieMail, NNever, Delenfy, gr1mor"],
  ["Смейся со всеми", "klorbot"],
  ["уебан", "klorbot"],
  ["Лесенка", "klorbot"],
  ["klorbot type beat", "klorbot, Ss1mba"],
  ["I feel like Kuper", "Курьер-звукарь, klorbot, Бун сделал это"],
  ["Игры Габара", "klorbot, Arti Sun"],
  ["Прятки", "klorbot"],
  ["Фишинг", "MUSVICH, enkore, klorbot"],
  ["#ПЛЮСУШИ", "klorbot, Faneencik"],
  ["МНОГО ТАПАЛ", "klorbot, MUSVICH, Snufls"],
  ["Пока", "IVASBANAS, klorbot"],
  ["-REP", "klorbot"],
  ["Подсос на Подсосе", "MUSVICH, klorbot"],
  ["для низкоранговых", "klorbot, Ss1mba"],
  ["Атомное сердце", "klorbot"],
  ["FASHION", "klorbot, MUSVICH, Snufls"],
  ["Бездна", "klorbot, Atany · prod. Snufls"],
  ["Лучше поздно", "klorbot"],
  ["Against the Wind", "Ss1mba, klorbot"],
  ["Hesoyam", "klorbot"],
  ["Пешка", "klorbot"],
  ["Это плохо", "IVASBANAS, klorbot"],
  ["Пофиг + пофиг", "Ksenon, Arti Sun"],
  ["Город 64", "Ksenon, МНЕ ЛЕНЬ, Молнит, Arti Sun"],
  ["Лето", "MEMNIY TAPOK, Arti Sun, Арт Мой Брат"],
  ["Завожу", "Arti Sun"],
  ["Танцпол", "Arti Sun · prod. MUSVICH, klorbot"],
  ["Поплачь", "gr1mor, Arti Sun"],
  ["12 утра", "Delenfy, Arti Sun, MUSVICH"],
  ["Нереальна", "Arti Sun"],
  ["Слёзы", "Arti Sun, CookieMail"],
  ["В пустоту", "Arti Sun · prod. SRP, klorbot"],
  ["Прямо сейчас", "Arti Sun"],
  ["Панчи", "Arti Sun"]
];
const TRACKS = RAW.map(([t,a,f]) => ({t, a, f:'audio/'+encodeURIComponent(f||t)+'.mp3'}));
/* Слушатели: впиши числа из Spotify / Яндекс Музыки (null = «—»). */
const MEMBERS = [
  {n:'klorbot',   r:'Артист, звукорежиссёр (mix/master)', sp:null, ym:null},
  {n:'NikKat',    r:'Артист', sp:null, ym:null},
  {n:'Arti Sun',  r:'Артист', sp:null, ym:null},
  {n:'CookieMail',r:'Продюсер', sp:null, ym:null},
  {n:'MUSVICH',   r:'Продюсер, артист', sp:null, ym:null},
  {n:'Ksenon',    r:'Артист', sp:null, ym:null},
  {n:'TE_KAYTER', r:'Участник лейбла', sp:null, ym:null},
  {n:'Delenfy',   r:'Участник лейбла', sp:null, ym:null},
  {n:'Snufls',    r:'Артист', sp:null, ym:null},
  {n:'IVASBANAS', r:'Участник лейбла', sp:null, ym:null}
];

/* ====== УТИЛИТЫ ====== */
const $ = id => document.getElementById(id);
const fmt = s => isFinite(s) ? Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0') : '0:00';
const num = v => v == null ? '—' : v.toLocaleString('ru');
const cnt = n => TRACKS.filter(x => x.a.toLowerCase().includes(n.toLowerCase())).length;
const focusRow = (ol,i) => { const e = ol.children[i]; if (e) ol.scrollTop = e.offsetTop - ol.clientHeight/2 + e.clientHeight/2; };
const li = (x,i) => `<li data-i="${i}"><div><strong>${x.t}</strong><small>${x.a}</small></div></li>`;
const setPlaying = on => document.body.classList.toggle('playing', on);

$('rList').innerHTML = TRACKS.map(li).join('');
$('tList').innerHTML = TRACKS.map(li).join('');
$('mGrid').innerHTML = MEMBERS.map(m => `
  <article class="glass card"><div class="ava">${m.n[0].toUpperCase()}</div>
  <h3>${m.n}</h3><p class="role">${m.r}</p>
  <dl><div><dt>Spotify</dt><dd>${num(m.sp)}</dd></div><div><dt>Яндекс Музыка</dt><dd>${num(m.ym)}</dd></div><div><dt>Треков на сайте</dt><dd>${cnt(m.n)}</dd></div></dl></article>`).join('');
const names = MEMBERS.map(m => m.n.toUpperCase()).join('  ✦  ');
$('marq').textContent = (names + '  ✦  ').repeat(4);

/* ====== РАДИО (без пауз и переключения) ====== */
const ra = new Audio();
let ri = 0, onAir = false, rFail = 0;
const rItems = () => $('rList').children;

function rLoad(){
  const x = TRACKS[ri];
  ra.src = x.f;
  $('rNow').textContent = x.t;
  $('rArt').textContent = x.a;
  [...rItems()].forEach((e,i) => e.classList.toggle('now', i === ri));
  focusRow($('rList'), ri);
}
function rNext(){ ri = (ri+1) % TRACKS.length; rLoad(); ra.play().catch(()=>{}); }
ra.onended = () => { rFail = 0; rNext(); };
ra.onerror = () => {
  rItems()[ri].classList.add('miss');
  if (++rFail >= TRACKS.length) {
    onAir = false; setPlaying(false); $('rStart').hidden = false;
    $('rNow').textContent = 'Нет аудиофайлов';
    $('rArt').textContent = 'Положи mp3 в папку audio/ — имена файлов указаны в app.js';
    return;
  }
  rNext();
};
$('rStart').onclick = () => {
  onAir = true; rFail = 0; $('rStart').hidden = true;
  if (!ra.src) rLoad();
  ra.play().then(() => setPlaying(true)).catch(()=>{});
};
ra.onplaying = () => setPlaying(true);

/* ====== ТРЕКИ (полное управление) ====== */
const ta = new Audio();
let ti = -1;
ta.volume = .8;

function tPlay(i){
  ti = (i + TRACKS.length) % TRACKS.length;
  const x = TRACKS[ti];
  ta.src = x.f; ta.play().catch(()=>{});
  $('tNow').textContent = x.t; $('tArt').textContent = x.a;
  [...$('tList').children].forEach((e,k) => e.classList.toggle('now', k === ti));
  focusRow($('tList'), ti);
}
$('tList').onclick = e => { const l = e.target.closest('li'); if (l) tPlay(+l.dataset.i); };
$('tPlay').onclick = () => { if (ti < 0) return tPlay(0); ta.paused ? ta.play() : ta.pause(); };
$('tNext').onclick = () => tPlay(ti + 1);
$('tPrev').onclick = () => ta.currentTime > 3 ? (ta.currentTime = 0) : tPlay(ti - 1);
$('tVol').oninput = e => ta.volume = e.target.value / 100;
$('tSeek').oninput = e => { if (ta.duration) ta.currentTime = ta.duration * e.target.value / 1000; };
ta.ontimeupdate = () => {
  $('tCur').textContent = fmt(ta.currentTime);
  $('tDur').textContent = fmt(ta.duration);
  if (ta.duration) $('tSeek').value = ta.currentTime / ta.duration * 1000;
};
ta.onplay = () => { $('tPlay').textContent = '⏸'; if (cur() === 'tracks') setPlaying(true); };
ta.onpause = () => { $('tPlay').textContent = '▶'; if (cur() === 'tracks') setPlaying(false); };
ta.onended = () => tPlay(ti + 1);
ta.onerror = () => {
  const e = $('tList').children[ti];
  if (e && !e.classList.contains('miss')) { e.classList.add('miss'); e.querySelector('small').insertAdjacentHTML('afterend','<em>файл не найден в audio/</em>'); }
  $('tPlay').textContent = '▶';
};

/* ====== НАВИГАЦИЯ ====== */
const PAGES = ['radio','tracks','members'];
const cur = () => { const h = location.hash.slice(1); return PAGES.includes(h) ? h : 'radio'; };
function route(){
  const p = cur();
  PAGES.forEach(id => $(id).classList.toggle('on', id === p));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.t === p));
  if (p === 'radio') { ta.pause(); if (onAir) ra.play().catch(()=>{}); setPlaying(onAir && !ra.paused); }
  else { ra.pause(); if (p === 'members') ta.pause(); setPlaying(p === 'tracks' && !ta.paused); }
  window.scrollTo(0,0);
}
addEventListener('hashchange', route);
route();
