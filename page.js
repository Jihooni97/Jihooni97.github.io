'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// The app pages share this address and its storage, so the key names this page.
const saved = () => { try { return localStorage.getItem('home-lang'); } catch { return null; } };
const save = value => { try { localStorage.setItem('home-lang', value); } catch {} };

let lang = ['ko', 'en'].includes(saved()) ? saved() : navigator.language.startsWith('ko') ? 'ko' : 'en';
let moving = !calm.matches;
let frame = 0;
const t = (ko, en) => lang === 'ko' ? ko : en;

const picture = src => { const image = new Image(); image.onload = draw; image.src = src; return image; };
const strips = new Map(APPS.filter(app => app.frames).map(app => [app.name, picture(app.icon)]));
const crew = picture('images/crew.png'), cat = picture('images/cat.png');

function card(app) {
  const ready = app.status === 'ready';
  const icon = app.frames ? `<canvas data-strip="${app.name}" aria-hidden="true"></canvas>` : `<img src="${app.icon}" alt="">`;
  return `<li class="app" style="--shadow:${app.colors[0]};--color:${app.colors[1]};--ink:${app.colors[2]}">
    ${ready ? `<a class="icon" href="${app.page}" tabindex="-1" aria-hidden="true">${icon}</a>` : `<div class="icon">${icon}</div>`}
    <div class="words">
      <h2>${app.name}</h2>
      <p>${app.text[lang]}</p>
      <p class="facts">${ready ? t('사용 가능', 'Available') : t('준비 중', 'Coming later')}, ${app.device[lang]}</p>
      ${app.trial ? `<p class="facts"><a href="${app.trial.page}">${app.trial.text[lang]}</a>, ${app.trial.state[lang]}</p>` : ''}
      ${ready ? `<a class="open" href="${app.page}" aria-label="${app.name}, ${t('보러 가기', 'Take a look')}">${t('보러 가기', 'Take a look')}</a>`
              : `<span class="wait">${t('아직 만드는 중이에요', 'Still being made')}</span>`}
    </div></li>`;
}

function draw() {
  all('[data-strip]').forEach(canvas => {
    const strip = strips.get(canvas.dataset.strip), size = strip.naturalHeight;
    if (!size) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const at = frame % APPS.find(app => app.name === canvas.dataset.strip).frames;
    canvas.getContext('2d').drawImage(strip, at * size, 0, size, size, 0, 0, size, size);
  });
  // The crew of DotCrew and the cat of Tiny Loops walk along the bottom of the page.
  const canvas = $('#walk'), wide = Math.ceil(canvas.clientWidth / 4), high = 20, ctx = canvas.getContext('2d');
  if (!crew.naturalWidth || !cat.naturalWidth) return;
  canvas.width = wide;
  canvas.height = high;
  const step = Math.floor(frame / 3), round = Math.max(wide, 100) + 44;
  [[0, 44], [1, 57], [null, 70], [2, 114], [3, 127]].forEach(([who, start], i) => {
    const x = (step + start) % round - 42, up = (step + i) % 2;
    if (who === null) ctx.drawImage(cat, x, high - 18 - up);
    else ctx.drawImage(crew, who * 8, 0, 8, 7, x, high - 7 - up, 8, 7);
  });
}

function show() {
  document.documentElement.lang = lang;
  document.title = t('Small Hours · Mac에서 쓰는 작은 앱', 'Small Hours · Small apps for the Mac');
  all('[data-en]').forEach(el => { el.dataset.ko ??= el.textContent; el.textContent = el.dataset[lang]; });
  all('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#motion').textContent = moving ? t('움직임 멈추기', 'Stop motion') : t('움직이기', 'Start motion');
  $('#apps').classList.toggle('many', APPS.length > 4);
  $('#apps').innerHTML = APPS.map(card).join('');
  $('#notes').textContent = APPS.filter(app => app.note).map(app => app.note[lang]).join(' ');
  draw();
}

all('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save(lang); show(); }));
$('#motion').addEventListener('click', () => { moving = !moving; show(); });
calm.addEventListener('change', () => { moving = !calm.matches; show(); });
new ResizeObserver(draw).observe($('#walk'));
setInterval(() => { if (moving && !document.hidden) { frame++; draw(); } }, 125);
show();
