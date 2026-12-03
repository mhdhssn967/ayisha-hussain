import { CornerFlorals } from '../Doodles/Doodles';
import { PaperTexture } from '../PaperTexture/PaperTexture';
import './CoverOverlay.css';

export function CoverOverlay({ isClosing, monogram = ['H', 'A'], groom, bride, onStart }) {
  return (
    <div className={`cover-overlay${isClosing ? ' is-closing' : ''}`}>
      <div className="chapter-bg">
        <PaperTexture tone="light" />
        <CornerFlorals />
      </div>
      <div className="cover-frame" aria-hidden="true" />
      <div className="cover-content">
        <div className="cover-eyebrow">You are invited</div>
        <div className="cover-names script-sticker">
          {groom} &amp; {bride}
        </div>
        <div className="cover-tagline">Two little hearts, one big forever</div>
        <button
          id="seal"
          className="cover-seal"
          type="button"
          aria-label="Open the invitation"
          onClick={onStart}
        >
          {monogram[0]}
          <span>&amp;</span>
          {monogram[1]}
        </button>
        <div className="cover-hint">Tap the seal to open</div>
      </div>
    </div>
  );
}
