import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

const INTERACTIVE = 'a, button, [role="button"], summary, select, input[type="checkbox"], input[type="radio"], input[type="submit"], label';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]';
const GLOW = '[class*="bg-white/5"], .glass-tile';

export default function PointerFX() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const cursor = cursorRef.current;
    const html = document.documentElement;
    html.classList.add('has-custom-cursor');

    gsap.set(cursor, { x: -200, y: -200 });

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

      gsap.set(cursor, { x: e.clientX, y: e.clientY });

      cursor.classList.toggle('is-hover', !!target?.closest(INTERACTIVE));
      cursor.classList.toggle('is-text', !!target?.closest(TEXT_FIELD));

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
      cursor.style.opacity = '';
      last = e;
      if (!frame) frame = requestAnimationFrame(process);
    };
    const onDown = () => cursor.classList.add('is-down');
    const onUp = () => cursor.classList.remove('is-down');
    const onLeave = () => {
      cursor.style.opacity = '0';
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
    <div ref={cursorRef} aria-hidden="true" className="fx-cursor">
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path
          d="M4 2.5 L4 18.2 L8.1 14.6 L11 21.3 L13.9 20 L11 13.3 L17 13.3 Z"
          className="fx-cursor-fill"
          stroke="rgba(0,0,0,0.45)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
