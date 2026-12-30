const list = document.querySelector('#game-list');
const presentation = document.querySelector('#presentation');
const content = document.querySelector('#slide-content');
const nav = document.querySelector('#slide-nav');
const player = document.querySelector('#player');
const stage = document.querySelector('#game-stage');
const loading = document.querySelector('#loading');
const showcase = document.querySelector('#showcase');
const fullscreen = document.querySelector('#fullscreen-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hoverDevice = window.matchMedia('(hover: hover)');
const slideNames = ['Overview', 'Gameplay', 'Technical Details'];
const interval = 7500;
let selected = games[0] || null;
let slide = 0;
let elapsed = 0;
let started = 0;
let timer = 0;
let hovering = false;
let focused = false;
let touching = false;
let activeGame = null;
let resizeFrame = 0;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderList() {
  document.querySelector('#game-count').textContent = String(games.length).padStart(2, '0');
  list.replaceChildren();
  games.forEach((game, index) => {
    const button = element('button', 'game-choice');
    button.type = 'button';
    button.dataset.id = game.id;
    button.setAttribute('aria-pressed', String(game === selected));
    const image = element('img', 'choice-image');
    image.src = game.image;
    image.alt = '';
    const copy = element('span', 'choice-copy');
    copy.append(element('strong', '', game.name), element('span', '', game.category));
    button.append(image, copy, element('span', 'choice-number', String(index + 1).padStart(2, '0')));
    button.addEventListener('click', () => {
      if (selected === game) return;
      selected = game;
      slide = 0;
      list.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.id === game.id)));
      renderSlide();
      resetTimer();
    });
    list.append(button);
  });
}

function artwork(game) {
  const image = element('img', 'overview-image');
  image.src = game.overview?.image || game.image;
  image.alt = game.imageAlt || '';
  return image;
}

function renderOverview(game) {
  const fragment = document.createDocumentFragment();
  const art = element('div', 'overview-art');
  art.append(artwork(game));
  const copy = element('div', 'overview-copy');
  copy.append(element('p', 'category-label', game.category), element('h2', 'game-title', game.name),
    element('p', 'overview-description', game.overview?.description || game.description));
  const play = element('button', 'play-button');
  play.type = 'button';
  play.append(element('span', 'play-icon', '▶'), element('span', '', game.overview?.buttonLabel || 'Play'));
  play.addEventListener('click', () => launchGame(game));
  copy.append(play);
  fragment.append(art, copy);
  return fragment;
}

function renderGameplay(game) {
  const section = element('div', 'detail-slide');
  section.append(element('p', 'category-label', game.name), element('h2', 'game-title', 'Gameplay'));
  const data = game.gameplay;
  section.append(element('p', 'overview-description', data?.description || 'Описание игрового процесса пока не добавлено.'));
  if (data?.mechanics?.length) {
    const list = element('ul', 'mechanics');
    data.mechanics.forEach(item => list.append(element('li', '', item)));
    section.append(list);
  }
  if (data?.images?.length) {
    const gallery = element('div', 'gallery');
    data.images.forEach(item => {
      const image = element('img');
      image.src = item.src;
      image.alt = item.alt || '';
      gallery.append(image);
    });
    section.append(gallery);
  }
  if (data?.video) {
    const video = element('video');
    video.src = data.video;
    video.controls = true;
    section.append(video);
  }
  return section;
}

function renderTechnical(game) {
  const section = element('div', 'detail-slide');
  section.append(element('p', 'category-label', game.name), element('h2', 'game-title', 'Technical Details'));
  const data = game.technical;
  const rows = [
    ['Движок', data?.engine], ['Язык', data?.language],
    ['Технологии', data?.technologies?.join(' · ')], ['Архитектура', data?.architecture],
    ['Особенности', data?.features?.join(' · ')]
  ].filter(row => row[1]);
  if (rows.length) {
    const details = element('dl', 'technical-list');
    rows.forEach(([label, value]) => {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', value));
      details.append(row);
    });
    section.append(details);
  } else {
    section.append(element('p', 'overview-description', 'Техническая информация пока не добавлена.'));
  }
  const links = [...(data?.github ? [{ label: 'GitHub', url: data.github }] : []), ...(data?.links || [])];
  if (links.length) {
    const group = element('div', 'detail-links');
    links.forEach(item => {
      const link = element('a', 'outline-button', item.label);
      link.href = item.url;
      group.append(link);
    });
    section.append(group);
  }
  return section;
}

function renderSlide() {
  content.replaceChildren();
  nav.replaceChildren();
  if (!selected) {
    content.append(element('p', 'detail-slide', 'В каталоге пока нет игр.'));
    return;
  }
  content.append([renderOverview, renderGameplay, renderTechnical][slide](selected));
  slideNames.forEach((name, index) => {
    const button = element('button', 'slide-tab');
    button.type = 'button';
    button.setAttribute('aria-current', index === slide ? 'true' : 'false');
    button.append(element('span', 'tab-index', '0' + (index + 1)), element('span', '', name), element('span', 'tab-progress'));
    button.addEventListener('click', () => {
      if (slide !== index) {
        slide = index;
        renderSlide();
        nav.children[index]?.focus({ preventScroll: true });
      }
      resetTimer();
    });
    nav.append(button);
  });
}

function updateProgress() {
  const progress = elapsed + (started ? performance.now() - started : 0);
  nav.style.setProperty('--progress', Math.min(100, progress / interval * 100) + '%');
}

function pauseTimer() {
  if (started) elapsed += performance.now() - started;
  started = 0;
  clearInterval(timer);
  timer = 0;
  updateProgress();
}

function resumeTimer() {
  if (started || !selected || activeGame || hovering || focused || touching || document.hidden || reducedMotion.matches) return;
  started = performance.now();
  timer = setInterval(() => {
    if (elapsed + performance.now() - started >= interval) {
      pauseTimer();
      slide = (slide + 1) % slideNames.length;
      renderSlide();
      resetTimer();
    } else updateProgress();
  }, 100);
}

function resetTimer() {
  pauseTimer();
  elapsed = 0;
  updateProgress();
  resumeTimer();
}

presentation.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && hoverDevice.matches) { hovering = true; pauseTimer(); }
});
presentation.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') { hovering = false; resumeTimer(); }
});
presentation.addEventListener('focusin', event => {
  focused = event.target.matches(':focus-visible');
  if (focused) pauseTimer();
  else resumeTimer();
});
presentation.addEventListener('focusout', event => {
  if (!presentation.contains(event.relatedTarget)) { focused = false; resumeTimer(); }
});
presentation.addEventListener('touchstart', () => { touching = true; pauseTimer(); }, { passive: true });
function finishTouch() { touching = false; resumeTimer(); }
presentation.addEventListener('touchend', finishTouch, { passive: true });
presentation.addEventListener('touchcancel', finishTouch, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTimer(); else resumeTimer(); });
reducedMotion.addEventListener('change', () => { pauseTimer(); resumeTimer(); });

function calculateGameSize(display, width, height) {
  const rw = Number(display?.referenceWidth);
  const rh = Number(display?.referenceHeight);
  if (!(rw > 0 && rh > 0 && width > 0 && height > 0)) return { width: 0, height: 0 };
  const maxW = Number(display.maxWidth) > 0 ? display.maxWidth / rw : Infinity;
  const maxH = Number(display.maxHeight) > 0 ? display.maxHeight / rh : Infinity;
  const scale = Math.min(width / rw, height / rh, maxW, maxH);
  return { width: rw * scale, height: rh * scale };
}

function scheduleGameResize() {
  if (resizeFrame) cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    const frame = stage.querySelector('iframe');
    if (!frame || !activeGame) return;
    const size = calculateGameSize(activeGame.display, stage.clientWidth, stage.clientHeight);
    if (size.width && size.height) {
      frame.style.width = size.width + 'px';
      frame.style.height = size.height + 'px';
    }
  });
}

function launchGame(game) {
  if (!game || activeGame) return;
  activeGame = game;
  pauseTimer();
  document.querySelector('#playing-title').textContent = game.name;
  loading.classList.remove('is-hidden');
  const frame = document.createElement('iframe');
  frame.title = game.name;
  frame.allow = 'fullscreen; gamepad; autoplay';
  frame.allowFullscreen = true;
  frame.addEventListener('load', () => loading.classList.add('is-hidden'), { once: true });
  frame.src = game.url;
  stage.append(frame);
  showcase.hidden = true;
  document.querySelector('.topbar').hidden = true;
  player.hidden = false;
  document.body.classList.add('is-playing');
  scheduleGameResize();
  document.querySelector('#back-button').focus();
}

function returnToCatalog() {
  if (!activeGame) return;
  stage.querySelector('iframe')?.remove();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  player.hidden = true;
  showcase.hidden = false;
  document.querySelector('.topbar').hidden = false;
  document.body.classList.remove('is-playing');
  activeGame = null;
  slide = 0;
  hovering = focused = touching = false;
  renderSlide();
  resetTimer();
  list.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
}

document.querySelector('#back-button').addEventListener('click', returnToCatalog);
fullscreen.addEventListener('click', () => {
  const message = document.querySelector('#player-message');
  const action = document.fullscreenElement ? document.exitFullscreen?.() : player.requestFullscreen?.();
  if (!action) { message.textContent = 'Полноэкранный режим недоступен в этом браузере.'; return; }
  action.then(() => { message.textContent = ''; scheduleGameResize(); })
    .catch(() => { message.textContent = 'Не удалось включить полноэкранный режим.'; });
});
document.addEventListener('fullscreenchange', () => {
  fullscreen.querySelector('.fullscreen-label').textContent = document.fullscreenElement ? 'Выйти из экрана' : 'Полный экран';
  scheduleGameResize();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeGame && !document.fullscreenElement) returnToCatalog();
});
if ('ResizeObserver' in window) new ResizeObserver(scheduleGameResize).observe(stage);
window.addEventListener('resize', scheduleGameResize);
window.addEventListener('orientationchange', scheduleGameResize);
window.visualViewport?.addEventListener('resize', scheduleGameResize);
renderList();
renderSlide();
resetTimer();
