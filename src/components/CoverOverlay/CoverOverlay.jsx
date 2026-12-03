import { IslamicTopBanner } from '../Doodles/Doodles';
import './CoverOverlay.css';

export function CoverOverlay({ isClosing, monogram = ['A', 'H'], groom, bride, onStart }) {
  return (
    <div className={`cover-overlay${isClosing ? ' is-closing' : ''}`}>
      {/* Left & Right velvet crimson curtains */}
      <div className="cover-curtain left" aria-hidden="true">
        <div className="curtain-pattern" />
        <div className="curtain-folds" />
      </div>
      <div className="cover-curtain right" aria-hidden="true">
        <div className="curtain-pattern" />
        <div className="curtain-folds" />
      </div>

      {/* Top Islamic mandala & lantern banner */}
      <div className="cover-top-decor" aria-hidden="true">
        <IslamicTopBanner />
      </div>

      {/* Bottom Islamic gold arch & filigree border */}
      <div className="cover-bottom-decor" aria-hidden="true">
        <svg viewBox="0 0 360 80" preserveAspectRatio="none">
          <defs>
            <linearGradient id="cbot-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b98f2e" />
              <stop offset="50%" stopColor="#ffe599" />
              <stop offset="100%" stopColor="#b98f2e" />
            </linearGradient>
          </defs>
          <path
            d="M0,78 L0,52 Q90,12 180,38 Q270,12 360,52 L360,78 Z"
            fill="rgba(74, 7, 18, 0.72)"
            stroke="url(#cbot-gold)"
            strokeWidth="1.6"
          />
          <path
            d="M0,60 Q90,22 180,46 Q270,22 360,60"
            fill="none"
            stroke="rgba(230, 195, 106, 0.45)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle cx="180" cy="42" r="4" fill="url(#cbot-gold)" />
          <circle cx="90" cy="30" r="2.5" fill="url(#cbot-gold)" />
          <circle cx="270" cy="30" r="2.5" fill="url(#cbot-gold)" />
        </svg>
      </div>

      <div className="cover-content">
        <div className="cover-eyebrow">You are invited</div>
        <div className="cover-names">
          {bride} &amp; {groom}
        </div>
        <div className="cover-tagline">Two little hearts, one big forever</div>
        <button
          id="seal"
          className="cover-seal"
          type="button"
          aria-label="Open the invitation"
          onClick={onStart}
        >
          <svg className="cover-seal-svg" viewBox="0 0 140 140" aria-hidden="true">
            <defs>
              <linearGradient id="seal-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff0b3" />
                <stop offset="50%" stopColor="#e6c36a" />
                <stop offset="100%" stopColor="#9c721b" />
              </linearGradient>
              <radialGradient id="seal-ruby" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#b01c31" />
                <stop offset="70%" stopColor="#640d19" />
                <stop offset="100%" stopColor="#3d050d" />
              </radialGradient>
            </defs>
            {/* 8-pointed Islamic star (Rub el Hizb) — animated magical lock layers */}
            <rect
              className="seal-ring-bottom"
              x="26"
              y="26"
              width="88"
              height="88"
              rx="10"
              fill="url(#seal-ruby)"
              stroke="url(#seal-gold)"
              strokeWidth="2.4"
            />
            <rect
              className="seal-ring-top"
              x="26"
              y="26"
              width="88"
              height="88"
              rx="10"
              fill="url(#seal-ruby)"
              stroke="url(#seal-gold)"
              strokeWidth="2.4"
            />
            <circle
              className="seal-ring-inner"
              cx="70"
              cy="70"
              r="38"
              fill="url(#seal-ruby)"
              stroke="url(#seal-gold)"
              strokeWidth="1.4"
            />
            <circle
              cx="70"
              cy="70"
              r="33"
              fill="none"
              stroke="rgba(255, 229, 153, 0.45)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          </svg>
          <span className="cover-seal-text">
            {monogram[0]}
            <span>&amp;</span>
            {monogram[1]}
          </span>
          <span className="cover-tap-hand" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <path
                d="M14 4a2.2 2.2 0 0 1 2.2 2.2v8.1c.6-.3 1.4-.4 2.1-.1.8.3 1.3.9 1.5 1.6.6-.2 1.3-.2 2 .1.7.3 1.2.9 1.4 1.6.6-.1 1.2 0 1.7.3.7.4 1.1 1.2 1.1 2.1v3.7c0 3.5-2.6 6.4-6.1 6.4h-2.8c-2.6 0-4.9-1.5-6-3.8l-2.5-5.2a2.1 2.1 0 0 1 .9-2.8c.9-.4 2-.1 2.6.8l.9 1.5V6.2A2.2 2.2 0 0 1 14 4Z"
                fill="#fff5d6"
                stroke="#8e1530"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
        <div className="cover-hint">Tap the seal to open</div>
      </div>
    </div>
  );
}
