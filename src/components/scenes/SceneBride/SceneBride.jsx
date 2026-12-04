import { CornerFlorals, ScatteredHearts } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneBride.css';

export function SceneBride({ isVisible, bride, traits, brideKidSrc, onUploadBrideKid }) {
  return (
    <section
      className={`chapter scene-bride${isVisible ? ' is-visible' : ''}`}
      aria-label={`Meet our bride ${bride}`}
    >
      <TornEdge fill="var(--paper-blush)" />

      <div className="chapter-bg">
        <PaperTexture tone="light" />
        <div className="px-bg" style={{ position: 'absolute', inset: 0 }}>
          <CornerFlorals color="rgba(200, 29, 37, 0.22)" />
          <ScatteredHearts
            strokeColor="rgba(200, 29, 37, 0.36)"
            fillColor="rgba(255, 255, 255, 0.45)"
          />
        </div>
      </div>

      <div className="chapter-stage-wrap">
        <div className="bride-stage">
          <div className="bride-header px-text">
            <h2 className="bride-title sticker-text-sm">Meet our bride</h2>
            <div className="bride-name script-sticker">{bride}</div>
          </div>

          <div className="bride-canvas-layer px-mid">
            <svg
              className="bride-arrows-svg"
              viewBox="0 0 360 640"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Extra doodles: rays, stars, sparkles, and accent dots */}
              <g fill="none" stroke="#c81d25" strokeWidth="1.8" strokeLinecap="round" opacity="0.72">
                <path d="M 46 68 L 50 56 M 58 64 L 66 56 M 36 74 L 26 70" />
                <path className="doodle-twinkle" d="M 314 114 L 316.5 122.5 L 325 125 L 316.5 127.5 L 314 136 L 311.5 127.5 L 303 125 L 311.5 122.5 Z" fill="#c81d25" stroke="none" />
                <circle cx="298" cy="144" r="1.8" fill="#c81d25" />
                <circle cx="328" cy="108" r="1.5" fill="#c81d25" />
                <circle cx="24" cy="242" r="1.8" fill="#c81d25" />
                <path className="doodle-twinkle d2" d="M 294 218 L 297 226 L 305 226 L 298.5 231 L 301 239 L 294 234 L 287 239 L 289.5 231 L 283 226 L 291 226 Z" />
              </g>

              <path
                className="dashed-arrow a1"
                d="M 88 282 C 88 264, 108 260, 98 248 C 88 236, 70 248, 78 260 C 84 268, 96 252, 78 234"
              />
              <path className="arrow-head a1" d="M 72 242 L 78 234 L 86 240" />

              <path className="dashed-arrow a2" d="M 140 338 C 166 340, 176 312, 198 308" />
              <path className="arrow-head a2" d="M 190 303 L 198 308 L 191 315" />

              <path
                className="dashed-arrow a3"
                d="M 156 410 C 176 426, 206 412, 196 392 C 190 380, 176 388, 184 398 C 190 404, 202 384, 212 376"
              />
              <path className="arrow-head a3" d="M 203 375 L 212 376 L 210 385" />

              <path className="dashed-arrow a4" d="M 164 476 C 178 486, 194 460, 212 456" />
              <path className="arrow-head a4" d="M 204 451 L 212 456 L 205 463" />

              <path className="dashed-arrow a5" d="M 166 544 C 186 558, 202 542, 222 544" />
              <path className="arrow-head a5" d="M 215 538 L 222 544 L 215 550" />
            </svg>

            {traits.slice(0, 5).map((trait, i) => (
              <div key={trait} className={`bride-trait t${i + 1}`}>
                {trait}
              </div>
            ))}

            <div className="bride-photo-wrap">
              <StickerPhoto
                className="bride-photo"
                variant="brideKid"
                src={brideKidSrc}
                alt={`${bride} as a child`}
                label={`Add ${bride}'s photo`}
                onUpload={onUploadBrideKid}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
