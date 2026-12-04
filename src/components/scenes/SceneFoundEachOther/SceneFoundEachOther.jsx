import { useEffect, useState } from 'react';
import { IslamicTopBanner, SparkleCluster } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneFoundEachOther.css';

const SUB_TEXT =
  '“And We created you in pairs.”\nTwo different worlds, one shared dua,\nand every little road led right here.';

export function SceneFoundEachOther({
  isVisible,
  groom,
  bride,
  brideAdultSrc,
  groomAdultSrc,
  onUploadBrideAdult,
  onUploadGroomAdult,
}) {
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return undefined;
    let intervalId = 0;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((c) => {
          if (c >= SUB_TEXT.length) {
            window.clearInterval(intervalId);
            return c;
          }
          return c + 1;
        });
      }, 28);
    }, 1550);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(intervalId);
    };
  }, [isVisible]);

  const typedLines = SUB_TEXT.slice(0, typedCount).split('\n');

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
            <p className="found-sub" aria-label={SUB_TEXT.replace(/\n/g, ' ')}>
              {typedLines.map((line, idx) => (
                <span key={idx}>
                  {line}
                  {idx < typedLines.length - 1 && <br />}
                </span>
              ))}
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
