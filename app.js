/* ====== СОСТАВ ЛЕЙБЛА ======
   r — роли: owner (владелец лейбла), prod (продюсер), art (артист). y — страница артиста в Яндекс Музыке, ym / sp — слушателей в месяц (Яндекс / Spotify), null = «—». */
const ROLES = {owner:'Владелец лейбла', prod:'Продюсер', art:'Артист'};
let roleF = 'all';
const MEMBERS = [
  {n:'klorbot', y:16475884, r:['owner','prod','art'], sp:null, ym:37814},
  {n:'Faneencik', r:['owner','art'], sp:null, ym:null},
  {n:'CookieMail', y:22202054, r:['prod','art'], sp:null, ym:17632},
  {n:'Ss1mba', r:['prod'], sp:null, ym:null},
  {n:'Artefakt', r:['prod'], sp:null, ym:null},
  {n:'NikKat', r:['art'], sp:null, ym:null},
  {n:'Arti Sun', y:22298593, r:['art'], sp:null, ym:9659},
  {n:'MUSVICH', y:21264060, r:['art'], sp:null, ym:20785, al:['Musvich']},
  {n:'TE_KAYTER', y:22429140, r:['art'], sp:null, ym:1042},
  {n:'Delenfy', y:17407492, r:['art'], sp:null, ym:1158},
  {n:'Snufls', r:['art'], sp:null, ym:null},
  {n:'IVASBANAS', y:18004835, r:['art'], sp:null, ym:1240},
  {n:'Невер', y:26562372, r:['art'], sp:null, ym:433, al:['NNever']},
  {n:'KRDO', y:10574894, r:['art'], sp:null, ym:8619}
];

/* ====== УТИЛИТЫ ====== */
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = s => isFinite(s) ? Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0') : '0:00';
const num = v => v == null ? '—' : v.toLocaleString('ru');
const norm = s => s.toLowerCase().replace(/ё/g,'е');
const fill = (el, pct) => el.style.setProperty('--p', pct + '%');
const setPlaying = on => document.body.classList.toggle('playing', on);
const row = x => `<div><strong>${esc(x.t)}</strong><small>${esc(x.a)}</small></div>`;
const focusRow = ol => { const e = ol.querySelector('.now'); if (e) ol.scrollTop = e.offsetTop - ol.clientHeight/2 + e.clientHeight/2; };
const shuffle = a => { for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
let TRACKS = [];
const cnt = m => TRACKS.filter(x => [m.n,...(m.al||[])].some(n => norm(x.a).includes(norm(n)))).length;

function renderMembers(){
  $('mGrid').innerHTML = MEMBERS.filter(m => roleF === 'all' || m.r.includes(roleF)).map(m => `
  <article class="glass card"><div class="ava">${m.n[0].toUpperCase()}</div>
  <h3>${m.n}</h3><p class="roles">${m.r.map(k => `<span class="chip ${k}">${ROLES[k]}</span>`).join('')}</p>
  ${m.y ? `<a class="ylink" href="https://music.yandex.ru/artist/${m.y}" target="_blank" rel="noopener">Слушать в Яндекс Музыке</a>` : ''}
  <dl><div><dt>Spotify</dt><dd>${num(m.sp)}</dd></div><div><dt>Яндекс / мес.</dt><dd>${num(m.ym)}</dd></div><div><dt>Треков на сайте</dt><dd>${cnt(m)}</dd></div></dl></article>`).join('');
}
$('mFilter').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  roleF = b.dataset.r;
  [...$('mFilter').children].forEach(x => x.classList.toggle('on', x === b));
  renderMembers();
};
renderMembers();
$('marq').textContent = (MEMBERS.map(m => m.n.toUpperCase()).join('  ✦  ') + '  ✦  ').repeat(4);

/* ====== РАДИО: случайный порядок, без пауз и переключения ====== */
const ra = new Audio();
let order = [], rp = 0, onAir = false, rFail = 0;

function rRender(){ $('rList').innerHTML = order.map(i => '<li>' + row(TRACKS[i]) + '</li>').join(''); }
function rLoad(){
  const x = TRACKS[order[rp]];
  ra.src = x.f;
  $('rNow').textContent = x.t; $('rArt').textContent = x.a;
  [...$('rList').children].forEach((e,i) => e.classList.toggle('now', i === rp));
  focusRow($('rList'));
}
function rNext(){
  if (++rp >= order.length) { shuffle(order); rp = 0; rRender(); }
  rLoad(); ra.play().catch(()=>{});
}
ra.onended = () => { rFail = 0; rNext(); };
ra.onplaying = () => setPlaying(true);
ra.onerror = () => {
  $('rList').children[rp]?.classList.add('miss');
  if (++rFail >= TRACKS.length) {
    onAir = false; setPlaying(false); $('rStart').hidden = false;
    $('rNow').textContent = 'Нет аудиофайлов'; $('rArt').textContent = 'Проверь папку audio/ и tracks.json';
  } else rNext();
};
$('rStart').onclick = () => {
  if (!TRACKS.length) return;
  onAir = true; rFail = 0; $('rStart').hidden = true;
  if (!ra.src) rLoad();
  ra.play().catch(()=>{});
};

/* ====== ТРЕКИ: свой плеер + поиск ====== */
const ta = new Audio();
let ti = -1, vis = [];
ta.volume = .8; fill($('tVol'), 80);

function tFilter(){
  const q = norm($('q').value.trim());
  vis = TRACKS.map((_,i) => i).filter(i => !q || norm(TRACKS[i].t + ' ' + TRACKS[i].a).includes(q));
  $('tList').innerHTML = vis.map(i => `<li data-i="${i}"${i === ti ? ' class="now"' : ''}>${row(TRACKS[i])}</li>`).join('') || '<li class="empty sub">Ничего не найдено</li>';
  $('qCount').textContent = q ? `Найдено: ${vis.length}` : `Всего треков: ${TRACKS.length}`;
}
function tPlay(i){
  ti = i; const x = TRACKS[i];
  ta.src = x.f; ta.play().catch(()=>{});
  $('tNow').textContent = x.t; $('tArt').textContent = x.a;
  [...$('tList').children].forEach(e => e.classList.toggle('now', +e.dataset.i === ti));
  focusRow($('tList'));
}
function step(d){
  if (!vis.length) return;
  let k = vis.indexOf(ti);
  k = k < 0 ? (d > 0 ? 0 : vis.length-1) : (k + d + vis.length) % vis.length;
  tPlay(vis[k]);
}
$('q').oninput = tFilter;
$('tList').onclick = e => { const l = e.target.closest('li[data-i]'); if (l) tPlay(+l.dataset.i); };
$('tPlay').onclick = () => { if (ti < 0) return step(1); ta.paused ? ta.play() : ta.pause(); };
$('tNext').onclick = () => step(1);
$('tPrev').onclick = () => ta.currentTime > 3 ? (ta.currentTime = 0) : step(-1);
$('tVol').oninput = e => { ta.volume = e.target.value / 100; fill(e.target, e.target.value); };
$('tSeek').oninput = e => { if (ta.duration) ta.currentTime = ta.duration * e.target.value / 1000; fill(e.target, e.target.value / 10); };
ta.ontimeupdate = () => {
  $('tCur').textContent = fmt(ta.currentTime); $('tDur').textContent = fmt(ta.duration);
  if (ta.duration) { const p = ta.currentTime / ta.duration * 1000; $('tSeek').value = p; fill($('tSeek'), p / 10); }
};
ta.onplay = () => { $('tPlay').textContent = '⏸'; if (cur() === 'tracks') setPlaying(true); };
ta.onpause = () => { $('tPlay').textContent = '▶'; if (cur() === 'tracks') setPlaying(false); };
ta.onended = () => step(1);
ta.onerror = () => {
  const e = $('tList').querySelector('.now');
  if (e && !e.querySelector('em')) { e.classList.add('miss'); e.querySelector('small').insertAdjacentHTML('afterend', '<em>файл не найден</em>'); }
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

/* ====== ЗАГРУЗКА СПИСКА ТРЕКОВ (tracks.json — список mp3 из папки audio/) ====== */
fetch('tracks.json').then(r => r.json()).then(files => {
  TRACKS = files.filter(f => /\.mp3$/i.test(f)).map(f => {
    const n = f.replace(/\.mp3$/i, ''), k = n.indexOf(' - ');
    return {a: k > 0 ? n.slice(0,k) : '', t: k > 0 ? n.slice(k+3) : n, f: 'audio/' + encodeURIComponent(f)};
  }).sort((x,y) => x.t.localeCompare(y.t, 'ru'));
  order = shuffle(TRACKS.map((_,i) => i));
  rRender(); tFilter(); renderMembers();
}).catch(() => {
  $('rNow').textContent = 'Не найден tracks.json';
  $('rArt').textContent = 'Запусти make_tracks.bat и загрузи tracks.json в репозиторий (локально сайт открывай через сервер, не двойным кликом)';
});
