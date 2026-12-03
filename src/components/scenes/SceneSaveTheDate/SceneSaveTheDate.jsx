import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { StickerPhoto } from '../../StickerPhoto/StickerPhoto';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneSaveTheDate.css';

export function SceneSaveTheDate({
  isVisible,
  groom,
  bride,
  saveTheDate,
  couple2Src,
  onUploadCouple2,
}) {
  return (
    <section
      className={`chapter scene-save${isVisible ? ' is-visible' : ''}`}
      aria-label={`Save the date ${saveTheDate.day}${saveTheDate.ordinal} ${saveTheDate.rest}`}
    >
      <TornEdge fill="var(--paper-maroon)" />

      <div className="chapter-bg">
        <PaperTexture tone="dark" />
      </div>

      <div className="chapter-stage-wrap">
        <div className="save-stage">
          <div className="save-text px-text">
            <p className="save-lead">These kids are getting married !</p>
            <h2 className="save-heading">Save the Date</h2>
            <div className="save-date">
              {saveTheDate.day}
              <sup>{saveTheDate.ordinal}</sup>
              {saveTheDate.rest}
            </div>
          </div>

          <div className="px-fg" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <div className="save-photo-wrap">
              <StickerPhoto
                className="save-photo"
                variant="couple2"
                src={couple2Src}
                alt={`${groom} and ${bride} smiling together`}
                label="Add couple photo 2"
                onUpload={onUploadCouple2}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
