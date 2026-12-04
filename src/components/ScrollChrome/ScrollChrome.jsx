import { forwardRef } from 'react';
import './ScrollChrome.css';

export const ScrollChrome = forwardRef(function ScrollChrome(_, ref) {
  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true">
        <div ref={ref} className="scroll-progress-fill" style={{ transform: 'scaleX(0)' }} />
      </div>
      <div className="scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </>
  );
});
