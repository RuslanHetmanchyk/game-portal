const container = document.querySelector('#about-content');
document.querySelector('#profile-intro').textContent = profile.intro || '';

function section(title, items, links = false) {
  const card = document.createElement('section');
  card.className = 'about-card';
  const heading = document.createElement('h2');
  heading.textContent = title;
  card.append(heading);
  if (!items.length) {
    const empty = document.createElement('p');
    empty.textContent = 'Пока не указано.';
    card.append(empty);
  } else {
    const list = document.createElement('ul');
    items.forEach(item => {
      const row = document.createElement('li');
      if (links && item.url) {
        const link = document.createElement('a');
        link.href = item.url;
        link.textContent = item.label;
        row.append(link);
      } else row.textContent = typeof item === 'string' ? item : item.label;
      list.append(row);
    });
    card.append(list);
  }
  container.append(card);
}

section('Опыт разработки', profile.experience);
section('Компетенции', profile.skills);
section('Технологии', profile.technologies);
section('Интересные проекты', profile.projects.length ? profile.projects : games.map(game => game.name), true);
section('Open-source проекты', profile.openSource, true);
section('GitHub', profile.github ? [{ label: profile.githubLabel || 'GitHub', url: profile.github }] : [], true);
section('Профессиональные контакты', profile.contacts, true);
section('CV', profile.cv ? [{ label: 'Открыть CV', url: profile.cv }] : [], true);
