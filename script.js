(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const header = $('.site-header');
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');
  const navAnchors = $$('.nav-links a');
  const progress = $('#scroll-progress');
  const year = $('#year');
  const clock = $('#clock');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (year) year.textContent = new Date().getFullYear();
  if (clock) {
    try {
      const updateClock = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Istanbul' }).format(new Date()) + ' TRT'; };
      updateClock();
      setInterval(updateClock, 60000);
    } catch (_) { clock.textContent = 'TRT / UTC+3'; }
  }

  function closeMenu() {
    navLinks?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open navigation');
    header?.classList.remove('menu-active');
    document.body.classList.remove('menu-open');
  }
  navToggle?.addEventListener('click', () => {
    const open = !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    header.classList.toggle('menu-active', open);
    document.body.classList.toggle('menu-open', open);
  });
  navAnchors.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 720) closeMenu(); }, { passive: true });

  let scrollTicking = false;
  const onScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.style.width = `${Math.min(100, window.scrollY / maxScroll * 100)}%`;
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
    scrollTicking = false;
  };
  onScroll();
  window.addEventListener('scroll', () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  const revealItems = $$('[data-reveal]');
  if (prefersReduced.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -35px 0px', threshold: .05 });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      }
    }, { rootMargin: '-30% 0px -55% 0px' });
    $$('#experience, #projects, #beyond, #about').forEach(section => activeObserver.observe(section));
  }

  // Lightweight canvas: readable code fragments and fine signal paths, not a full-screen Matrix effect.
  const canvas = $('#code-background');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  let width = 0, height = 0, dpr = 1, fragments = [], dots = [];
  let raf = null, lastFrame = 0, resizeTimer = null;
  const snippets = [
    'const curiosity = true;',
    'await build({ intent: "impact" });',
    'git commit -m "ship"',
    'public ResponseEntity<?> get()',
    'SELECT insight FROM data;',
    'async function solve(problem) {',
    'while (learning) iterate();',
    'retriever.search(query)',
    'import { ideas } from "practice";',
    'POST /api/identity 200',
    'model.fit(X_train, y_train)',
    'if (idea) return prototype;',
    'automation.trigger(event)',
    'const result = await deploy();',
    'Data → Insights → Impact',
    'spring.application.name=service',
    'confidence >= threshold',
    'vector_store.query(k=5)',
  ];
  const palette = [[137, 226, 182], [131, 181, 213], [157, 160, 230]];
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  class Fragment {
    constructor(seed = false) { this.reset(seed); }
    reset(seed = false) {
      this.text = pick(snippets);
      this.color = pick(palette);
      this.size = 10.2 + Math.random() * 1.8;
      this.alpha = .105 + Math.random() * .135;
      this.x = Math.random() * Math.max(width, 1);
      this.y = seed ? Math.random() * height : height + 40 + Math.random() * 110;
      this.vy = -(8 + Math.random() * 8);
      this.vx = (Math.random() - .5) * 3;
    }
    step(dt) {
      this.y += this.vy * dt;
      this.x += this.vx * dt;
      if (this.y < -35 || this.x < -350 || this.x > width + 30) this.reset();
    }
    draw() {
      const [r, g, b] = this.color;
      ctx.font = `500 ${this.size}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = `rgba(${r},${g},${b},${this.alpha})`;
      ctx.fillText(this.text, this.x, this.y);
    }
  }
  class Signal {
    constructor(seed = false) { this.reset(seed); }
    reset(seed = false) {
      this.x = Math.random() * width;
      this.y = seed ? Math.random() * height : height + 25;
      this.speed = 4 + Math.random() * 10;
      this.radius = .7 + Math.random() * 1.1;
      this.color = pick(palette);
      this.alpha = .12 + Math.random() * .21;
    }
    step(dt) { this.y -= this.speed * dt; if (this.y < -10) this.reset(); }
    draw() {
      const [r, g, b] = this.color;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${this.alpha})`;
      ctx.fill();
    }
  }
  function resizeCanvas() {
    width = Math.max(320, window.innerWidth);
    height = Math.max(400, window.innerHeight);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(39, Math.max(18, Math.floor((width * height) / 39000)));
    fragments = Array.from({ length: n }, () => new Fragment(true));
    dots = Array.from({ length: Math.min(42, n + 12) }, () => new Signal(true));
    paint(0);
  }
  function paint(dt) {
    ctx.clearRect(0, 0, width, height);
    fragments.forEach(fragment => { if (dt) fragment.step(dt); fragment.draw(); });
    dots.forEach(dot => { if (dt) dot.step(dt); dot.draw(); });
    // Sparse short links between adjacent signals evoke a network without visual noise.
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i], b = dots[(i + 7) % dots.length];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > 145 || distance < 15) continue;
      ctx.strokeStyle = `rgba(141,215,186,${(1 - distance / 145) * .12})`;
      ctx.lineWidth = .65;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }
  function loop(time) {
    if (!lastFrame) lastFrame = time;
    const dt = Math.min(.05, (time - lastFrame) / 1000);
    lastFrame = time;
    paint(dt);
    raf = requestAnimationFrame(loop);
  }
  function stop() { if (raf !== null) cancelAnimationFrame(raf); raf = null; lastFrame = 0; }
  function start() { if (raf !== null || document.hidden || prefersReduced.matches) return; raf = requestAnimationFrame(loop); }
  resizeCanvas(); start();
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resizeCanvas, 140); }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  if (prefersReduced.addEventListener) prefersReduced.addEventListener('change', () => { if (prefersReduced.matches) { stop(); paint(0); } else start(); });
})();
