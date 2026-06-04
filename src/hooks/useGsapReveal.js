import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Reveals each .split-line-inner — FURO gsap_split_line style */
export function useSplitLines(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const lines = ref.current.querySelectorAll('.split-line-inner');
    if (!lines.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(lines,
        { y: '110%', opacity: 0 },
        {
          y: '0%', opacity: 1,
          duration: 0.82, ease: 'power3.out',
          stagger: 0.085,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, deps);
  return ref;
}

/* Scroll-scrubbed directional word fade for large editorial titles */
export function useDirectionalWordFade(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll('.directional-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.08, filter: 'blur(8px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          stagger: 0.22,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 82%',
            end: 'bottom 54%',
            scrub: 0.35,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, deps);
  return ref;
}

/* Simple fade-up for small elements */
export function useFadeUp(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.fade-up');
    if (!els.length) {
      // Treat the whole element as fade-up if no children
      const ctx = gsap.context(() => {
        gsap.fromTo(ref.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 85%' } }
        );
      }, ref);
      return () => ctx.revert();
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(els,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 85%' } }
      );
    }, ref);
    return () => ctx.revert();
  }, deps);
  return ref;
}

/* Scroll-scrubbed paragraph reveal for editorial body copy */
export function useScrollParagraphs(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.scroll-copy-line');
    if (!els.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(els,
        { opacity: 0.18, filter: 'blur(4px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.42,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, deps);
  return ref;
}

/* Section-scoped scrub reveal for editorial text groups */
export function useScrubTextReveal(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const tokens = ref.current.querySelectorAll('.team-reveal-token');
    if (!tokens.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tokens,
        { opacity: 0.14, filter: 'blur(5px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          stagger: 0.055,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 82%',
            end: 'bottom 46%',
            scrub: 0.45,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, deps);
  return ref;
}

/* Scroll-scrubbed word reveal for large story statements */
export function useScrollStoryWords(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll('.scroll-story-word');
    if (!words.length) return;

    const clamp = gsap.utils.clamp(0, 1);
    const ease = gsap.parseEase('power1.out');
    const color = ([r, g, b], alpha) => `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
    const black = [18, 16, 17];
    const accent = [241, 62, 2];
    let lineIndexes = [];

    const mapLines = () => {
      const tops = [];
      words.forEach((word) => {
        const top = Math.round(word.offsetTop);
        let lineIndex = tops.findIndex((value) => Math.abs(value - top) < 6);
        if (lineIndex === -1) {
          tops.push(top);
          lineIndex = tops.length - 1;
        }
        lineIndexes.push(lineIndex);
        word.dataset.line = String(lineIndex);
      });
    };

    const paint = (progress) => {
      const lineCount = Math.max(1, Math.max(...lineIndexes) + 1);
      words.forEach((word, index) => {
        const tone = word.dataset.tone;
        const lineIndex = Number(word.dataset.line || 0);
        const lineStart = lineCount <= 1 ? 0 : lineIndex / lineCount * 0.66;
        const wordStart = (index / Math.max(1, words.length - 1)) * 0.14;
        const local = ease(clamp((progress - lineStart - wordStart) / 0.28));
        const base = tone === 'accent' ? accent : black;
        const fromAlpha = tone === 'accent' ? 0.16 : 0.18;
        const toAlpha = tone === 'muted' ? 0.52 : 1;
        const alpha = fromAlpha + (toAlpha - fromAlpha) * local;
        word.style.color = color(base, alpha);
      });
    };

    let active = true;

    mapLines();
    paint(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 78%',
        end: 'bottom 34%',
        scrub: true,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          lineIndexes = [];
          mapLines();
          paint(self.progress);
        },
        onUpdate: (self) => paint(self.progress),
      });
    }, ref);

    const onResize = () => {
      if (!active) return;
      lineIndexes = [];
      mapLines();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);
    document.fonts?.ready?.then(onResize);

    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, deps);
  return ref;
}
