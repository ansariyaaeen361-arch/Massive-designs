import { useEffect, useRef, useState } from 'react';

export default function HeroFilm() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    let cancelled = false;
    let teardown = () => {};

    const start = () => {
      if (cancelled) return;

      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isPhone = window.matchMedia('(max-width: 720px) and (orientation: portrait)').matches;
      video.src = isPhone ? '/video/hero-phone.mp4' : '/video/hero-desktop.mp4';

      let off = calm || navigator.connection?.saveData === true;
      let visible = true;

      const sync = () => {
        if (off || !visible || document.hidden) {
          video.pause();
        } else {
          video.play().catch(() => setPaused(true));
        }
      };

      const onPlay = () => setPaused(false);
      const onPause = () => setPaused(true);
      video.addEventListener('play', onPlay);
      video.addEventListener('pause', onPause);
      document.addEventListener('visibilitychange', sync);

      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(video);

      sync();

      teardown = () => {
        video.removeEventListener('play', onPlay);
        video.removeEventListener('pause', onPause);
        document.removeEventListener('visibilitychange', sync);
        observer.disconnect();
      };
    };

    // Defer the video fetch/decode until the browser is idle (or shortly after
    // load on browsers without requestIdleCallback) so it doesn't compete with
    // first paint and interactivity for bandwidth and main-thread time.
    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(start, { timeout: 2000 })
        : window.setTimeout(start, 800);

    return () => {
      cancelled = true;
      if ('requestIdleCallback' in window) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      teardown();
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="drive" role="img" aria-label="Sunset over the city skyline and freeway">
      <div>
        <video ref={videoRef} muted loop playsInline preload="none" />
      </div>
      <button
        type="button"
        className={`drive-toggle${paused ? ' is-paused' : ''}`}
        aria-label={paused ? 'Play the background film' : 'Pause the background film'}
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path className="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          <path className="i-play" d="M8 5l11 7-11 7z" />
        </svg>
      </button>
    </div>
  );
}
