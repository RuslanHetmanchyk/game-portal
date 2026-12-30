// Generate a static About Me page so it works without browser JavaScript.
const fs = require('node:fs');
const vm = require('node:vm');
const profile = vm.runInNewContext(fs.readFileSync('profile.js', 'utf8') + '\n;profile');

function escape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}
function link(item, className = 'resume-link') {
  return '<a class="' + className + '" href="' + escape(item.url) + '">' + escape(item.label) + '</a>';
}
function section(title, subtitle, body) {
  return '<section class="resume-section"><div class="resume-section-heading"><p class="eyebrow">' +
    escape(subtitle) + '</p><h2>' + escape(title) + '</h2></div>' + body + '</section>';
}
const actions = [
  profile.cv && link({ label: 'View CV ↗', url: profile.cv }, 'profile-primary'),
  profile.github && link({ label: 'GitHub ↗', url: profile.github }, 'outline-button')
].filter(Boolean).join('');
const hero = '<section class="profile-hero"><div class="profile-copy">' +
  '<p class="category-label">' + escape(profile.title) + '</p><h1>' + escape(profile.name) + '</h1>' +
  '<p class="profile-location">' + escape(profile.location) + '</p><p class="profile-intro">' + escape(profile.intro) + '</p>' +
  '<div class="profile-actions">' + actions + '</div></div><div class="profile-contact"><h2>Contacts</h2>' +
  '<div class="contact-links">' + profile.contacts.map(item => link(item)).join('') + '</div></div></section>';
const achievements = section('Key achievements', 'Impact', '<div class="impact-grid">' +
  profile.achievements.map(item => '<article class="impact-card"><strong>' + escape(item.value) +
    '</strong><p>' + escape(item.label) + '</p></article>').join('') + '</div>');
const experience = section('Professional experience', 'Career', '<div class="experience-list">' +
  profile.experience.map(item => '<article class="experience-card"><div class="experience-heading"><div><h3>' +
    escape(item.company) + '</h3><p class="role-label">' + escape(item.role) + '</p></div><span class="period">' +
    escape(item.period) + '</span></div>' + (item.summary ? '<p class="experience-summary">' + escape(item.summary) + '</p>' : '') +
    '<ul class="experience-highlights">' + item.highlights.map(text => '<li>' + escape(text) + '</li>').join('') + '</ul>' +
    (item.links?.length ? '<div class="detail-links">' + item.links.map(item => link(item)).join('') + '</div>' : '') +
    '</article>').join('') + '</div>');
const skills = section('Technical skills', 'Toolkit', '<div class="skills-grid">' +
  profile.skills.map(item => '<article class="skill-card"><h3>' + escape(item.title) + '</h3><p>' +
    escape(item.items) + '</p></article>').join('') + '</div>');
const sources = section('Open source', 'Libraries', '<div class="source-grid">' +
  profile.openSource.map(item => '<article class="source-card"><h3>' + escape(item.title) + '</h3><p>' +
    escape(item.description) + '</p><div class="detail-links">' + item.links.map(item => link(item)).join('') +
    '</div></article>').join('') + '</div>');
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#171A19">
  <title>About Me — ${escape(profile.name)} | PLAYROOM</title>
  <link rel="stylesheet" href="./styles.css">
  <link rel="stylesheet" href="./about.css">
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="./" aria-label="PLAYROOM home"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 5.5v13l11-6.5z" fill="currentColor"/></svg></span><span>PLAYROOM<span class="brand-dot">.</span></span></a>
      <nav class="navigation" aria-label="Main navigation">
        <a href="./">Games</a>
        <a href="./about.html?v=2" aria-current="page">About Me</a>
      </nav>
    </div>
  </header>
  <main class="about-page resume-page" id="resume">
    ${[hero, achievements, experience, skills, sources].join('\n    ')}
  </main>
</body>
</html>
`;
fs.writeFileSync('about.html', html, 'utf8');
