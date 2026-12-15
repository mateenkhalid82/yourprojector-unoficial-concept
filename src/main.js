import './scss/main.scss';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Split helpers (no SplitText dependency).
function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="u-word">${w}</span>`).join(' ');
  return $$('.u-word', el);
}
function splitLines(el) {
  $$(':scope > span', el).forEach((s) => s.outerHTML = `<span class="u-line"><span>${s.innerHTML}</span></span>`);
  return $$('.u-line > span', el);
}

// Pause work that is off-screen (rule: animations stop when not visible).
function whenVisible(el, cb) {
  new IntersectionObserver(([e]) => cb(e.isIntersecting)).observe(el);
}

const wordGroups = $$('.js-words').map(splitWords);
const heroLines = splitLines($('.js-split-lines'));

/* ---------- Form: validate, then hand off to the visitor's mail app ---------- */
// shortcut: mailto hand-off, no server; switch to the client's form service once they pick one.
const form = $('.js-form');
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const status = $('.m-form__status', form);
  let ok = true;
  $$('input, textarea', form).forEach((f) => {
    const bad = !f.value.trim() || (f.type === 'email' && !f.checkValidity());
    f.setAttribute('aria-invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) { status.textContent = 'Please fill in every field marked *'; return; }
  const d = Object.fromEntries(new FormData(form));
  const body = `Name: ${d.name}\nEmail: ${d.email}\nTelephone: ${d.tel}\n\n${d.summary}`;
  location.href = `mailto:info@yourprojector.com?subject=${encodeURIComponent('Project enquiry from ' + d.name)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app…';
});

/* ---------- Ticker: pause off-screen ---------- */
const ticker = $('.o-ticker__track');
whenVisible(ticker, (v) => ticker.style.animationPlayState = v ? 'running' : 'paused');

if (reduce) {
  // Final states only.
  $('.js-year').textContent = '2026';
  document.body.classList.remove('is-loading');
} else {
  initMotion();
}

function initMotion() {
  /* ---------- Smooth scroll ---------- */
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    lenis.scrollTo(a.getAttribute('href'), { offset: -20 });
  }));

  /* ---------- Header hides on scroll down ---------- */
  const header = $('.o-header');
  lenis.on('scroll', ({ direction, scroll }) => header.classList.toggle('is-hidden', direction === 1 && scroll > 200));

  /* ---------- Preloader → hero ---------- */
  document.body.classList.add('is-loading');
  lenis.stop();
  gsap.set(heroLines, { yPercent: 110 });
  gsap.set(['.o-hero__intro', '.o-hero__label', '.o-hero__hint', '.o-header'], { autoAlpha: 0 });
  const count = { v: 0 };
  gsap.timeline()
    .to(count, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => $('.js-count').textContent = Math.round(count.v) })
    .to('.o-loader', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=0.15')
    .to(heroLines, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, '-=0.45')
    .to(['.o-hero__intro', '.o-hero__label', '.o-hero__hint', '.o-header'], { autoAlpha: 1, duration: 0.8, stagger: 0.08 }, '-=0.8')
    .add(() => { $('.o-loader').remove(); document.body.classList.remove('is-loading'); lenis.start(); });

  /* ---------- Hero beam follows the cursor; wanders on its own for touch/idle ---------- */
  const hero = $('.o-hero');
  const pos = { x: 50, y: 40 }, target = { x: 50, y: 40 };
  let lastMove = 0, raf = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width) * 100;
    target.y = ((e.clientY - r.top) / r.height) * 100;
    lastMove = performance.now();
  });
  const tick = (t) => {
    if (t - lastMove > 2500) { // idle drift
      target.x = 50 + Math.sin(t / 2400) * 28;
      target.y = 42 + Math.cos(t / 3100) * 18;
    }
    pos.x += (target.x - pos.x) * 0.08;
    pos.y += (target.y - pos.y) * 0.08;
    hero.style.setProperty('--x', pos.x + '%');
    hero.style.setProperty('--y', pos.y + '%');
    raf = requestAnimationFrame(tick);
  };
  whenVisible(hero, (v) => { cancelAnimationFrame(raf); if (v) raf = requestAnimationFrame(tick); });
  const video = $('.o-hero__video');
  whenVisible(hero, (v) => v ? video.play().catch(() => {}) : video.pause());

  /* ---------- Words light up while scrolling ---------- */
  wordGroups.forEach((words) => {
    gsap.to(words, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: words[0].parentElement, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  /* ---------- Work: cards straighten and switch on ---------- */
  $$('.m-project').forEach((p) => {
    const card = $('.m-project__card', p);
    gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 85%', end: 'center 50%', scrub: true } })
      .to(card, { '--r': '0deg', '--b': 1, ease: 'none' })
      .fromTo($('.m-project__name', p), { xPercent: 12 }, { xPercent: -4, ease: 'none' }, 0);
  });

  /* ---------- Areas: technical lines draw in ---------- */
  $$('.m-area').forEach((a) => {
    const path = $('path', a);
    path.setAttribute('pathLength', 1);
    gsap.fromTo(path, { strokeDasharray: 1, strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration: 1.4, ease: 'expo.out',
      scrollTrigger: { trigger: a, start: 'top 80%' },
    });
    gsap.from($$(':scope > :not(svg)', a), {
      y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: a, start: 'top 80%' },
    });
  });

  /* ---------- Why us rows ---------- */
  gsap.from('.o-why li', {
    y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
    scrollTrigger: { trigger: '.o-why__list', start: 'top 80%' },
  });

  /* ---------- History: 2003 counts up to today while scrolling ---------- */
  const year = { v: 2003 };
  gsap.to(year, {
    v: 2026, ease: 'none',
    onUpdate: () => $('.js-year').textContent = Math.round(year.v),
    scrollTrigger: { trigger: '.o-history', start: 'top 70%', end: 'bottom 60%', scrub: true },
  });

  /* ---------- Team stat ---------- */
  const stat = $('.js-stat'), n = { v: 0 };
  gsap.to(n, {
    v: +stat.dataset.to, duration: 1.4, ease: 'power2.out',
    onUpdate: () => stat.textContent = Math.round(n.v),
    scrollTrigger: { trigger: '.o-team', start: 'top 70%' },
  });

  /* ---------- Generic heading reveals ---------- */
  $$('.a-h2, .a-h3, .o-contact__title, .o-contact__phone').forEach((h) => {
    gsap.from(h, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
}
