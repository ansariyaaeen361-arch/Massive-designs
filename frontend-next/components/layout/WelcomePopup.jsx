import { useEffect, useRef, useState } from 'react';
import { HiX } from 'react-icons/hi';
import { gsap } from '../../lib/gsap';
import { trackEvent } from '../../lib/analytics';

const STORAGE_KEY = 'welcomeSeen';
const MIN_DESKTOP_WIDTH = 768;
const SCROLL_DEPTH_THRESHOLD = 0.5;

export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (window.location.pathname.startsWith('/dashboard')) return;
    if (window.localStorage.getItem(STORAGE_KEY) || window.innerWidth < MIN_DESKTOP_WIDTH) return;

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const depth = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (depth >= SCROLL_DEPTH_THRESHOLD) {
        window.localStorage.setItem(STORAGE_KEY, '1');
        setOpen(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add('welcome-popup-open');
      trackEvent('welcome_popup_shown', { source: 'welcome_popup' });
      gsap.set(rootRef.current, { pointerEvents: 'auto' });
      gsap.to(rootRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' },
      );
    }
    return () => document.body.classList.remove('welcome-popup-open');
  }, [open]);

  const handleCtaClick = () => {
    trackEvent('call_click', { source: 'welcome_popup' });
  };

  const handleClose = (method) => {
    trackEvent('welcome_popup_closed', { source: 'welcome_popup', method });
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      overwrite: 'auto',
      onComplete: () => {
        gsap.set(rootRef.current, { pointerEvents: 'none' });
        setOpen(false);
      },
    });
  };

  if (!open) return null;

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-[80] opacity-0">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => handleClose('backdrop')} />
      <div className="relative flex h-full items-center justify-center overflow-y-auto p-4 py-10">
        <div
          ref={panelRef}
          className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0c10] p-8 pt-16 text-center sm:p-10 sm:pt-16"
        >
          <button
            type="button"
            aria-label="Close popup"
            onClick={() => handleClose('button')}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg transition-colors hover:border-primary hover:bg-primary/20 hover:text-primary"
          >
            <HiX className="text-xl" />
          </button>

          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Join the Massive Family</p>
          <h3 className="mt-4 text-2xl text-white sm:text-3xl">Your first design is on us.</h3>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Let&rsquo;s create something your business deserves. No commitment. Just good design.
          </p>

          <a
            href="/contact/"
            onClick={handleCtaClick}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-wide text-black transition-transform duration-300 hover:-translate-y-1"
          >
            Get My Free Design
          </a>

          <p className="mt-5 text-xs text-white/40">New clients only. One complimentary design concept.</p>
        </div>
      </div>
    </div>
  );
}
