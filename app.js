/* ====== ДАННЫЕ ======
   Положи mp3 в папку audio/ и поправь имена файлов (f) под свои. */
const TRACKS = [
  {t:'Лесенки', a:'klorbot, Ksenon, TE_KAYTER, CookieMail, Delenfy, Snufls, MUSVICH, IVASBANAS', f:'audio/lesenki.mp3'},
  {t:'FASHION', a:'klorbot, MUSVICH, Snufls', f:'audio/fashion.mp3'},
  {t:'DISKS (Corridor 5)', a:'NikKat · prod. CookieMail · mix/master klorbot', f:'audio/disks.mp3'},
  {t:'ЛЕБЕДЕВ АРТЕМИЙ', a:'CookieMail, klorbot, KRDO', f:'audio/lebedev-artemiy.mp3'},
  {t:'Нереальна', a:'Arti Sun', f:'audio/nerealna.mp3'},
  {t:'FL', a:'klorbot, Arti Sun, NNever', f:'audio/fl.mp3'},
  {t:'Панчи', a:'Arti Sun', f:'audio/panchi.mp3'},
  {t:'Угадай чё я выкину', a:'klorbot, Arti Sun, Ksenon', f:'audio/ugadai.mp3'},
  {t:'Танцпол', a:'Arti Sun · prod. MUSVICH, klorbot', f:'audio/tancpol.mp3'},
  {t:'МНЕ ЛЕНЬ', a:'klorbot, Arti Sun', f:'audio/mne-len.mp3'},
  {t:'В пустоту', a:'Arti Sun', f:'audio/v-pustotu.mp3'},
  {t:'ГОЛОВА ВИНТОМ', a:'CookieMail, klorbot', f:'audio/golova-vintom.mp3'}
];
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
const li = (x,i) => `<li data-i="${i}"><div><strong>${x.t}</strong><small>${x.a}</small></div></li>`;
const setPlaying = on => document.body.classList.toggle('playing', on);

$('rList').innerHTML = TRACKS.map(li).join('');
$('tList').innerHTML = TRACKS.map(li).join('');
$('mGrid').innerHTML = MEMBERS.map(m => `
  <article class="glass card"><div class="ava">${m.n[0].toUpperCase()}</div>
  <h3>${m.n}</h3><p class="role">${m.r}</p>
  <dl><div><dt>Spotify</dt><dd>${num(m.sp)}</dd></div><div><dt>Яндекс Музыка</dt><dd>${num(m.ym)}</dd></div></dl></article>`).join('');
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
