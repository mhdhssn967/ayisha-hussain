import './PaperTexture.css';

export function PaperTextureDefs() {
  return (
    <svg className="paper-texture-defs" aria-hidden="true">
      <defs>
        <filter id="crumpled-paper-filter" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.016 0.022"
            numOctaves="5"
            seed="11"
            result="noise"
          />
          <feDiffuseLighting in="noise" lightingColor="#ffffff" surfaceScale="4.2" result="lit">
            <feDistantLight azimuth="42" elevation="55" />
          </feDiffuseLighting>
        </filter>
      </defs>
    </svg>
  );
}

export function PaperTexture({ tone = 'light' }) {
  return (
    <div className={`paper-texture-layer tone-${tone}`} aria-hidden="true">
      <svg className="paper-texture-svg" preserveAspectRatio="none">
        <rect width="100%" height="100%" filter="url(#crumpled-paper-filter)" />
      </svg>
      <div className="paper-sheen" />
    </div>
  );
}
