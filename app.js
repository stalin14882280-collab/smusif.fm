/* ====== ДАННЫЕ ======
   Положи mp3 в папку audio/ и поправь имена файлов (f) под свои. */
/* ====== РЕЖИМ ПЛЕЕРА ======
   USE_MP3 = false — встроенные плееры Spotify / Яндекс Музыки (ссылки в LINKS).
   USE_MP3 = true  — свои mp3 из папки audio/ (радио без пауз работает только так). */
const USE_MP3 = false;
/* Общий плейлист лейбла (ссылка Spotify или Яндекс Музыки): показывается на радио и у треков без своей ссылки. */
const RADIO_EMBED = 'https://music.yandex.ru/users/i-Cosmosss/playlists/1001';
/* Ссылки на треки: 'Название': 'ссылка'. Можно вставлять обычные ссылки из браузера. */
const LINKS = {
  'Бургер кинг – говно': 'https://open.spotify.com/track/5gkmdFDp3dng2wTb1agLoi'
};
/* Ссылка -> адрес встроенного плеера */
function toEmbed(u){
  let m = u.match(/open\.spotify\.com\/(?:intl-\w+\/)?(track|album|playlist|artist)\/(\w+)/);
  if (m) return {src:`https://open.spotify.com/embed/${m[1]}/${m[2]}`, h: m[1]==='track' ? 152 : 352};
  m = u.match(/music\.yandex\.\w+\/album\/(\d+)\/track\/(\d+)/);
  if (m) return {src:`https://music.yandex.ru/iframe/track/${m[2]}/${m[1]}`, h:100};
  m = u.match(/music\.yandex\.\w+\/album\/(\d+)/);
  if (m) return {src:`https://music.yandex.ru/iframe/album/${m[1]}`, h:450};
  m = u.match(/music\.yandex\.\w+\/users\/([^/]+)\/playlists\/(\d+)/);
  if (m) return {src:`https://music.yandex.ru/iframe/playlist/${m[1]}/${m[2]}`, h:450};
  return null;
}
const frame = u => { const e = toEmbed(u); return e ? `<iframe src="${e.src}" height="${e.h}" allow="autoplay; clipboard-write; encrypted-media; fullscreen" loading="lazy"></iframe>` : '<p class="sub">Не удалось распознать ссылку</p>'; };

/* [название, исполнители, (имя файла без .mp3, если оно отличается от названия)] */
const RAW = [
  ["Бургер кинг – говно","klorbot, Cool Dude MP"],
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
const TRACKS = RAW.map(([t,a,f]) => ({t, a, f:'audio/'+encodeURIComponent(f||t)+'.mp3', l:LINKS[t]}));
/* y — номер страницы артиста в Яндекс Музыке (music.yandex.ru/artist/<y>).
   Слушатели: ym — слушателей в месяц в Яндекс Музыке, sp — Spotify (null = «—»). */
const MEMBERS = [
  {n:'klorbot', y:16475884, r:'Артист, звукорежиссёр (mix/master)', sp:null, ym:37814},
  {n:'NikKat', r:'Артист', sp:null, ym:null},
  {n:'Arti Sun', y:22298593, r:'Артист', sp:null, ym:9659},
  {n:'CookieMail', y:22202054, r:'Продюсер', sp:null, ym:17632},
  {n:'MUSVICH', y:21264060, r:'Продюсер, артист', sp:null, ym:20785, al:['Musvich']},
  {n:'TE_KAYTER', y:22429140, r:'Участник лейбла', sp:null, ym:1042},
  {n:'Delenfy', y:17407492, r:'Участник лейбла', sp:null, ym:1158},
  {n:'Snufls', r:'Артист', sp:null, ym:null},
  {n:'IVASBANAS', y:18004835, r:'Участник лейбла', sp:null, ym:1240},
  {n:'Невер', y:26562372, r:'Участник лейбла', sp:null, ym:433, al:['NNever']},
  {n:'KRDO', y:10574894, r:'Участник лейбла', sp:null, ym:8619}
];

/* ====== УТИЛИТЫ ====== */
const $ = id => document.getElementById(id);
const fmt = s => isFinite(s) ? Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0') : '0:00';
const num = v => v == null ? '—' : v.toLocaleString('ru');
const cnt = m => TRACKS.filter(x => [m.n,...(m.al||[])].some(n => x.a.toLowerCase().includes(n.toLowerCase()))).length;
const focusRow = (ol,i) => { const e = ol.children[i]; if (e) ol.scrollTop = e.offsetTop - ol.clientHeight/2 + e.clientHeight/2; };
const li = (x,i) => `<li data-i="${i}"><div><strong>${x.t}</strong><small>${x.a}</small></div></li>`;
const setPlaying = on => document.body.classList.toggle('playing', on);

$('rList').innerHTML = TRACKS.map(li).join('');
$('tList').innerHTML = TRACKS.map(li).join('');
$('mGrid').innerHTML = MEMBERS.map(m => `
  <article class="glass card"><div class="ava">${m.n[0].toUpperCase()}</div>
  <h3>${m.n}</h3><p class="role">${m.r}</p>
  ${m.y ? `<a class="ylink" href="https://music.yandex.ru/artist/${m.y}" target="_blank" rel="noopener">Слушать в Яндекс Музыке</a>` : ''}
  <dl><div><dt>Spotify</dt><dd>${num(m.sp)}</dd></div><div><dt>Яндекс / мес.</dt><dd>${num(m.ym)}</dd></div><div><dt>Треков на сайте</dt><dd>${cnt(m)}</dd></div></dl></article>`).join('');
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
const NOLINK = '<p class="sub">Для этого пока нет ссылки — добавь её в app.js</p>';
function rEmb(){
  $('rNow').textContent = 'Плейлист smusif';
  $('rArt').textContent = 'Встроенный плеер: пауза и переключение у него свои';
  $('rEmbed').innerHTML = RADIO_EMBED ? frame(RADIO_EMBED) : NOLINK.replace('Для этого','Для радио');
}
$('rStart').onclick = () => {
  if (!USE_MP3) { onAir = true; $('rStart').hidden = true; return rEmb(); }
  onAir = true; rFail = 0; $('rStart').hidden = true;
  if (!ra.src) rLoad();
  ra.play().then(() => setPlaying(true)).catch(()=>{});
};
ra.onplaying = () => setPlaying(true);

/* ====== ТРЕКИ (полное управление) ====== */
const ta = new Audio();
let ti = -1;
ta.volume = .8;

function tEmb(){ const x = TRACKS[ti]; $('tEmbed').innerHTML = x.l ? frame(x.l) : (RADIO_EMBED ? frame(RADIO_EMBED) : NOLINK); }
document.querySelector('.player').classList.toggle('emb', !USE_MP3);
function tPlay(i){
  ti = (i + TRACKS.length) % TRACKS.length;
  const x = TRACKS[ti];
  if (!USE_MP3) { ta.pause(); tEmb(); } else { $('tEmbed').innerHTML = ''; ta.src = x.f; ta.play().catch(()=>{}); }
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
  if (!USE_MP3) { $('rEmbed').innerHTML = ''; $('tEmbed').innerHTML = ''; if (p==='radio' && onAir) rEmb(); if (p==='tracks') { if (ti>=0) tEmb(); else if (RADIO_EMBED) $('tEmbed').innerHTML = frame(RADIO_EMBED); } }
  PAGES.forEach(id => $(id).classList.toggle('on', id === p));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.t === p));
  if (p === 'radio') { ta.pause(); if (onAir) ra.play().catch(()=>{}); setPlaying(onAir && !ra.paused); }
  else { ra.pause(); if (p === 'members') ta.pause(); setPlaying(p === 'tracks' && !ta.paused); }
  window.scrollTo(0,0);
}
addEventListener('hashchange', route);
route();
