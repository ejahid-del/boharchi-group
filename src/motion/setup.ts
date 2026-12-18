// Mouvement global du site. Verbe : « glisser en diagonale, puis se caler ».
// Tout passe par l'horloge GSAP (pas de requestAnimationFrame ni d'écouteur scroll maison).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setTransition, setLoaderExit, stopScroll, startScroll, scrollToTarget, ease, isTouch, prefersReducedMotion } from '../engine';
import { curtainLabels } from '../i18n/routes';
import { initConstruction } from './construction';

gsap.registerPlugin(ScrollTrigger);

const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const labels = curtainLabels(); // chemins sans base → { code, title }
const strip = (pathname: string) => {
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p || '/';
};

/* ── Photos associées aux pages (JSON rendu dans chaque page) ── */
let mediaCache: Record<string, string> | null = null;
const media = () => {
  if (mediaCache) return mediaCache;
  try { mediaCache = JSON.parse(document.getElementById('route-media')?.textContent || '{}'); } catch { mediaCache = {}; }
  return mediaCache!;
};
const mediaFor = (url: string) => {
  try { return media()[new URL(url, location.href).pathname] ?? ''; } catch { return ''; }
};
const preloaded = new Set<string>();
const preload = (src: string) => {
  if (!src || preloaded.has(src)) return;
  preloaded.add(src);
  const i = new Image(); i.decoding = 'async'; i.src = src;
};
function preloadWhenIdle() {
  // Ordinateur et bonne connexion : les photos du rideau sont prêtes avant le premier clic.
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  if (nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType || '') || !matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
  const run = () => {
    const urls = [...new Set(Object.values(media()))];
    urls.forEach((u, i) => setTimeout(() => preload(u), i * 250));
  };
  addEventListener('load', () => setTimeout(run, 2500), { once: true });
}
function preloadOnIntent() {
  const handler = (e: Event) => {
    const a = (e.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null;
    if (a && a.origin === location.origin) preload(mediaFor(a.href));
  };
  document.addEventListener('pointerover', handler, { passive: true });
  document.addEventListener('focusin', handler);
}

/* ── Rideau : les deux dalles du symbole arrivent en diagonale avec la photo de la page suivante ── */
let next = { code: '', title: '', img: '' };
function curtainTransition() {
  document.addEventListener('astro:before-preparation', (e) => {
    const to = (e as unknown as { to: URL }).to;
    const l = labels[strip(to.pathname)] ?? { code: 'BOHARCHI GROUP', title: '' };
    next = { ...l, img: mediaFor(to.href) };
  });
  setTransition({
    leave: (c) => {
      const a = c.querySelector('.curtain__slab--a');
      const b = c.querySelector('.curtain__slab--b');
      const fill = c.querySelector('.curtain__fill');
      const label = c.querySelector('.curtain__label');
      c.querySelector('.curtain__code')!.textContent = next.code;
      c.querySelector('.curtain__title')!.textContent = next.title;
      c.querySelectorAll<HTMLElement>('.curtain__img').forEach((el) => { el.style.backgroundImage = next.img ? `url("${next.img}")` : 'none'; });
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(fill, { opacity: 0 })
        .set(label, { opacity: 0, y: 18 })
        .fromTo(a, { xPercent: 62, yPercent: -62 }, { xPercent: 0, yPercent: 0, duration: 0.9, ease: ease.inOut }, 0)
        .fromTo(b, { xPercent: -62, yPercent: 62 }, { xPercent: 0, yPercent: 0, duration: 0.9, ease: ease.inOut }, 0.04)
        .to(fill, { opacity: 1, duration: 0.3, ease: 'none' }, 0.6)
        .to(label, { opacity: 1, y: 0, duration: 0.5, ease: ease.out }, 0.62);
    },
    enter: (c) => {
      const a = c.querySelector('.curtain__slab--a');
      const b = c.querySelector('.curtain__slab--b');
      const fill = c.querySelector('.curtain__fill');
      const label = c.querySelector('.curtain__label');
      return gsap.timeline()
        .to(label, { opacity: 0, y: -14, duration: 0.3, ease: ease.soft }, 0)
        .to(fill, { opacity: 0, duration: 0.25, ease: 'none' }, 0.1)
        .to(a, { xPercent: -62, yPercent: 62, duration: 1, ease: ease.inOut }, 0.1)
        .to(b, { xPercent: 62, yPercent: -62, duration: 1, ease: ease.inOut }, 0.14)
        .set(c, { autoAlpha: 0 });
    },
  });
}

/* ── Thème : noir & blanc ou « plan bleu », bascule en coupe oblique ── */
const THEME_KEY = 'boharchi-theme';
function applyTheme() {
  let v: string | null = null;
  try { v = localStorage.getItem(THEME_KEY); } catch { /* stockage indisponible */ }
  const on = v === 'couleur';
  const h = document.documentElement;
  if (on) h.dataset.theme = 'couleur'; else delete h.dataset.theme;
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(on)));
}
function themeToggle() {
  document.addEventListener('astro:after-swap', applyTheme);
  onPage(() => {
    applyTheme();
    const btns = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')];
    const click = () => {
      const on = document.documentElement.dataset.theme !== 'couleur';
      try { localStorage.setItem(THEME_KEY, on ? 'couleur' : 'nb'); } catch { /* ignore */ }
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
      if (doc.startViewTransition && !prefersReducedMotion()) {
        document.documentElement.classList.add('theme-wipe');
        doc.startViewTransition(applyTheme).finished.finally(() => document.documentElement.classList.remove('theme-wipe'));
      } else applyTheme();
    };
    btns.forEach((b) => b.addEventListener('click', click));
    return () => btns.forEach((b) => b.removeEventListener('click', click));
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

/* ── Sommaire plein écran : accessible, avec l'aperçu photo de la rubrique survolée ── */
function menu() {
  onPage(() => {
    const panel = document.querySelector<HTMLElement>('[data-menu]');
    const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
    if (!panel || !openBtn || !closeBtn) return;
    const reduced = prefersReducedMotion();
    let open = false;

    // Aperçu : le symbole montre la photo de la rubrique survolée.
    const vis = panel.querySelector<HTMLElement>('[data-som-visual]');
    const slabs = vis ? [...vis.querySelectorAll<HTMLElement>('.symbol__slab')] : [];
    const imgs = slabs.map((s) => s.querySelector('img')!);
    const codeEl = vis?.querySelector('[data-som-code]');
    const titleEl = vis?.querySelector('[data-som-title]');
    let shown = '';
    const showPreview = (url: string, code: string, title: string, animate = true) => {
      if (!vis) return;
      const src = mediaFor(url);
      if (codeEl) codeEl.textContent = code;
      if (titleEl) titleEl.textContent = title;
      if (!src || src === shown) return;
      shown = src;
      if (reduced || !animate) { imgs.forEach((i) => { i.src = src; }); gsap.set(slabs, { xPercent: 0, yPercent: 0, autoAlpha: 1 }); return; }
      gsap.killTweensOf(slabs);
      gsap.timeline()
        .to(slabs[0], { xPercent: 16, yPercent: -16, autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, 0)
        .to(slabs[1], { xPercent: -16, yPercent: 16, autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, 0)
        .add(() => imgs.forEach((i) => { i.src = src; }))
        .fromTo(slabs[0], { xPercent: -16, yPercent: 16 }, { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: 0.7, ease: ease.out })
        .fromTo(slabs[1], { xPercent: 16, yPercent: -16 }, { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: 0.7, ease: ease.out }, '<0.05');
    };
    const links = [...panel.querySelectorAll<HTMLAnchorElement>('.som__list a')];
    const allLinks = [...panel.querySelectorAll<HTMLAnchorElement>('a[href]')];
    const onLinkClick = (e: MouseEvent) => {
      const url = new URL((e.currentTarget as HTMLAnchorElement).href);
      if (url.pathname !== location.pathname || !url.hash) return; // autre page : le routeur s'en charge
      e.preventDefault();
      hide(false);
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      setTimeout(() => {
        if (target) {
          scrollToTarget(target);
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
        history.replaceState(history.state, '', url.hash);
      }, reduced ? 0 : 420);
    };
    allLinks.forEach((a) => a.addEventListener('click', onLinkClick));
    const onIntent = (e: Event) => {
      const a = e.currentTarget as HTMLAnchorElement;
      showPreview(a.href, a.dataset.somCode || '', a.querySelector('.roll span')?.textContent || '');
    };
    links.forEach((a) => { a.addEventListener('pointerenter', onIntent); a.addEventListener('focus', onIntent); });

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
      const here = labels[strip(location.pathname)];
      showPreview(location.href, here?.code ?? '', here?.title ?? '', false);
      if (!reduced) {
        gsap.fromTo(panel, { clipPath: 'polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)' }, { clipPath: 'polygon(-100% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.9, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.fromTo(panel.querySelectorAll('[data-menu-line]'), { autoAlpha: 0, x: 30, y: -30 }, { autoAlpha: 1, x: 0, y: 0, duration: 1, ease: ease.out, stagger: 0.07, delay: 0.3 });
        if (vis) gsap.fromTo(slabs, { xPercent: (i) => (i ? -40 : 40), yPercent: (i) => (i ? 40 : -40), autoAlpha: 0 }, { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: 1.2, ease: ease.out, delay: 0.35, stagger: 0.06 });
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
      links.forEach((a) => { a.removeEventListener('pointerenter', onIntent); a.removeEventListener('focus', onIntent); });
      allLinks.forEach((a) => a.removeEventListener('click', onLinkClick));
    };
  });
}

/* ── Aperçu en forme de symbole qui suit le pointeur sur les listes de rubriques ── */
function indexPreview() {
  onPage(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a.index__link')];
    if (!links.length || isTouch() || prefersReducedMotion()) return;
    const box = document.createElement('div');
    box.className = 'preview'; box.setAttribute('aria-hidden', 'true');
    const im = document.createElement('img'); im.alt = ''; im.decoding = 'async';
    box.appendChild(im); document.body.appendChild(box);
    const x = gsap.quickTo(box, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(box, 'y', { duration: 0.5, ease: 'power3.out' });
    const rot = gsap.quickTo(box, 'rotation', { duration: 0.8, ease: 'power3.out' });
    let current: HTMLAnchorElement | null = null; let visible = false; let lastX = 0; let quietAt = 0;
    const textRight = (a: HTMLElement) => {
      const l = a.querySelector('.index__label');
      if (!l) return a.getBoundingClientRect().left;
      const rg = document.createRange(); rg.selectNodeContents(l);
      return rg.getBoundingClientRect().right;
    };
    // L'image se pose entre la fin du libellé et la flèche ; sans place, rien ne s'affiche.
    const place = (a: HTMLElement, instant: boolean) => {
      const r = a.getBoundingClientRect();
      const room = r.right - 56 - (textRight(a) + 28);
      const size = Math.round(Math.min(300, r.width * 0.36, room));
      if (size < 120) return false;
      gsap.set(box, { width: size, height: size });
      const left = r.right - 56 - size; const top = r.top + r.height / 2;
      if (instant) gsap.set(box, { x: left, y: top }); else { x(left); y(top); }
      return true;
    };
    const hideBox = () => {
      current = null;
      if (!visible) return;
      visible = false; gsap.to(box, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: ease.out });
    };
    const showFor = (a: HTMLAnchorElement) => {
      if (performance.now() < quietAt) return;
      const src = mediaFor(a.href);
      if (!src) return;
      const first = !visible;
      if (!place(a, first)) { hideBox(); return; }
      current = a;
      if (im.src !== new URL(src, location.href).href) im.src = src;
      if (first) { visible = true; gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.45, ease: ease.out }); }
    };
    const enter = (e: Event) => showFor(e.currentTarget as HTMLAnchorElement);
    const move = (e: PointerEvent) => {
      if (visible) rot(gsap.utils.clamp(-6, 6, (e.clientX - lastX) * 0.4));
      lastX = e.clientX;
      if (!visible && performance.now() >= quietAt) {
        const a = (e.target as Element | null)?.closest?.('a.index__link') as HTMLAnchorElement | null;
        if (a) showFor(a);
      }
    };
    gsap.set(box, { scale: 0.85 });
    const lists = [...new Set(links.map((a) => a.closest('ul, ol') ?? a.parentElement!))];
    links.forEach((a) => { a.addEventListener('pointerenter', enter); a.addEventListener('pointerdown', hideBox); });
    lists.forEach((l) => l.addEventListener('pointerleave', hideBox));
    const wheel = () => { quietAt = performance.now() + 300; hideBox(); };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('wheel', wheel, { passive: true });
    document.addEventListener('astro:before-preparation', hideBox);
    const off = onScroll(() => { quietAt = performance.now() + 300; hideBox(); });
    return () => {
      off(); box.remove();
      removeEventListener('pointermove', move); removeEventListener('wheel', wheel);
      document.removeEventListener('astro:before-preparation', hideBox);
      links.forEach((a) => { a.removeEventListener('pointerenter', enter); a.removeEventListener('pointerdown', hideBox); });
      lists.forEach((l) => l.removeEventListener('pointerleave', hideBox));
    };
  });
}

function symbolDriver() {
  onPage(({ intro }) => {
    const root = document.querySelector<HTMLElement>('[data-symbol]');
    if (!root) return;
    const slabs = [...root.querySelectorAll<HTMLElement>('.symbol__slab')];
    const imgs = slabs.map((s) => s.querySelector<HTMLElement>('img')!);
    if (slabs.length !== 2 || prefersReducedMotion()) return;
    const st = { open: 1, sep: 0, ix: 0 };
    const aim = { x: 0 };
    let w = root.clientWidth;
    const ro = new ResizeObserver(() => { w = root.clientWidth; });
    ro.observe(root);
    const apply = () => {
      const t = gsap.ticker.time;
      const drift = (Math.sin(t * 0.55) * 0.012 + st.ix * 0.016) * w; // respiration du plan de coupe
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
      if (st.open > 0.001) return; // l'ouverture pilote encore les dalles
      apply();
    };
    const vis = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) });
    return () => { gsap.ticker.remove(tick); vis.kill(); offScroll(); ro.disconnect(); removeEventListener('pointermove', move); };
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
    ScrollTrigger.create({ trigger: track.parentElement!, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? loop.resume() : loop.pause()) });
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
    const en = count?.dataset.lang === 'en';
    const apply = (cat: string) => {
      let n = 0;
      rows.forEach((r) => { const show = cat === 'all' || r.dataset.cat === cat; r.hidden = !show; if (show) n++; });
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
      if (count) count.textContent = en
        ? `Showing ${n} of ${rows.length} references`
        : `${n} référence${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''} sur ${rows.length}`;
      ScrollTrigger.refresh();
    };
    const handlers = chips.map((c) => { const h = () => apply(c.dataset.filter!); c.addEventListener('click', h); return () => c.removeEventListener('click', h); });
    return () => handlers.forEach((h) => h());
  });
}

/* ── Ouverture de marque : le S se forme, puis l'écran se coupe à 45° (première visite de la session) ── */
function brandIntro() {
  const root = document.getElementById('loader');
  if (!root) return;
  if (!document.documentElement.classList.contains('has-intro')) { root.remove(); return; }
  setLoaderExit((el) => {
    const halves = el.querySelectorAll<HTMLElement>('.loader__half');
    const d = Math.max(innerWidth, innerHeight) * 0.78;
    return gsap.timeline()
      .to(halves[0], { x: 16, y: -16, duration: 0.55, ease: ease.inOut }, 0)
      .to(halves[1], { x: -16, y: 16, duration: 0.55, ease: ease.inOut }, 0)
      .to(el.querySelectorAll('[data-loader-out], .loader__count'), { yPercent: -110, autoAlpha: 0, duration: 0.5, ease: 'power3.in', stagger: 0.05 }, 0)
      .to(el.querySelector('.loader__center'), { autoAlpha: 0, duration: 0.3 }, 0.32)
      .to(el.querySelector('.loader__panel--a'), { x: -d, y: -d, duration: 0.95, ease: ease.inOut }, 0.3)
      .to(el.querySelector('.loader__panel--b'), { x: d, y: d, duration: 0.95, ease: ease.inOut }, 0.3);
  });
}

/* ── Pieds de page : le grand nom se remplit en diagonale à mesure qu'il entre ── */
function footerFill() {
  onPage(() => {
    const el = document.querySelector<HTMLElement>('.ftr__giant');
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(el, { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
  });
}

/* ── Ouvertures de chapitre : la lettre dérive, la photo respire (pause hors écran) ── */
function heroIdle() {
  onPage(() => {
    const hero = document.querySelector<HTMLElement>('.phero');
    if (!hero || prefersReducedMotion()) return;
    const tweens: gsap.core.Tween[] = [];
    const letter = hero.querySelector<HTMLElement>('.phero__letter');
    const img = hero.querySelector<HTMLElement>('.phero__media img');
    if (letter) tweens.push(gsap.to(letter, { x: 12, y: -12, duration: 6.5, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    if (img && !isTouch()) tweens.push(gsap.fromTo(img, { scale: 1 }, { scale: 1.07, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: (s) => tweens.forEach((t) => (s.isActive ? t.resume() : t.pause())) });
  });
}

/* ── Les grandes images s'inclinent avec la vitesse du défilement, puis se recalent ── */
function velocitySkew() {
  onPage(() => {
    if (prefersReducedMotion() || isTouch()) return;
    const els = [...document.querySelectorAll<HTMLElement>('.feature__img, .drawing__img, .domain__media, .person__photo')];
    if (!els.length) return;
    const setters = els.map((el) => gsap.quickTo(el, 'skewY', { duration: 0.6, ease: 'power3.out' }));
    return onScroll(({ velocity }) => {
      const v = gsap.utils.clamp(-2.5, 2.5, velocity / 10);
      setters.forEach((s) => s(v));
    });
  });
}

export function setupMotion() {
  brandIntro();
  initConstruction();
  footerFill();
  heroIdle();
  velocitySkew();
  preloadOnIntent();
  preloadWhenIdle();
  curtainTransition();
  themeToggle();
  headerOnScroll();
  menu();
  indexPreview();
  symbolDriver();
  counters();
  marquee();
  registerFilters();
}
