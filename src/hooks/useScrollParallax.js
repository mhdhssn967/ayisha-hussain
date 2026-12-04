import { useEffect, useState } from 'react';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Sticky-stacked cinematic scroll engine:
 * Updates `--enter` (1->0), `--exit` (0->1), and the top progress bar directly
 * on DOM nodes via requestAnimationFrame — zero React re-renders during scroll.
 */
export function useScrollParallax(trackRefs, progressBarRef, enabled) {
  const [revealed, setRevealed] = useState(() => new Set());

  useEffect(() => {
    if (!enabled) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const docScrollable = document.documentElement.scrollHeight - vh;
      const pct = docScrollable > 0 ? clamp01(window.scrollY / docScrollable) : 0;

      if (progressBarRef?.current) {
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
      document.documentElement.style.setProperty('--scroll-deg', `${(pct * 720).toFixed(1)}deg`);
      document.body.classList.toggle('at-end', pct > 0.92);

      const tracks = trackRefs.current.filter(Boolean);
      if (!tracks.length) return;

      const rects = tracks.map((t) => t.getBoundingClientRect());
      document.body.classList.toggle('scroll-gold', rects[3] ? rects[3].top < vh * 0.65 : false);

      let activeIdx = 0;
      for (let i = 0; i < rects.length; i++) {
        if (rects[i].top < vh * 0.5) activeIdx = i;
      }
      document.documentElement.style.setProperty('--active-step', String(activeIdx));
      document.body.dataset.step = String(activeIdx);
      const newlyVisible = [];

      for (let i = 0; i < tracks.length; i++) {
        const track = tracks[i];
        const rect = rects[i];

        const enter = i === 0 ? 0 : clamp01(rect.top / vh);
        const dwell = Math.max(1, rect.height - vh);
        const progress = clamp01(-rect.top / dwell);
        let exit = 0;
        if (i < tracks.length - 1) {
          exit = clamp01((vh - rects[i + 1].top) / vh);
        }

        if (reduce) {
          track.style.setProperty('--enter', '0');
          track.style.setProperty('--exit', '0');
          track.style.setProperty('--progress', '1');
        } else {
          track.style.setProperty('--enter', enter.toFixed(4));
          track.style.setProperty('--exit', exit.toFixed(4));
          track.style.setProperty('--progress', progress.toFixed(4));
        }

        track.classList.toggle('is-active', enter < 0.4 && exit < 0.4);
        track.classList.toggle('is-hidden', !reduce && (enter >= 0.99 || exit >= 0.99));
        track.classList.toggle('step-1', reduce || progress >= 0.06);
        track.classList.toggle('step-2', reduce || progress >= 0.16);
        track.classList.toggle('step-3', reduce || progress >= 0.26);
        track.classList.toggle('step-4', reduce || progress >= 0.36);
        track.classList.toggle('step-5', reduce || progress >= 0.46);

        if (enter < 0.08) {
          newlyVisible.push(i);
        }
      }

      if (newlyVisible.length) {
        setRevealed((prev) => {
          let changed = false;
          for (let j = 0; j < newlyVisible.length; j++) {
            if (!prev.has(newlyVisible[j])) {
              changed = true;
              break;
            }
          }
          if (!changed) return prev;
          const next = new Set(prev);
          newlyVisible.forEach((idx) => next.add(idx));
          return next;
        });
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled, progressBarRef, trackRefs]);

  return { revealed };
}
