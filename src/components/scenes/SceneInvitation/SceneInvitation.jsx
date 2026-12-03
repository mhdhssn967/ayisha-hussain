import { useCountdown } from '../../../hooks/useCountdown';
import { downloadIcsFile, getGoogleMapsUrl } from '../../../utils/calendar';
import { IslamicBottomSkyline, LanternGarland } from '../../Doodles/Doodles';
import { PaperTexture } from '../../PaperTexture/PaperTexture';
import { TornEdge } from '../../TornEdge/TornEdge';
import './SceneInvitation.css';

export function SceneInvitation({
  isVisible,
  bride,
  groom,
  date,
  venue,
  calendarEvent,
  onBackToTop,
}) {
  const { days, hours, minutes, seconds, isToday } = useCountdown(date);

  return (
    <section
      className={`chapter scene-invite${isVisible ? ' is-visible' : ''}`}
      aria-label="Nikkah invitation details"
    >
      <TornEdge fill="#640d19" />

      <div className="chapter-bg">
        <PaperTexture tone="dark" />
        <div className="px-bg" style={{ position: 'absolute', inset: 0 }}>
          <LanternGarland />
          <IslamicBottomSkyline />
        </div>
      </div>

      <div className="chapter-stage-wrap">
        <div className="invite-inner px-mid">
          <div className="invite-reveal">
            <div className="invite-salam" lang="ar">
              السَّلَامُ عَلَيْكُمْ
            </div>
            <p className="invite-lead">
              With the blessings of Almighty Allah, we joyfully invite you to celebrate our Nikkah
            </p>
          </div>

          <div className="invite-reveal d2">
            <h2 className="invite-names">
              {bride} &amp; {groom}
            </h2>
          </div>

          <div className="invite-underline invite-reveal d2">
            <span>Insha Allah</span>
          </div>

          <div className="invite-details-row invite-reveal d3">
            <div className="invite-detail">
              <span className="invite-detail-k">Nikkah Ceremony</span>
              <strong>11:00 AM</strong>
            </div>
            <div className="invite-detail mid">
              <span className="invite-detail-k">Sunday</span>
              <strong>03 January, 2027</strong>
              <small>(1448 Rajab 25)</small>
            </div>
            <div className="invite-detail">
              <span className="invite-detail-k">Venue</span>
              <strong>Salwa Regency</strong>
              <small>Anjangadi</small>
            </div>
          </div>

          <div className="invite-cd-inline invite-reveal d3" id="cd">
            {isToday ? (
              <span>Today is the day. Alhamdulillah!</span>
            ) : (
              <>
                <span>
                  <b>{days}</b>d
                </span>
                <span>·</span>
                <span>
                  <b>{hours}</b>h
                </span>
                <span>·</span>
                <span>
                  <b>{minutes}</b>m
                </span>
                <span>·</span>
                <span>
                  <b>{seconds}</b>s
                </span>
              </>
            )}
          </div>

          <div className="invite-actions invite-reveal d4">
            <a
              className="btn"
              href={getGoogleMapsUrl(venue)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Maps
            </a>
            <button
              className="btn ghost"
              type="button"
              onClick={() => downloadIcsFile({ date, venue, ...calendarEvent })}
            >
              Add to calendar
            </button>
          </div>

          <p className="invite-closing-note invite-reveal d4">
            Please join us — your presence and blessings will make this occasion even more special.
          </p>

          <button type="button" className="invite-replay" onClick={onBackToTop}>
            ↑ Back to the beginning
          </button>
        </div>
      </div>
    </section>
  );
}
