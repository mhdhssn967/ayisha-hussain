import { forwardRef } from 'react';
import { CornerFlorals, Scene1Doodles } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import './SceneOnceUpon.css';

export const SceneOnceUpon = forwardRef(function SceneOnceUpon(
  {
    isVisible,
    groom,
    bride,
    brideKidSrc,
    groomKidSrc,
    onUploadBrideKid,
    onUploadGroomKid,
  },
  ref
) {
  return (
    <section
      className={`chapter scene-once${isVisible ? ' is-visible' : ''}`}
      aria-label="Once upon a time"
    >
      <div className="chapter-bg">
        <PaperTexture tone="light" />
        <div className="px-bg" style={{ position: 'absolute', inset: 0 }}>
          <CornerFlorals />
        </div>
      </div>

      <div className="chapter-stage-wrap">
        <div className="once-stage">
          <div className="px-mid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <Scene1Doodles />
          </div>

          <div className="once-hero-cluster px-fg">
            <div className="once-kids-row">
              <StickerPhoto
                className="once-kid bride"
                variant="brideKid"
                src={brideKidSrc}
                alt={`${bride} as a child`}
                label={`Add ${bride}'s kid photo`}
                onUpload={onUploadBrideKid}
              />
              <StickerPhoto
                className="once-kid groom"
                variant="groomKid"
                src={groomKidSrc}
                alt={`${groom} as a child`}
                label={`Add ${groom}'s kid photo`}
                onUpload={onUploadGroomKid}
              />
            </div>

            <h1 className="once-title sticker-text" aria-label="Once upon a time">
              <span className="once-title-row">
                <span className="once-word w1">Once</span>
                <span className="once-word w2">upon</span>
                <span className="once-word big-a w3">A</span>
              </span>
              <span className="once-word time w4">time</span>
            </h1>
          </div>

          <div className="once-captions px-text">
            <p className="once-line l1">there were 2 tiny humans</p>
            <p className="once-line l2">living completely separate lives</p>
            <p className="once-line l3">with no idea that they</p>
            <p className="once-line l4">were about to meet</p>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            Scroll to continue ↓
          </div>
        </div>
      </div>
    </section>
  );
});
