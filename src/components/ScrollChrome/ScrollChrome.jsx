import { forwardRef } from 'react';
import './ScrollChrome.css';

export const ScrollChrome = forwardRef(function ScrollChrome(_, ref) {
  return (
    <div className="scroll-progress-bar" aria-hidden="true">
      <div ref={ref} className="scroll-progress-fill" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
});
