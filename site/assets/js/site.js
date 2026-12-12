// Shared behaviour for every page. Each block checks that its elements exist, so one file serves all pages.
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('toggle');
  const menu = document.getElementById('menu');

  // Theme. The site starts in light. The script in <head> has already set data-theme before first
  // paint, to dark only if the visitor chose it earlier. This wires the button and saves the choice.
  const root = document.documentElement;
  const themeButton = document.getElementById('theme');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const isTheme = value => value === 'dark' || value === 'light';
  const applyTheme = theme => {
    root.dataset.theme = theme;
    if (themeMeta) themeMeta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (!themeButton) return;
    const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  };
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  if (themeButton) themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { /* private mode: the choice lasts for this page only */ }
    applyTheme(next);
  });
  // A choice made in another open tab of the site applies here too.
  addEventListener('storage', e => { if (e.key === 'theme' && isTheme(e.newValue)) applyTheme(e.newValue); });

  // Navigation pill: shrinks and gains a shadow once the page scrolls.
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 12);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Phone menu: the button opens the section links as a dropdown under the pill.
  if (nav && toggle && menu) {
    const setOpen = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  // Scroll fade. Only blocks that start below the fold are hidden, so nothing visible on load flickers
  // and the page is complete without JavaScript.
  const blocks = document.querySelectorAll('.home section, .home .contact, .doc section');
  if (blocks.length && !reducedMotion && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    }), { threshold: 0.06 });
    blocks.forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); reveal.observe(el); }
    });
  }

  // Scroll spy on the home page: mark the menu link of the section in view.
  // A section without its own menu entry names the entry to mark in data-nav.
  // The hero is watched too: it has no menu entry, so reaching it clears the mark.
  const spied = document.querySelectorAll('.home .hero[id], .home section[id], .home .contact[id]');
  if (spied.length && menu && 'IntersectionObserver' in window) {
    const links = [...menu.querySelectorAll('a')];
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const target = e.target.dataset.nav || '#' + e.target.id;
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === target));
    }), { rootMargin: '-30% 0px -65% 0px' });
    spied.forEach(el => spy.observe(el));
  }

  // Process stepper: advances on its own, pauses on hover or focus, and responds to clicks.
  // The phase text lives in the markup; this only chooses which one is shown.
  const stepper = document.getElementById('stepper');
  const detail = document.getElementById('stepdetail');
  if (stepper && detail) {
    const items = [...stepper.children];
    const [title, text] = detail.children;
    let current = 0, paused = false;
    const show = index => {
      current = index;
      items.forEach((item, n) => {
        const button = item.querySelector('button');
        button.classList.toggle('on', n === index);
        button.classList.toggle('done', n < index);
        if (n === index) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      });
      stepper.style.setProperty('--p', index / (items.length - 1));
      title.textContent = items[index].querySelector('.name').textContent;
      // innerHTML, not textContent: a step may link to the case study that shows it
      text.innerHTML = items[index].querySelector('p').innerHTML;
    };
    items.forEach((item, n) => item.querySelector('button').addEventListener('click', () => show(n)));
    const box = stepper.parentElement;
    ['mouseenter', 'focusin'].forEach(type => box.addEventListener(type, () => { paused = true; }));
    ['mouseleave', 'focusout'].forEach(type => box.addEventListener(type, () => { paused = false; }));
    detail.hidden = false;
    show(0);
    if (!reducedMotion) setInterval(() => { if (!paused && !document.hidden) show((current + 1) % items.length); }, 2800);
  }

  // Email links. A page cannot tell whether the visitor has a mail app, so a click does both things:
  // the mailto: link runs as usual, and the address is copied and shown in a note with a Gmail link
  // for visitors whose computer opened nothing. Without JavaScript the link is a plain mailto:.
  const mailLinks = document.querySelectorAll('a[href^="mailto:"]');
  if (mailLinks.length) {
    const NOTE_MS = 12000;
    const el = (tag, props) => Object.assign(document.createElement(tag), props);
    const note = el('div', { className: 'mailnote', hidden: true });
    note.setAttribute('role', 'status');
    const message = el('span');
    const shown = el('span', { className: 'addr' });
    const gmail = el('a', { textContent: 'Open in Gmail', target: '_blank', rel: 'noopener' });
    const close = el('button', { type: 'button', textContent: '×', title: 'Close' });
    close.setAttribute('aria-label', 'Close');
    note.append(message, shown, gmail, close);
    document.body.append(note);

    let timer;
    const hide = () => { clearTimeout(timer); note.hidden = true; };
    const startTimer = () => { clearTimeout(timer); timer = setTimeout(hide, NOTE_MS); };
    const copy = text => navigator.clipboard
      ? navigator.clipboard.writeText(text).then(() => true, () => false)
      : Promise.resolve(false);
    const show = (address, copied) => {
      message.textContent = copied ? 'Email address copied:' : 'My email address:';
      shown.textContent = address;
      gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address);
      note.hidden = false;
      startTimer();
    };

    // The click is not cancelled, so the browser still hands the link to the visitor's mail app.
    mailLinks.forEach(link => link.addEventListener('click', async () => {
      const address = decodeURIComponent(link.getAttribute('href').slice('mailto:'.length).split('?')[0]);
      show(address, await copy(address));
    }));
    close.addEventListener('click', hide);
    addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    // The note stays while the pointer or the keyboard focus is on it.
    ['mouseenter', 'focusin'].forEach(type => note.addEventListener(type, () => clearTimeout(timer)));
    ['mouseleave', 'focusout'].forEach(type => note.addEventListener(type, startTimer));
  }

  // Tenure like "3 yrs 5 mos", counted to the current month so it never goes stale.
  document.querySelectorAll('.tenure').forEach(el => {
    const [year, month] = el.dataset.from.split('-').map(Number), now = new Date();
    const total = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1;
    const yrs = Math.floor(total / 12), mos = total % 12;
    el.textContent = [yrs && yrs + ' yr' + (yrs > 1 ? 's' : ''), mos && mos + ' mo' + (mos > 1 ? 's' : '')].filter(Boolean).join(' ');
  });

  // Footer reports this page's own load time.
  addEventListener('load', () => setTimeout(() => {
    const entry = performance.getEntriesByType('navigation')[0], el = document.getElementById('self-perf');
    if (entry && el) el.textContent = `This page loaded in ${Math.round(entry.loadEventStart)} ms in your browser (first byte ${Math.round(entry.responseStart)} ms).`;
  }, 0));
})();
