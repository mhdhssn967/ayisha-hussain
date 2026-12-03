import './ScrollChrome.css';

export function ScrollChrome({ scrollProgress }) {
  return (
    <div className="scroll-progress-bar" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </div>
  );
}
