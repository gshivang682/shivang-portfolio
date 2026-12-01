"use strict";

// Navigation and scroll effects
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

function observeReveals(root = document) {
  root.querySelectorAll('.reveal').forEach(element => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add('visible');
  });
}
observeReveals();

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav a').forEach(link => link.classList.toggle(
          'active', link.getAttribute('href') === `#${entry.target.id}`
        ));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// The latest index.html uses contact-github, while older versions used github-link.
const githubLink = document.getElementById('contact-github') || document.getElementById('github-link');
if (githubLink) {
  githubLink.addEventListener('click', event => {
    if (githubLink.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Add your personal GitHub URL to index.html before publishing.');
    }
  });
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

async function fetchPortfolio() {
  const response = await fetch('data/portfolio.json', { cache: 'no-store' });
  if (!response.ok) throw new Error(`portfolio.json returned HTTP ${response.status}`);
  return response.json();
}

const skillIcons = {
  performance: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>`,
  observability: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 7 3 3m4 0 3-3m-7 7-3 3m7-3 3 3"/></svg>`,
  api: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9 4 12l4 3m8-6 4 3-4 3M14 5l-4 14"/></svg>`
};

const projectIcons = {
  utility: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 7 9 12l5 5M5 5h14v14H5z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m16 16 5 5M8 11h6m-3-3v6"/></svg>`,
  pipeline: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h5a4 4 0 0 1 4 4v5M15 18h-5a4 4 0 0 1-4-4V9"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/></svg>`,
  monitor: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8m-4-4v4"/></svg>`,
  agents: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="19" cy="16" r="2"/><path d="M12 6v3m-5.3 5 2.7-1.2m7.9 1.2-2.7-1.2"/></svg>`
};

const recognitionIcons = {
  trophy: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v5a4 4 0 0 1-8 0V3Z"/><path d="M8 5H4v2a4 4 0 0 0 5 4m7-6h4v2a4 4 0 0 1-5 4M12 12v5m-4 4h8m-6-4h4"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3Z"/></svg>`,
  medal: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="m9 13-2 8 5-3 5 3-2-8"/></svg>`,
  quality: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>`,
  award: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 7v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V7l-7-4Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  target: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>`
};

function safeCertificateURL(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : '';
  } catch { return ''; }
}

function loadSkills(data) {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  if (!Array.isArray(data.skills)) throw new Error('Missing skills array');
  grid.innerHTML = data.skills.map(skill => `
    <article class="skill-card reveal visible">
      <div class="svg-icon">${skillIcons[skill.icon] || skillIcons.api}</div>
      <h3>${escapeHTML(skill.title)}</h3>
      <p>${escapeHTML(skill.description)}</p>
      <div class="tags">${(skill.technologies || []).map(t => `<span>${escapeHTML(t)}</span>`).join('')}</div>
    </article>`).join('');
}

function loadProjects(data) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  if (!Array.isArray(data.projects)) throw new Error('Missing projects array');
  grid.innerHTML = data.projects.map(project => `
    <article class="project-card ${project.featured ? 'featured' : ''} ${project.status === 'Planned' ? 'upcoming' : ''} reveal visible">
      <div class="project-number">${escapeHTML(project.number)}</div>
      <div class="project-icon">${projectIcons[project.icon] || ''}</div>
      <p class="project-type">${escapeHTML(project.type)}</p>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      ${project.impact ? `<div class="impact"><strong>${escapeHTML(project.impact.value)}</strong><span>${escapeHTML(project.impact.label)}</span></div>` : ''}
      <div class="tags">${(project.technologies || []).map(t => `<span>${escapeHTML(t)}</span>`).join('')}</div>
    </article>`).join('');
}

function loadRecognitionAndCertifications(data) {
  const awards = document.getElementById('recognition-list');
  const credentials = document.getElementById('credential-list');
  const count = document.getElementById('credential-count');
  if (!awards || !credentials) return;
  if (!Array.isArray(data.recognition) || !Array.isArray(data.certifications)) {
    throw new Error('Missing recognition or certifications array');
  }
  awards.innerHTML = data.recognition.map(item => `
    <div class="award">
      <span class="award-icon">${recognitionIcons[item.icon] || recognitionIcons.award}</span>
      <span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.subtitle)}</small></span>
    </div>`).join('');
  credentials.innerHTML = data.certifications.map(cert => {
    const url = safeCertificateURL(cert.url);
    const content = `<span class="credential-badge">${escapeHTML(cert.issuerCode)}</span>
      <span class="credential-copy"><strong>${escapeHTML(cert.name)}</strong><small>${escapeHTML(cert.issuer)}</small></span>
      <span class="credential-arrow" aria-hidden="true">↗</span>`;
    return url
      ? `<a class="credential" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : `<div class="credential">${content}</div>`;
  }).join('');
  if (count) count.textContent = `${data.certifications.length} credential${data.certifications.length === 1 ? '' : 's'}`;
}

// Experience is optional: if the JSON or container is absent, existing static HTML stays intact.
function loadExperience(data) {
  const timeline = document.getElementById('experience-timeline');
  if (!timeline || !Array.isArray(data.experience)) return;
  timeline.innerHTML = data.experience.map(job => `
    <article class="timeline-item reveal visible">
      <div class="timeline-date">${escapeHTML(job.startDate)} — ${escapeHTML(job.endDate)}</div>
      <div class="timeline-body">
        <p class="company">${escapeHTML(job.company)} · ${escapeHTML(job.location)}</p>
        <h3>${escapeHTML(job.role)}</h3>
        <ul>${(job.highlights || []).map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
}

// Small matching outline icons for the six navigation destinations.
const navigationIcons = {
  '#about': '<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  '#skills': '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
  '#experience': '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  '#projects': '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
  '#recognition': '<path d="M8 3h8v5a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 5 4m7-6h4v2a4 4 0 0 1-5 4M12 12v5m-4 4h8"/>',
  '#contact': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
};
function addNavigationIcon(link) {
  if (link.querySelector('.nav-icon')) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'nav-icon');
  // SVG fragments come only from the fixed internal icon map, never JSON.
  svg.innerHTML = navigationIcons[link.getAttribute('href')] || '<circle cx="12" cy="12" r="7"/>';
  link.prepend(svg);
}

// Phase 6: all remaining public profile, hero, about, navigation and metadata.
function setText(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === 'string' && value.trim()) element.textContent = value;
}

function loadProfileAndContact(data) {
  const profile = data.profile || {};
  const contact = data.contact || {};
  const site = data.site || {};
  const about = data.about || {};

  // Hero headline and name; preserve the original h1, spans and CSS.
  setText('hero-title-line1', profile.heroTitleLine1);
  setText('hero-title-line2', profile.heroTitleLine2);
  setText('brand-mark', profile.shortName);
  if (profile.name) setText('brand-name', profile.name.toUpperCase().replace(/\s+/g, '.'));
  setText('hero-status', profile.statusText);

  const intro = document.getElementById('hero-intro');
  if (intro && profile.name && profile.summary) {
    intro.replaceChildren();
    intro.append('I’m ');
    const strong = document.createElement('strong');
    strong.textContent = profile.name;
    intro.append(strong, `, a ${profile.summary}`);
  }

  // Statistics: preserve the original .quick-stats li > strong/span styling.
  const stats = document.getElementById('hero-stats');
  if (stats && Array.isArray(data.statistics)) {
    stats.replaceChildren();
    for (const item of data.statistics) {
      const li = document.createElement('li');
      const value = document.createElement('strong');
      const label = document.createElement('span');
      value.textContent = String(item.value ?? '');
      label.textContent = String(item.label ?? '');
      li.append(value, label);
      stats.append(li);
    }
  }

  // Image path is restricted to local images under assets/.
  const photo = document.getElementById('profile-photo');
  if (photo && typeof profile.profileImage === 'string' &&
      /^assets\/[a-zA-Z0-9_./-]+\.(png|jpe?g|webp)$/i.test(profile.profileImage) &&
      !profile.profileImage.includes('..')) {
    photo.src = profile.profileImage;
  }
  if (profile.hud) {
    setText('hud-subtitle-line1', profile.hud.subtitleLine1);
    setText('hud-subtitle-line2', profile.hud.subtitleLine2);
    if (Array.isArray(profile.hud.labels)) {
      profile.hud.labels.slice(0, 3).forEach((label, i) => setText(`hud-label-${i + 1}`, String(label)));
    }
  }

  // About section: same .glass-card, .principles and reveal classes.
  const aboutDescription = document.getElementById('about-description');
  if (aboutDescription && Array.isArray(about.paragraphs)) {
    aboutDescription.replaceChildren();
    for (const paragraph of about.paragraphs) {
      const p = document.createElement('p');
      p.textContent = String(paragraph);
      aboutDescription.append(p);
    }
  }
  const principles = document.getElementById('about-principles');
  if (principles && Array.isArray(about.principles)) {
    principles.replaceChildren();
    for (const item of about.principles) {
      const card = document.createElement('div');
      const number = document.createElement('span');
      const heading = document.createElement('h3');
      const description = document.createElement('p');
      number.textContent = String(item.number ?? '');
      heading.textContent = String(item.title ?? '');
      description.textContent = String(item.description ?? '');
      card.append(number, heading, description);
      principles.append(card);
    }
  }

  // Navigation: only allow links to IDs present on this page.
  const navigation = document.getElementById('main-navigation');
  if (navigation && Array.isArray(site.navigation)) {
    navigation.replaceChildren();
    for (const item of site.navigation) {
      if (typeof item.target !== 'string' || !/^#[A-Za-z][\w-]*$/.test(item.target)) continue;
      if (!document.getElementById(item.target.slice(1))) continue;
      const a = document.createElement('a');
      a.href = item.target;
      a.textContent = String(item.label ?? '');
      addNavigationIcon(a);
      navigation.append(a);
    }
    // Rebind mobile close behavior to the freshly created navigation links.
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navigation.classList.remove('open');
      const toggle = document.querySelector('.menu-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  if (typeof site.title === 'string' && site.title.trim()) document.title = site.title;
  const meta = document.getElementById('site-description');
  if (meta && typeof site.description === 'string') meta.content = site.description;

  setText('contact-heading', contact.heading);
  setText('contact-description', contact.description);
  for (const [id, item, kind] of [
    ['contact-email', contact.email, 'email'],
    ['contact-linkedin', contact.linkedin, 'web'],
    ['contact-github', contact.github, 'web']
  ]) {
    const link = document.getElementById(id);
    if (!link || !item || typeof item.url !== 'string' || !item.url.trim()) continue;
    const value = item.url.trim();
    if (kind === 'email') {
      if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(value)) link.href = value;
    } else {
      const url = safeCertificateURL(value);
      if (url) link.href = url;
    }
  }
}

// One JSON request; each section handles its own error so one failure cannot hide the others.
async function initializePortfolio() {
  try {
    const data = await fetchPortfolio();
    for (const [name, render] of [
      ['Skills', loadSkills],
      ['Projects', loadProjects],
      ['Recognition and Certifications', loadRecognitionAndCertifications],
      ['Experience', loadExperience],
      ['Profile and Contact', loadProfileAndContact]
    ]) {
      try { render(data); console.log(`${name} loaded`); }
      catch (error) { console.error(`${name} failed:`, error); }
    }
  } catch (error) {
    console.error('Unable to load portfolio data:', error);
    for (const id of ['skills-grid', 'projects-grid', 'recognition-list', 'credential-list']) {
      const el = document.getElementById(id);
      if (el) el.textContent = 'Content unavailable. Check the browser console and portfolio.json.';
    }
  }
}
document.querySelectorAll('.nav a').forEach(addNavigationIcon);
initializePortfolio();
