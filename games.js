// Add projects here. All paths are relative to the portal root.
const games = [
  {
    id: 'farm',
    name: 'Farm Game',
    category: 'Simulation',
    description: 'Уютная ферма, где можно выращивать растения и собирать урожай.',
    image: './assets/farm.svg',
    imageAlt: 'Ферма среди холмов на закате',
    url: './games/farm/',
    display: { referenceWidth: 960, referenceHeight: 600, maxWidth: null, maxHeight: null, fitMode: 'contain' },
    overview: { buttonLabel: 'Play' },
    gameplay: {
      description: 'Собирайте урожай на грядках и наблюдайте, как растёт счётчик.',
      mechanics: ['Нажатие на грядку собирает урожай', 'Счётчик показывает количество сборов']
    },
    technical: { engine: 'HTML5 demo', language: 'JavaScript', technologies: ['HTML', 'CSS', 'Vanilla JavaScript'] }
  },
  {
    id: 'hexa-sort',
    name: 'Hexa Sort',
    category: 'Puzzle',
    description: 'Головоломка с цветными шестиугольниками. Собирайте совпадения и освобождайте игровое поле.',
    image: './assets/hexa-sort.svg',
    imageAlt: 'Стопки цветных шестиугольников',
    url: './games/hexa-sort/',
    display: { referenceWidth: 1080, referenceHeight: 1920, maxWidth: null, maxHeight: null, fitMode: 'contain' },
    overview: { buttonLabel: 'Play' },
    gameplay: {
      description: 'Перемещайте цветные элементы, чтобы собирать совпадения и освобождать место на поле.',
      mechanics: ['Перемещение элементов', 'Группировка по цвету', 'Управление свободным пространством']
    },
    technical: { engine: 'Unity WebGL', language: 'C#', technologies: ['Unity', 'WebGL'] }
  }
];
