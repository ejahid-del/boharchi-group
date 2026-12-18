// Declarative motion through data attributes. Authoring happens in markup:
//   data-split="lines|words|chars"   masked text reveal (SplitText), on scroll or on intro
//   data-reveal="up|fade|clip|scale|cut" block reveal ("cut" = the 45° section plane of the brand)
//   data-intro                        play with the page intro instead of on scroll
//   data-delay="0.2"                  extra delay (seconds)
//   data-parallax="0.15"              scrubbed vertical drift (fraction of element height)
// Every effect is skipped under reduced motion; CSS keeps content visible without JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger, SplitText);

const durations = { lines: 1.2, words: 1.1, chars: 0.9 } as const;
const staggers = { lines: 0.08, words: 0.035, chars: 0.018 } as const;

// The brand cut: a slanted plane sweeps left → right (leading edge leans like the logo).
export const CUT_FROM = 'polygon(0% 0%, 0% 0%, -45% 100%, -45% 100%)';
export const CUT_TO = 'polygon(0% 0%, 145% 0%, 100% 100%, -45% 100%)';

function splitTween(el: HTMLElement, isIntro: boolean) {
  const type = (el.dataset.split || 'lines') as keyof typeof durations;
  const delay = parseFloat(el.dataset.delay || '0');
  const s = { tween: undefined as gsap.core.Tween | undefined, done: false, requested: false };
  SplitText.create(el, {
    type: type === 'lines' ? 'lines' : `lines,${type}`,
    mask: 'lines',
    autoSplit: true,
    aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
    linesClass: 'split-line',
    onSplit(self) {
      gsap.set(el, { visibility: 'visible' });
      if (s.done) return;
      const targets = type === 'lines' ? self.lines : type === 'words' ? self.words : self.chars;
      s.tween = gsap.from(targets, {
        yPercent: 110,
        xPercent: type === 'chars' ? 0 : -3, // glisser en diagonale, puis se caler
        rotate: type === 'chars' ? 0 : 2,
        duration: durations[type],
        stagger: staggers[type],
        ease: ease.out,
        delay,
        paused: isIntro && !s.requested,
        onComplete: () => { s.done = true; },
        scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 88%', once: true },
      });
      return s.tween;
    },
  });
  return () => { s.requested = true; s.tween?.play(); };
}

function blockTween(el: HTMLElement, paused: boolean) {
  const kind = el.dataset.reveal || 'up';
  const delay = parseFloat(el.dataset.delay || '0');
  const from: gsap.TweenVars =
    kind === 'fade' ? { autoAlpha: 0 }
    : kind === 'clip' ? { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 1 }
    : kind === 'scale' ? { scale: 1.15, clipPath: 'inset(12% 12% 12% 12%)', autoAlpha: 1 }
    : kind === 'cut' ? { clipPath: CUT_FROM, autoAlpha: 1 }
    : { y: 48, autoAlpha: 0 };
  const to: gsap.TweenVars =
    kind === 'clip' || kind === 'scale' ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
    : kind === 'cut' ? { clipPath: CUT_TO }
    : {};
  gsap.set(el, { visibility: 'visible' });
  const vars: gsap.TweenVars = {
    ...to,
    y: 0,
    autoAlpha: 1,
    duration: kind === 'fade' ? 1 : kind === 'cut' ? 1.5 : 1.3,
    ease: ease.out,
    delay,
    paused,
  };
  if (kind === 'cut') vars.clearProps = 'clipPath';
  if (!paused) vars.scrollTrigger = { trigger: el, start: 'top 90%', once: true };
  return gsap.fromTo(el, from, vars);
}

/** Wire every reveal inside `root`. Returns the intro timeline (paused) for the page entrance.
 *  Only intro elements are prepared at once; the others are prepared when they approach the
 *  viewport (one IntersectionObserver), inside the page's gsap.context so navigation reverts them. */
export function initReveals(root: ParentNode = document, ctx?: gsap.Context) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;
  const lazy: HTMLElement[] = [];

  root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.hasAttribute('data-intro')) intro.add(splitTween(el, true), 0);
    else lazy.push(el);
  });
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.hasAttribute('data-intro')) { const t = blockTween(el, true); intro.add(() => t.play(), 0); }
    else lazy.push(el);
  });
  if (lazy.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const make = () => { if (el.hasAttribute('data-split')) splitTween(el, false); else blockTween(el, false); };
        if (ctx) ctx.add(make); else make();
      });
    }, { rootMargin: '0px 0px 35% 0px' });
    lazy.forEach((el) => io.observe(el));
    if (ctx) ctx.add(() => () => io.disconnect());
  }
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax || '0.15');
    gsap.fromTo(el, { yPercent: -amount * 100 }, {
      yPercent: amount * 100,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  return intro;
}
