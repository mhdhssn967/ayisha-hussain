import { CornerFlorals, ScatteredHearts } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneGroom.css';

export function SceneGroom({ isVisible, groom, traits, groomKidSrc, onUploadGroomKid }) {
  return (
    <section
      className={`chapter scene-groom${isVisible ? ' is-visible' : ''}`}
      aria-label={`Meet our groom ${groom}`}
    >
      <TornEdge fill="var(--paper-sky)" />

      <div className="chapter-bg">
        <PaperTexture tone="light" />
        <div className="px-bg" style={{ position: 'absolute', inset: 0 }}>
          <CornerFlorals color="rgba(20, 86, 184, 0.22)" />
          <ScatteredHearts
            strokeColor="rgba(20, 86, 184, 0.36)"
            fillColor="rgba(255, 255, 255, 0.45)"
          />
        </div>
      </div>

      <div className="chapter-stage-wrap">
        <div className="groom-stage">
          <div className="groom-header px-text">
            <h2 className="groom-title sticker-text-sm">Meet our groom</h2>
            <div className="groom-name script-sticker">{groom}</div>
          </div>

          <div className="groom-canvas-layer px-mid">
            <svg
              className="groom-arrow-svg"
              viewBox="0 0 360 640"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Extra doodles: rays, stars, sparkles, and accent dots */}
              <g fill="none" stroke="#1456b8" strokeWidth="1.8" strokeLinecap="round" opacity="0.72">
                <path d="M 46 68 L 50 56 M 58 64 L 66 56 M 36 74 L 26 70" />
                <path
                  className="doodle-twinkle"
                  d="M 314 114 L 316.5 122.5 L 325 125 L 316.5 127.5 L 314 136 L 311.5 127.5 L 303 125 L 311.5 122.5 Z"
                  fill="#1456b8"
                  stroke="none"
                />
                <circle cx="298" cy="144" r="1.8" fill="#1456b8" />
                <circle cx="328" cy="108" r="1.5" fill="#1456b8" />
                <circle cx="24" cy="242" r="1.8" fill="#1456b8" />
                <path
                  className="doodle-twinkle d2"
                  d="M 294 218 L 297 226 L 305 226 L 298.5 231 L 301 239 L 294 234 L 287 239 L 289.5 231 L 283 226 L 291 226 Z"
                />
              </g>

              {/* 5 curved dashed arrows matching Bride page */}
              <path
                className="groom-dashed ga1"
                d="M 88 256 C 88 244, 106 240, 96 230 C 88 222, 72 230, 78 240 C 84 246, 94 234, 78 220"
              />
              <path className="groom-arrow-head ga1" d="M 72 228 L 78 220 L 86 226" />

              <path className="groom-dashed ga2" d="M 140 338 C 166 340, 176 312, 198 308" />
              <path className="groom-arrow-head ga2" d="M 190 303 L 198 308 L 191 315" />

              <path
                className="groom-dashed ga3"
                d="M 156 410 C 176 426, 206 412, 196 392 C 190 380, 176 388, 184 398 C 190 404, 202 384, 212 376"
              />
              <path className="groom-arrow-head ga3" d="M 203 375 L 212 376 L 210 385" />

              <path className="groom-dashed ga4" d="M 164 476 C 178 486, 194 460, 212 456" />
              <path className="groom-arrow-head ga4" d="M 204 451 L 212 456 L 205 463" />

              <path className="groom-dashed ga5" d="M 166 544 C 186 558, 202 542, 222 544" />
              <path className="groom-arrow-head ga5" d="M 215 538 L 222 544 L 215 550" />
            </svg>

            {traits.slice(0, 5).map((trait, i) => (
              <div key={trait} className={`groom-trait gt${i + 1}`}>
                {trait}
              </div>
            ))}

            <div className="groom-photo-wrap">
              <StickerPhoto
                className="groom-photo"
                variant="groomKid"
                src={groomKidSrc}
                alt={`${groom} as a child`}
                label={`Add ${groom}'s photo`}
                onUpload={onUploadGroomKid}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
