import { IslamicTopBanner, SparkleCluster } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneFoundEachOther.css';

export function SceneFoundEachOther({
  isVisible,
  groom,
  bride,
  brideAdultSrc,
  groomAdultSrc,
  onUploadBrideAdult,
  onUploadGroomAdult,
}) {
  return (
    <section
      className={`chapter scene-found${isVisible ? ' is-visible' : ''}`}
      aria-label="And somehow they found each other"
    >
      <TornEdge fill="var(--paper-navy)" />

      <div className="chapter-bg">
        <PaperTexture tone="dark" />
        <div className="px-bg" style={{ position: 'absolute', inset: 0 }}>
          <IslamicTopBanner />
          <SparkleCluster />
        </div>
      </div>

      <div className="chapter-stage-wrap">
        <div className="found-stage">
          <div className="found-text px-text">
            <p className="found-lead">and somehow they found</p>
            <h2 className="found-heading" aria-label="Each Other">
              <span className="found-word w1">Each</span>
              <span className="found-word w2">Other</span>
            </h2>
            <p className="found-arabic" lang="ar">
              وَخَلَقْنَاكُمْ أَزْوَاجًا
            </p>
            <p className="found-sub">
              &ldquo;And We created you in pairs.&rdquo;
              <br />
              Two different worlds, one shared dua,
              <br />
              and every little road led right here.
            </p>
          </div>

          <div className="px-fg" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <div className="found-photo-wrap">
              <StickerPhoto
                className="found-person bride"
                variant="couple1"
                src={brideAdultSrc}
                alt={bride}
                label={`Change ${bride}'s photo`}
                onUpload={onUploadBrideAdult}
              />
              <StickerPhoto
                className="found-person groom"
                variant="couple1"
                src={groomAdultSrc}
                alt={groom}
                label={`Change ${groom}'s photo`}
                onUpload={onUploadGroomAdult}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
