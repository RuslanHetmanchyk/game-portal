// Add a game by adding an object here and placing its launch page under games/.
const games = [
  { id: 'farm', name: 'Farm Game', category: 'CASUAL · SIMULATION', description: 'Немного солнца, свежий урожай и своя уютная ферма. Загляни на минутку — останься на весь сезон.', image: './assets/farm.svg', url: './games/farm/', imageAlt: 'Иллюстрация фермы на закате' },
  { id: 'hexa-sort', name: 'Hexa Sort', category: 'PUZZLE · STRATEGY', description: 'Собирай цветные шестиугольники в стопки, находи совпадения и освобождай игровое поле.', image: './assets/hexa-sort.svg', url: './games/hexa-sort/', imageAlt: 'Цветные шестиугольники' }
];

const grid = document.querySelector('#game-grid');
const player = document.querySelector('#player');
const stage = document.querySelector('#game-stage');
const loading = document.querySelector('#loading');
const playingTitle = document.querySelector('#playing-title');
let activeGame = null;

function renderGames() {
  document.querySelector('#game-count').textContent = String(games.length).padStart(2, '0');
  grid.innerHTML = games.map((game, index) => `
    <article class="game-card">
      <div class="card-art"><img src="${game.image}" alt="${game.imageAlt}" loading="lazy"><span class="card-index">${String(index + 1).padStart(2, '0')}</span></div>
      <div class="card-body"><div class="card-meta"><span class="game-category">${game.category}</span></div>
        <h3 class="game-name">${game.name}</h3><p class="game-description">${game.description}</p>
        <button class="play-button" type="button" data-game="${game.id}">ЗАПУСТИТЬ ИГРУ <span>↗</span></button>
      </div>
    </article>`).join('');
}

function launchGame(game) {
  if (!game) return;
  activeGame = game;
  playingTitle.textContent = game.name.toUpperCase();
  loading.classList.remove('is-hidden');
  // A fresh iframe is created for each launch so game state is reset on return.
  const frame = document.createElement('iframe');
  frame.title = game.name;
  frame.allow = 'fullscreen; gamepad; autoplay';
  frame.allowFullscreen = true;
  frame.addEventListener('load', () => loading.classList.add('is-hidden'), { once: true });
  frame.src = game.url;
  stage.append(frame);
  player.hidden = false;
  document.body.classList.add('is-playing');
}

function returnToCatalog() {
  const frame = stage.querySelector('iframe');
  if (frame) frame.remove();
  player.hidden = true;
  document.body.classList.remove('is-playing');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  activeGame = null;
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-game]');
  if (button) launchGame(games.find(game => game.id === button.dataset.game));
});
document.querySelector('#back-button').addEventListener('click', returnToCatalog);
document.querySelector('#fullscreen-button').addEventListener('click', () => {
  const target = stage.querySelector('iframe') || stage;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else target.requestFullscreen?.().catch(() => {});
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !player.hidden && !document.fullscreenElement) returnToCatalog(); });
renderGames();
