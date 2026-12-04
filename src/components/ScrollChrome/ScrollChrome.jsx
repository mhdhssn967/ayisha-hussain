import { forwardRef, useEffect, useRef } from 'react';
import './ScrollChrome.css';

export const ScrollChrome = forwardRef(function ScrollChrome({ onJumpTo }, ref) {
  const mandalaRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    let angle = 0;
    let extraVel = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      extraVel = Math.min(360, extraVel + dy * 1.4);
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      extraVel *= Math.pow(0.06, dt); // smooth deceleration
      if (extraVel < 0.2) extraVel = 0;
      angle = (angle + (14 + extraVel) * dt) % 360;
      if (mandalaRef.current) {
        mandalaRef.current.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true">
        <div ref={ref} className="scroll-progress-fill" style={{ transform: 'scaleX(0)' }} />
      </div>
      <div className="scroll-indicator">
        <div className="scroll-stepper">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} style={{ display: 'contents' }}>
              <button
                type="button"
                className="scroll-step-node"
                onClick={() => onJumpTo?.(n - 1)}
                aria-label={`Go to page ${n}`}
              >
                {n}
              </button>
              {n < 5 && <span className="scroll-step-gap" />}
            </span>
          ))}
          <div className="scroll-mandala-runner">
            <svg
              ref={mandalaRef}
              className="scroll-mandala"
              viewBox="0 0 60 60"
              width="34"
              height="34"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="30" cy="30" r="14" strokeWidth="1.2" opacity="0.9" />
              <circle cx="30" cy="30" r="18" strokeWidth="0.9" strokeDasharray="1.5 2.5" opacity="0.75" />
              {spokes.map((deg) => (
                <g key={deg} transform={`rotate(${deg} 30 30)`}>
                  <path d="M 27.5 20 Q 30 13 32.5 20" strokeWidth="1.1" />
                  <path d="M 25 14 C 26 8 28.5 6.5 30 4.5 C 31.5 6.5 34 8 35 14" strokeWidth="1.35" />
                  <circle cx="30" cy="2.6" r="1.1" fill="currentColor" stroke="none" />
                </g>
              ))}
            </svg>
          </div>
        </div>
        <svg className="scroll-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </>
  );
});
