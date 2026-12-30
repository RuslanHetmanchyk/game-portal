const resume = document.querySelector('#resume');

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(item, className = 'resume-link') {
  const node = make('a', className, item.label);
  node.href = item.url;
  return node;
}

function section(title, subtitle) {
  const node = make('section', 'resume-section');
  const header = make('div', 'resume-section-heading');
  header.append(make('p', 'eyebrow', subtitle), make('h2', '', title));
  node.append(header);
  return node;
}

const hero = make('section', 'profile-hero');
const heroCopy = make('div', 'profile-copy');
heroCopy.append(
  make('p', 'category-label', profile.title),
  make('h1', '', profile.name),
  make('p', 'profile-location', profile.location),
  make('p', 'profile-intro', profile.intro)
);
const actions = make('div', 'profile-actions');
if (profile.cv) actions.append(link({ label: 'View CV ↗', url: profile.cv }, 'profile-primary'));
if (profile.github) actions.append(link({ label: 'GitHub ↗', url: profile.github }, 'outline-button'));
heroCopy.append(actions);
const contact = make('div', 'profile-contact');
contact.append(make('h2', '', 'Contacts'));
const contactLinks = make('div', 'contact-links');
profile.contacts.forEach(item => contactLinks.append(link(item)));
contact.append(contactLinks);
hero.append(heroCopy, contact);
resume.append(hero);

if (profile.achievements.length) {
  const achievements = section('Key achievements', 'Impact');
  const grid = make('div', 'impact-grid');
  profile.achievements.forEach(item => {
    const card = make('article', 'impact-card');
    card.append(make('strong', '', item.value), make('p', '', item.label));
    grid.append(card);
  });
  achievements.append(grid);
  resume.append(achievements);
}

if (profile.experience.length) {
  const experience = section('Professional experience', 'Career');
  const timeline = make('div', 'experience-list');
  profile.experience.forEach(item => {
    const card = make('article', 'experience-card');
    const heading = make('div', 'experience-heading');
    const title = make('div');
    title.append(make('h3', '', item.company), make('p', 'role-label', item.role));
    heading.append(title, make('span', 'period', item.period));
    card.append(heading);
    if (item.summary) card.append(make('p', 'experience-summary', item.summary));
    const bullets = make('ul', 'experience-highlights');
    item.highlights.forEach(text => bullets.append(make('li', '', text)));
    card.append(bullets);
    if (item.links?.length) {
      const links = make('div', 'detail-links');
      item.links.forEach(item => links.append(link(item)));
      card.append(links);
    }
    timeline.append(card);
  });
  experience.append(timeline);
  resume.append(experience);
}

if (profile.skills.length) {
  const skills = section('Technical skills', 'Toolkit');
  const grid = make('div', 'skills-grid');
  profile.skills.forEach(item => {
    const card = make('article', 'skill-card');
    card.append(make('h3', '', item.title), make('p', '', item.items));
    grid.append(card);
  });
  skills.append(grid);
  resume.append(skills);
}

if (profile.openSource.length) {
  const openSource = section('Open source', 'Libraries');
  const grid = make('div', 'source-grid');
  profile.openSource.forEach(item => {
    const card = make('article', 'source-card');
    card.append(make('h3', '', item.title), make('p', '', item.description));
    const links = make('div', 'detail-links');
    item.links.forEach(item => links.append(link(item)));
    card.append(links);
    grid.append(card);
  });
  openSource.append(grid);
  resume.append(openSource);
}
