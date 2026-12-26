const RESUME = 'TODO: docs/Jonathan_Ilori_Resume.pdf';

const COVERS = {
  gym: 'TODO: images/gym-cover.jpg',
  game: 'TODO: images/game-cover.jpg'
};

const PROJECTS = [
  {
    name: 'Orrery',
    category: 'GitHub analytics',
    description: 'Keep the GitHub traffic history that GitHub deletes after 14 days. It has daily views and clones for every repo, hourly checks for new and lost followers and stars, and alerts in the app or by email.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
    result: 'Covered by 413 automated tests for sign-in, traffic history, follower and star checks, and email alerts.',
    github: 'https://github.com/lorriscdz/orrery'
  },
  {
    name: 'Cinemax',
    category: 'Movie reviews',
    description: 'Browse and review 300 movies from TMDB. It has live search, genre filters, member reviews, admin tools and email-confirmed accounts.',
    stack: ['C#', 'ASP.NET Core MVC', 'EF Core', 'SQLite'],
    result: 'Covered by 61 automated MSTest tests for permissions, request security, email flows and the TMDB client.',
    github: 'https://github.com/lorriscdz/Cinemax'
  },
  {
    name: 'Wordloom',
    category: 'Vocabulary learning',
    description: 'Save words you don’t know, practise them with active recall and review them over time.',
    stack: ['JavaScript', 'Node.js', 'MySQL'],
    result: '15+ features, including flashcards, quizzes, AI sentence feedback and AI stories, backed by 28 automated tests that run on every push through GitHub Actions.',
    github: 'https://github.com/lorriscdz/Wordloom'
  }
];

const CERTIFICATE_GROUPS = {
  education: 'Education',
  training: 'Training & Professional Development'
};

const CERTIFICATES = [
  {
    group: 'education',
    title: 'Computer Programming diploma',
    issuer: 'Georgian College',
    year: '2026',
    done: true,
    note: 'With honours. Dean’s List twice.',
    url: 'TODO: link to the diploma',
    image: 'TODO: picture of the diploma'
  },
  {
    group: 'training',
    title: 'Software Engineering for Web Developers',
    issuer: 'IBM',
    year: '',
    done: false,
    note: 'Doing it now.',
    url: '',
    image: ''
  },
  {
    group: 'training',
    title: 'AI Fundamentals',
    issuer: 'Google on Coursera',
    year: '2026',
    done: true,
    note: '',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'Pandas with Python',
    issuer: 'EDUCBA on Coursera',
    year: '2026',
    done: true,
    note: 'One of my data analytics courses.',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'Web Design with WordPress',
    issuer: 'Training',
    year: '2023',
    done: true,
    note: '',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'UI/UX Design',
    issuer: 'Great Learning',
    year: '2022',
    done: true,
    note: 'Earlier training.',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'Java Programming',
    issuer: 'Great Learning',
    year: '2022',
    done: true,
    note: 'Earlier training.',
    url: 'TODO: link',
    image: 'TODO: picture'
  }
];

const SPRITES = {
  bug: {
    color: 'var(--accent)',
    frames: [
      ['..x..x..', '.xxxxxx.', 'xxoxxoxx', '.xxxxxx.', 'x.x..x.x'],
      ['..x..x..', '.xxxxxx.', 'xxoxxoxx', '.xxxxxx.', '.x.xx.x.']
    ]
  },
  slime: {
    color: 'var(--sage)',
    frames: [
      ['...xx...', '..xxxx..', '.xoxxox.', 'xxxxxxxx', 'xxxxxxxx'],
      ['........', '..xxxx..', '.xxxxxx.', 'xoxxxxox', 'xxxxxxxx']
    ]
  },
  robot: {
    color: 'var(--dust)',
    frames: [
      ['...x....', '.xxxxxx.', '.xoxxox.', '.xxxxxx.', '.x....x.'],
      ['....x...', '.xxxxxx.', '.xoxxox.', '.xxxxxx.', '..x..x..']
    ]
  }
};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const prefersDark = matchMedia('(prefers-color-scheme: dark)');

const select = (selector) => document.querySelector(selector);
const selectAll = (selector) => [...document.querySelectorAll(selector)];

const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);

const isReady = (value) => Boolean(value) && !value.startsWith('TODO:');
const whenReady = (value, render) => (isReady(value) ? render(escapeHtml(value)) : '');

function renderResume() {
  if (!isReady(RESUME)) return;
  const link = select('#resume');
  link.href = RESUME;
  link.download = '';
  link.hidden = false;
}

function renderCovers() {
  Object.entries(COVERS).filter(([, src]) => isReady(src)).forEach(([name, src]) => {
    const cover = new Image();
    cover.className = 'door__cover';
    cover.alt = '';
    cover.src = src;
    select(`.door--${name} .door__art`).replaceWith(cover);
  });
}

function renderProjects() {
  select('#project-list').innerHTML = PROJECTS.map((project) => `
    <li class="project reveal">
      <div>
        <p class="project__category mono">${escapeHtml(project.category)}</p>
        <h3 class="project__title">${escapeHtml(project.name)}</h3>
        <ul class="project__stack" aria-label="Built with">${project.stack.map((name) => `<li class="tag">${escapeHtml(name)}</li>`).join('')}</ul>
      </div>
      <div>
        <p>${escapeHtml(project.description)}</p>
        ${whenReady(project.result, (result) => `<p class="project__result">${result}</p>`)}
      </div>
      <a class="project__link" href="${escapeHtml(project.github)}" target="_blank" rel="noopener" aria-label="${escapeHtml(project.name)} on GitHub">
        <svg class="project__icon" viewBox="0 0 16 16" aria-hidden="true"><use href="#icon-github"/></svg>GitHub
      </a>
    </li>`).join('');
}

function certificateCard(certificate) {
  const meta = [certificate.issuer, certificate.year].filter(isReady).map(escapeHtml).join(' · ');
  const doneText = isReady(certificate.year) ? `Completed ${escapeHtml(certificate.year)}` : 'Completed';
  const icon = '<svg class="cert__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/></svg>';
  const title = escapeHtml(certificate.title);
  const proof = [certificate.url, certificate.image].find(isReady);

  return `
    <li class="cert-group__item">
      <article class="cert">
        <div class="cert__body">
          <div class="cert__badge">${whenReady(certificate.image, (src) => `<img class="cert__image" src="${src}" alt="${title} certificate">`) || icon}</div>
          <div>
            ${meta && `<p class="cert__meta mono">${meta}</p>`}
            <h4 class="cert__title">${title}</h4>
            ${whenReady(certificate.note, (note) => `<p class="cert__note">${note}</p>`)}
          </div>
          <div class="cert__foot">
            <span class="cert__state cert__state--${certificate.done ? 'done' : 'now'}">${certificate.done ? doneText : 'In progress'}</span>
            ${whenReady(proof, (url) => `<a class="chip" href="${url}" target="_blank" rel="noopener" aria-label="View ${title} certificate">View ↗</a>`)}
          </div>
        </div>
      </article>
    </li>`;
}

function renderCertificates() {
  const ready = CERTIFICATES.filter((certificate) => isReady(certificate.title));
  select('#certificate-groups').innerHTML = Object.entries(CERTIFICATE_GROUPS).map(([group, name]) => {
    const certificates = ready.filter((certificate) => certificate.group === group);
    if (!certificates.length) return '';
    return `
      <div class="cert-group reveal">
        <div class="cert-group__head">
          <h3 class="cert-group__title">${escapeHtml(name)}</h3>
          <span class="cert-group__count" aria-hidden="true">${certificates.length}</span>
          <div class="cert-group__controls" hidden>
            <button class="cert-group__button" type="button" data-direction="-1" aria-label="Previous certificates">←</button>
            <button class="cert-group__button" type="button" data-direction="1" aria-label="Next certificates">→</button>
          </div>
        </div>
        <div class="cert-group__scroller" role="region" aria-label="${escapeHtml(name)} certificates">
          <ul class="cert-group__list">${certificates.map(certificateCard).join('')}</ul>
        </div>
      </div>`;
  }).join('');
}

function setupCertificateScroll() {
  selectAll('.cert-group').forEach((group) => {
    const scroller = group.querySelector('.cert-group__scroller');
    const controls = group.querySelector('.cert-group__controls');
    const buttons = [...controls.children];

    const update = () => {
      const hiddenWidth = scroller.scrollWidth - scroller.clientWidth;
      const canScroll = hiddenWidth > 1;
      controls.hidden = !canScroll;
      if (canScroll) scroller.tabIndex = 0;
      else scroller.removeAttribute('tabindex');
      buttons[0].setAttribute('aria-disabled', String(scroller.scrollLeft <= 1));
      buttons[1].setAttribute('aria-disabled', String(scroller.scrollLeft >= hiddenWidth - 1));
    };

    controls.addEventListener('click', (event) => {
      const button = event.target.closest('.cert-group__button');
      if (!button) return;
      scroller.scrollBy({
        left: Number(button.dataset.direction) * scroller.clientWidth * 0.8,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
    });
    scroller.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(scroller);
    update();
  });
}

function critterFrame(rows, color) {
  return rows.flatMap((row, y) => [...row].map((pixel, x) => {
    if (pixel === '.') return '';
    return `<rect x="${x}" y="${y}" width="1" height="1" fill="${pixel === 'o' ? 'var(--bg)' : color}"/>`;
  })).join('');
}

function setupCritters() {
  const walkOnScreen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('critter--live', entry.isIntersecting));
  }, { rootMargin: '40px 0px' });

  selectAll('.critter').forEach((critter) => {
    const { color, frames } = SPRITES[critter.dataset.sprite];
    critter.innerHTML = `
      <div class="critter__body">
        <svg class="critter__svg" viewBox="0 0 8 5" preserveAspectRatio="none">
          <g class="critter__frame">${critterFrame(frames[0], color)}</g>
          <g class="critter__frame critter__frame--second">${critterFrame(frames[1], color)}</g>
        </svg>
      </div>`;
    const body = critter.querySelector('.critter__body');
    const sprite = critter.querySelector('.critter__svg');
    body.addEventListener('click', () => {
      if (!reducedMotion.matches) sprite.classList.add('critter__svg--jump');
    });
    sprite.addEventListener('animationend', () => sprite.classList.remove('critter__svg--jump'));
    walkOnScreen.observe(critter);
  });
}

function setupTheme() {
  const toggle = select('#theme-toggle');
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : prefersDark.matches);
  const updateLabel = () => toggle.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');

  toggle.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    updateLabel();
    try {
      localStorage.setItem('theme', theme);
    } catch {
      console.warn('Theme choice could not be saved');
    }
  });
  prefersDark.addEventListener('change', updateLabel);
  updateLabel();
}

function setupReveal() {
  const revealOnce = new IntersectionObserver((entries, observer) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.add('reveal--in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  root.classList.add('js');
  selectAll('.reveal').forEach((element) => revealOnce.observe(element));
}

function setupCurrentSection() {
  const links = selectAll('.nav__link');
  const trackSection = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      links.forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  selectAll('main > section').forEach((section) => trackSection.observe(section));
}

function reportVisit() {
  if (location.hostname !== 'jonathanilori.com') return;
  try {
    if (new URLSearchParams(location.search).has('me')) localStorage.setItem('skip-visits', 'yes');
    if (localStorage.getItem('skip-visits') || sessionStorage.getItem('visit-sent')) return;
    const source = document.referrer ? new URL(document.referrer).hostname : '';
    if (navigator.sendBeacon('/api/visit', source)) sessionStorage.setItem('visit-sent', 'yes');
  } catch {
    console.warn('Visit could not be counted');
  }
}

renderResume();
renderCovers();
renderProjects();
renderCertificates();
setupCertificateScroll();
setupCritters();
setupTheme();
setupReveal();
setupCurrentSection();
reportVisit();
