import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

const INTERACTIVE = 'a, button, [role="button"], summary, select, input[type="checkbox"], input[type="radio"], input[type="submit"], label';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]';
const GLOW = '[class*="bg-white/5"], .glass-tile';

export default function PointerFX() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const html = document.documentElement;
    html.classList.add('has-custom-cursor');

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -200, y: -200 });

    let glowEl = null;
    let glowRect = null;
    let last = null;
    let frame = 0;
    let dirty = true;
    const markDirty = () => {
      dirty = true;
    };

    const process = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;
      const refresh = dirty;
      dirty = false;

      gsap.set(dot, { x: e.clientX, y: e.clientY });
      gsap.set(ring, { x: e.clientX, y: e.clientY });

      ring.classList.toggle('is-hover', !!target?.closest(INTERACTIVE));
      const isText = !!target?.closest(TEXT_FIELD);
      ring.classList.toggle('is-text', isText);
      dot.classList.toggle('is-text', isText);

      const glowCard = target?.closest(GLOW);
      if (glowCard) {
        if (glowCard !== glowEl || refresh) {
          glowEl = glowCard;
          glowRect = glowCard.getBoundingClientRect();
        }
        glowCard.style.setProperty('--gx', `${e.clientX - glowRect.left}px`);
        glowCard.style.setProperty('--gy', `${e.clientY - glowRect.top}px`);
      }
    };

    const onMove = (e) => {
      ring.style.opacity = '';
      dot.style.opacity = '';
      last = e;
      if (!frame) frame = requestAnimationFrame(process);
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', markDirty, { passive: true });
    window.addEventListener('resize', markDirty);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      html.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="fx-ring" />
      <div ref={dotRef} aria-hidden="true" className="fx-dot" />
    </>
  );
}
