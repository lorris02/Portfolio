const PHOTO = 'TODO: images/me.jpg';

const RESUME = 'TODO: docs/Jonathan_Ilori_Resume.pdf';

const COVERS = {
  gym: 'TODO: images/gym-cover.jpg',
  game: 'TODO: images/game-cover.jpg'
};

const PROJECTS = [
  {
    name: 'Cinemax',
    description: 'A movie review site with 300 movies from TMDB. It has live search, genre filters, member reviews, admin tools and email-confirmed accounts.',
    stack: ['C#', 'ASP.NET Core MVC', 'EF Core', 'SQLite'],
    result: 'TODO: one real result, like users, speed or tests passing',
    github: 'https://github.com/lorris02/Cinemax'
  },
  {
    name: 'Wordloom',
    description: 'A vocabulary app. You save words you don’t know, practise them with active recall and review them over time.',
    stack: ['JavaScript', 'Node.js', 'MySQL'],
    result: 'TODO: one real result, like users, speed or tests passing',
    github: 'https://github.com/lorris02/Wordloom'
  },
  {
    name: 'TriggerLog',
    description: 'A food and symptom journal. You log meals, rate your symptoms and search your history. It has light and dark themes.',
    stack: ['Node.js', 'Express', 'Handlebars', 'MongoDB'],
    result: 'TODO: one real result, like users, speed or tests passing',
    github: 'https://github.com/lorris02/Triggerlog'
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
    title: 'TODO: data analytics certificate name',
    issuer: 'TODO: issuer',
    year: 'TODO: year',
    done: true,
    note: 'One of my data analytics courses.',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'Web Design and WordPress',
    issuer: 'TODO: issuer',
    year: '2023',
    done: true,
    note: 'Earlier training.',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'UI/UX Design',
    issuer: 'TODO: issuer',
    year: '2022',
    done: true,
    note: 'Earlier training.',
    url: 'TODO: link',
    image: 'TODO: picture'
  },
  {
    group: 'training',
    title: 'Java Programming',
    issuer: 'TODO: issuer',
    year: '2022',
    done: true,
    note: 'Earlier training.',
    url: 'TODO: link',
    image: 'TODO: picture'
  }
];

const GYM_CLIPS = [
  { src: 'TODO: clips/gym-1.mp4', title: 'TODO: session title', note: 'TODO: the lift or the workout' },
  { src: 'TODO: clips/gym-2.mp4', title: 'TODO: session title', note: 'TODO: the lift or the workout' },
  { src: 'TODO: clips/gym-3.mp4', title: 'TODO: session title', note: 'TODO: the lift or the workout' },
  { src: 'TODO: clips/gym-4.mp4', title: 'TODO: session title', note: 'TODO: the lift or the workout' }
];

const GYM_ACCOUNTS = [
  { platform: 'TODO: app name', detail: 'Where I post my sessions', handle: 'TODO: handle', url: 'TODO: profile link' },
  { platform: 'TODO: app name', detail: 'Where I log my workouts', handle: 'TODO: handle', url: 'TODO: profile link' }
];

const GAME_CLIPS = [
  { src: 'TODO: clips/game-1.mp4', title: 'TODO: clip title', note: 'TODO: game name and what happened' },
  { src: 'TODO: clips/game-2.mp4', title: 'TODO: clip title', note: 'TODO: game name and what happened' },
  { src: 'TODO: clips/game-3.mp4', title: 'TODO: clip title', note: 'TODO: game name and what happened' },
  { src: 'TODO: clips/game-4.mp4', title: 'TODO: clip title', note: 'TODO: game name and what happened' }
];

const GAME_ACCOUNTS = [
  { game: 'TODO: game name', platform: 'TODO: platform', username: 'TODO: username' },
  { game: 'TODO: game name', platform: 'TODO: platform', username: 'TODO: username' },
  { game: 'TODO: game name', platform: 'TODO: platform', username: 'TODO: username' }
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

function renderPortrait() {
  if (!isReady(PHOTO)) return;
  const portrait = select('#portrait');
  portrait.innerHTML = `<img class="portrait__image" src="${escapeHtml(PHOTO)}" alt="Jonathan Ilori">`;
  portrait.hidden = false;
}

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

const videoTag = (clip) => `<video class="video" src="${escapeHtml(clip.src)}" controls playsinline preload="metadata" aria-label="${isReady(clip.title) ? escapeHtml(clip.title) : 'Clip'}"></video>`;

const pauseOffScreen = new IntersectionObserver((entries) => {
  entries.filter((entry) => !entry.isIntersecting).forEach((entry) => entry.target.pause());
});

function renderGym() {
  const clips = GYM_CLIPS.filter((clip) => isReady(clip.src));
  const accounts = GYM_ACCOUNTS.filter((account) => isReady(account.platform) && isReady(account.handle));

  select('#gym-clips').innerHTML = clips.map((clip) => `
    <figure class="reel__item">
      <div class="reel__frame">${videoTag(clip)}</div>
      <figcaption class="reel__caption">
        ${whenReady(clip.title, (title) => `<span class="reel__title">${title}</span>`)}
        ${whenReady(clip.note, (note) => `<span class="reel__note">${note}</span>`)}
      </figcaption>
    </figure>`).join('');
  selectAll('#gym-clips video').forEach((video) => pauseOffScreen.observe(video));

  select('#gym-accounts').innerHTML = accounts.map((account) => `
    <li class="account">
      <div>
        <span class="account__name">${escapeHtml(account.platform)}</span>
        ${whenReady(account.detail, (detail) => `<span class="account__detail">${detail}</span>`)}
      </div>
      <span class="account__handle">${escapeHtml(account.handle)}</span>
      ${whenReady(account.url, (url) => `<a class="chip account__action" href="${url}" target="_blank" rel="noopener" aria-label="Open my ${escapeHtml(account.platform)} profile">Open ↗</a>`)}
    </li>`).join('');

  select('#gym-clips').hidden = !clips.length;
  select('#gym .panel__note').hidden = !clips.length;
  select('#gym .accounts').hidden = !accounts.length;
  return clips.length + accounts.length > 0;
}

function showGameClip(clips, index) {
  const clip = clips[index];
  select('#game-screen').innerHTML = videoTag(clip);
  select('#game-caption').innerHTML =
    whenReady(clip.title, (title) => `<span class="player__title">${title}</span>`) +
    whenReady(clip.note, (note) => `<span class="player__note">${note}</span>`);
  selectAll('.clip-button').forEach((button, position) => {
    button.setAttribute('aria-pressed', String(position === index));
  });
  pauseOffScreen.observe(select('#game-screen video'));
}

async function copyUsername(button) {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Can’t copy';
  }
  setTimeout(() => {
    button.textContent = 'Copy';
  }, 1800);
}

function renderGame() {
  const clips = GAME_CLIPS.filter((clip) => isReady(clip.src));
  const accounts = GAME_ACCOUNTS.filter((account) => isReady(account.game) && isReady(account.username));

  select('#game-clips').innerHTML = clips.map((clip, index) => `
    <button class="clip-button" type="button" data-index="${index}" aria-pressed="false">
      <span class="clip-button__number">Clip ${index + 1}</span>
      ${whenReady(clip.title, (title) => `<span class="clip-button__title">${title}</span>`)}
    </button>`).join('');
  select('#game-clips').addEventListener('click', (event) => {
    const button = event.target.closest('.clip-button');
    if (button) showGameClip(clips, Number(button.dataset.index));
  });
  if (clips.length) showGameClip(clips, 0);

  select('#game-accounts').innerHTML = accounts.map((account) => `
    <li class="account">
      <div>
        <span class="account__name">${escapeHtml(account.game)}</span>
        ${whenReady(account.platform, (platform) => `<span class="account__detail">${platform}</span>`)}
      </div>
      <span class="account__handle">${escapeHtml(account.username)}</span>
      <button class="chip account__action" type="button" data-copy="${escapeHtml(account.username)}" aria-label="Copy username for ${escapeHtml(account.game)}">Copy</button>
    </li>`).join('');
  select('#game-accounts').addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy]');
    if (button) copyUsername(button);
  });

  select('#game-player').hidden = !clips.length;
  select('#game .panel__note').hidden = !clips.length;
  select('#game .accounts').hidden = !accounts.length;
  return clips.length + accounts.length > 0;
}

function revealFilledPanels() {
  const filled = { gym: renderGym(), game: renderGame() };
  filled.any = filled.gym || filled.game;
  selectAll('[data-needs]').forEach((element) => {
    element.hidden = !filled[element.dataset.needs];
  });
}

function setDoor(door, open) {
  const drawer = select(`#${door.dataset.door}`);
  door.setAttribute('aria-expanded', String(open));
  drawer.classList.toggle('drawer--open', open);
  drawer.inert = !open;
}

function openDoor(name) {
  selectAll('.door').forEach((door) => setDoor(door, door.dataset.door === name));
}

function jumpToDoor(name) {
  openDoor(name);
  setTimeout(() => {
    select(`.door--${name}`).focus({ preventScroll: true });
    select(`#${name}`).scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }, reducedMotion.matches ? 0 : 120);
}

function setupDoors() {
  selectAll('.door').forEach((door) => {
    door.addEventListener('click', () => {
      openDoor(door.getAttribute('aria-expanded') === 'true' ? null : door.dataset.door);
    });
  });
  selectAll('[data-open]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      jumpToDoor(link.dataset.open);
    });
  });
  const linked = selectAll('.door').find((door) => `#${door.dataset.door}` === location.hash);
  if (linked && !linked.hidden) jumpToDoor(linked.dataset.door);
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

renderPortrait();
renderResume();
renderCovers();
renderProjects();
renderCertificates();
setupCertificateScroll();
revealFilledPanels();
setupDoors();
setupCritters();
setupTheme();
setupReveal();
setupCurrentSection();
