import { useEffect, useState } from 'react';

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Sticky-stacked cinematic scroll engine:
 * For each `.chapter-track` wrapper, computes continuous:
 *  - `--enter` (1 -> 0): as this chapter rises from the bottom of the viewport
 *  - `--exit`  (0 -> 1): while this chapter stays pinned as the next chapter slides over it
 * Updates CSS variables directly on DOM nodes at 60/120fps without React re-renders.
 */
export function useScrollParallax(trackRefs, enabled) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set());
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastActive = -1;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const docScrollable = document.documentElement.scrollHeight - vh;
      const pct = docScrollable > 0 ? clamp01(window.scrollY / docScrollable) : 0;
      setScrollProgress(pct);

      const tracks = trackRefs.current.filter(Boolean);
      if (!tracks.length) return;

      const rects = tracks.map((t) => t.getBoundingClientRect());
      let currentActive = 0;
      const newlyVisible = [];

      for (let i = 0; i < tracks.length; i++) {
        const track = tracks[i];
        const rect = rects[i];

        // Enter progress: 1 while below viewport, 0 once arrived at top=0
        const enter = i === 0 ? 0 : clamp01(rect.top / vh);

        // Exit progress: 0 while active, 1 as next track rises from vh -> 0 over this pinned chapter
        let exit = 0;
        if (i < tracks.length - 1) {
          const nextRect = rects[i + 1];
          exit = clamp01((vh - nextRect.top) / vh);
        }

        if (reduce) {
          track.style.setProperty('--enter', '0');
          track.style.setProperty('--exit', '0');
        } else {
          track.style.setProperty('--enter', enter.toFixed(4));
          track.style.setProperty('--exit', exit.toFixed(4));
        }

        if (enter < 0.52) {
          newlyVisible.push(i);
        }
        if (enter < 0.45) {
          currentActive = i;
        }
      }

      if (currentActive !== lastActive) {
        lastActive = currentActive;
        setActiveIndex(currentActive);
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
  }, [enabled, trackRefs]);

  return { activeIndex, revealed, scrollProgress };
}
