// Mouvement global du site. Verbe : « glisser en diagonale, puis se caler ».
// Tout passe par l'horloge GSAP (pas de requestAnimationFrame ni d'écouteur scroll maison).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setTransition, stopScroll, startScroll, ease, isTouch, prefersReducedMotion } from '../engine';
import { chapters } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

/* ── Titre affiché sur le rideau pendant la transition ── */
const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const labels = new Map<string, { code: string; title: string }>([['/', { code: 'BOHARCHI GROUP', title: 'Accueil' }], ['/contact/', { code: 'C.06', title: 'Contact' }]]);
chapters.forEach((ch) => ch.items.forEach((it) => {
  const path = it.href.split('#')[0];
  if (!labels.has(path)) labels.set(path, { code: `${ch.letter}.${it.code}`, title: it.label });
}));
labels.set('/identite/', { code: 'A', title: 'Identité' });
let next = { code: '', title: '' };

function curtainTransition() {
  document.addEventListener('astro:before-preparation', (e) => {
    const path = (e as unknown as { to: URL }).to.pathname.replace(base, '') || '/';
    next = labels.get(path) ?? { code: 'BOHARCHI GROUP', title: '' };
  });
  setTransition({
    leave: (c) => {
      const a = c.querySelector('.curtain__slab--a');
      const b = c.querySelector('.curtain__slab--b');
      const fill = c.querySelector('.curtain__fill');
      const label = c.querySelector('.curtain__label');
      c.querySelector('.curtain__code')!.textContent = next.code;
      c.querySelector('.curtain__title')!.textContent = next.title;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(fill, { opacity: 0 })
        .set(label, { opacity: 0, y: 16 })
        .fromTo(a, { xPercent: 70, yPercent: -70 }, { xPercent: 0, yPercent: 0, duration: 0.85, ease: ease.inOut }, 0)
        .fromTo(b, { xPercent: -70, yPercent: 70 }, { xPercent: 0, yPercent: 0, duration: 0.85, ease: ease.inOut }, 0)
        .to(fill, { opacity: 1, duration: 0.22, ease: 'none' }, 0.62)
        .to(label, { opacity: 1, y: 0, duration: 0.45, ease: ease.out }, 0.55);
    },
    enter: (c) => {
      const a = c.querySelector('.curtain__slab--a');
      const b = c.querySelector('.curtain__slab--b');
      const fill = c.querySelector('.curtain__fill');
      const label = c.querySelector('.curtain__label');
      return gsap.timeline()
        .to(label, { opacity: 0, y: -12, duration: 0.3, ease: ease.soft }, 0)
        .to(fill, { opacity: 0, duration: 0.2, ease: 'none' }, 0.12)
        .to(a, { xPercent: -70, yPercent: 70, duration: 0.95, ease: ease.inOut }, 0.1)
        .to(b, { xPercent: 70, yPercent: -70, duration: 0.95, ease: ease.inOut }, 0.1)
        .set(c, { autoAlpha: 0 });
    },
  });
}

/* ── En-tête : s'efface en descendant, revient en remontant ── */
function headerOnScroll() {
  let hidden = false;
  onScroll(({ y, velocity }) => {
    const hdr = document.querySelector<HTMLElement>('[data-hdr]');
    if (!hdr || document.documentElement.classList.contains('menu-open')) return;
    const shouldHide = y > 160 && velocity > 0.4;
    const shouldShow = velocity < -0.4 || y < 160;
    if (shouldHide && !hidden) { hdr.classList.add('is-hidden'); hidden = true; }
    else if (shouldShow && hidden) { hdr.classList.remove('is-hidden'); hidden = false; }
  });
  document.addEventListener('astro:after-swap', () => { hidden = false; });
}

/* ── Sommaire plein écran, accessible (focus piégé, Échap, retour du focus) ── */
function menu() {
  onPage(() => {
    const panel = document.querySelector<HTMLElement>('[data-menu]');
    const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
    if (!panel || !openBtn || !closeBtn) return;
    const reduced = prefersReducedMotion();
    let open = false;
    const focusables = () => [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); hide(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const show = () => {
      if (open) return; open = true;
      panel.hidden = false; openBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-open'); stopScroll();
      if (!reduced) {
        gsap.fromTo(panel, { clipPath: 'polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)' }, { clipPath: 'polygon(-100% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.9, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.fromTo(panel.querySelectorAll('[data-menu-line]'), { autoAlpha: 0, x: 30, y: -30 }, { autoAlpha: 1, x: 0, y: 0, duration: 1, ease: ease.out, stagger: 0.07, delay: 0.3 });
      }
      requestAnimationFrame(() => closeBtn.focus());
    };
    const hide = (restore = true) => {
      if (!open) return; open = false;
      openBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-open'); startScroll();
      const done = () => { panel.hidden = true; if (restore) openBtn.focus(); };
      if (reduced) return done();
      gsap.to(panel, { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, -100% 100%)', duration: 0.7, ease: ease.inOut, onComplete: () => { gsap.set(panel, { clearProps: 'clipPath' }); done(); } });
    };
    const onOpen = () => show();
    const onClose = () => hide();
    const onNav = () => { if (open) { open = false; panel.hidden = true; document.documentElement.classList.remove('menu-open'); } };
    openBtn.addEventListener('click', onOpen);
    closeBtn.addEventListener('click', onClose);
    document.addEventListener('keydown', onKey);
    document.addEventListener('astro:before-preparation', onNav);
    return () => {
      openBtn.removeEventListener('click', onOpen); closeBtn.removeEventListener('click', onClose);
      document.removeEventListener('keydown', onKey); document.removeEventListener('astro:before-preparation', onNav);
    };
  });
}

/* ── Signature : la photo vue à travers les deux dalles du symbole ──
   Un seul pilote : intro (open 1→0), défilement (sep 0→1) et repos (pointeur, temps). */
function symbolDriver() {
  onPage(({ intro }) => {
    const root = document.querySelector<HTMLElement>('[data-symbol]');
    if (!root) return;
    const slabs = [...root.querySelectorAll<HTMLElement>('.symbol__slab')];
    const imgs = slabs.map((s) => s.querySelector<HTMLElement>('img')!);
    if (slabs.length !== 2 || prefersReducedMotion()) return;
    const st = { open: 1, sep: 0, ix: 0 };
    const aim = { x: 0 };
    const apply = () => {
      const w = root.clientWidth;
      const t = gsap.ticker.time;
      const drift = (Math.sin(t * 0.45) * 0.004 + st.ix * 0.016) * w; // respiration du plan de coupe
      const d = (st.open * 0.24 + st.sep * 0.06) * w + drift;
      gsap.set(slabs[0], { x: d, y: -d });
      gsap.set(imgs[0], { x: -d, y: d });
      gsap.set(slabs[1], { x: -d, y: d });
      gsap.set(imgs[1], { x: d, y: -d });
    };
    gsap.set(slabs, { autoAlpha: 0 });
    apply();
    intro.add(gsap.to(slabs, { autoAlpha: 1, duration: 0.6, ease: 'none', stagger: 0.08 }), 0.05);
    intro.add(gsap.to(st, { open: 0, duration: 1.9, ease: ease.out, onUpdate: apply }), 0.05);
    gsap.to(imgs, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: root, start: 'top top+=80', end: 'bottom top', scrub: true } });
    ScrollTrigger.create({ trigger: root, start: 'top top+=80', end: 'bottom top', onUpdate: (s) => { st.sep = s.progress; } });
    const touch = isTouch();
    const move = (e: PointerEvent) => { aim.x = (e.clientX / innerWidth - 0.5) - (e.clientY / innerHeight - 0.5); };
    if (!touch) addEventListener('pointermove', move, { passive: true });
    const offScroll = touch ? onScroll(({ velocity }) => { aim.x = gsap.utils.clamp(-0.6, 0.6, velocity / 30); }) : () => {};
    const tick = () => {
      const r = gsap.ticker.deltaRatio();
      if (touch) aim.x *= Math.pow(0.9, r);
      st.ix += (aim.x - st.ix) * (1 - Math.pow(0.94, r));
      if (st.open < 0.999) return; // l'intro pilote encore
      apply();
    };
    const vis = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) });
    return () => { gsap.ticker.remove(tick); vis.kill(); offScroll(); removeEventListener('pointermove', move); };
  });
}

/* ── Compteurs (chiffres réels de la plaquette) ── */
function counters() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count); const pad = Number(el.dataset.pad || 0); const suffix = el.dataset.suffix || '';
      const o = { v: 0 };
      el.textContent = `${'0'.padStart(pad, '0')}${suffix}`;
      gsap.to(o, { v: target, duration: 1.8, ease: ease.out, scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = `${String(Math.round(o.v)).padStart(pad, '0')}${suffix}`; } });
    });
  });
}

/* ── Défilement des logos, accéléré par la vitesse de défilement ── */
function marquee() {
  onPage(() => {
    const track = document.querySelector<HTMLElement>('[data-marquee] [data-track]');
    if (!track || prefersReducedMotion()) return;
    const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
    const off = onScroll(({ velocity }) => {
      const dir = velocity < 0 ? -1 : 1;
      gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(velocity) / 8, 4)), duration: 0.5, overwrite: true });
    });
    return () => { off(); };
  });
}

/* ── Filtres du registre des références ── */
function registerFilters() {
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-register]');
    if (!root) return;
    const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
    const rows = [...root.querySelectorAll<HTMLElement>('[data-cat]')];
    const count = root.querySelector<HTMLElement>('[data-count-label]');
    const apply = (cat: string) => {
      let n = 0;
      rows.forEach((r) => { const show = cat === 'all' || r.dataset.cat === cat; r.hidden = !show; if (show) n++; });
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
      if (count) count.textContent = `${n} référence${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''} sur ${rows.length}`;
      ScrollTrigger.refresh();
    };
    const handlers = chips.map((c) => { const h = () => apply(c.dataset.filter!); c.addEventListener('click', h); return () => c.removeEventListener('click', h); });
    return () => handlers.forEach((h) => h());
  });
}

export function setupMotion() {
  curtainTransition();
  headerOnScroll();
  menu();
  symbolDriver();
  counters();
  marquee();
  registerFilters();
}
