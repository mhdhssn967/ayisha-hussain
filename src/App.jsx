import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_CONFIG } from './config/wedding';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { useScrollParallax } from './hooks/useScrollParallax';
import { enterFullscreen } from './utils/fullscreen';
import { PaperTextureDefs } from './components/PaperTexture/PaperTexture';
import { CoverOverlay } from './components/CoverOverlay/CoverOverlay';
import { ScrollChrome } from './components/ScrollChrome/ScrollChrome';
import { ParticleCanvas } from './components/ParticleCanvas/ParticleCanvas';
import { SceneOnceUpon } from './components/scenes/SceneOnceUpon/SceneOnceUpon';
import { SceneBride } from './components/scenes/SceneBride/SceneBride';
import { SceneGroom } from './components/scenes/SceneGroom/SceneGroom';
import { SceneFoundEachOther } from './components/scenes/SceneFoundEachOther/SceneFoundEachOther';
import { SceneInvitation } from './components/scenes/SceneInvitation/SceneInvitation';

export default function App() {
  const particlesRef = useRef(null);
  const progressBarRef = useRef(null);
  const coverTimerRef = useRef(0);
  const trackRefs = useRef([]);

  const [hasStarted, setHasStarted] = useState(false);
  const [curtainOpened, setCurtainOpened] = useState(false);
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [photos, setPhotos] = useState(() => ({ ...WEDDING_CONFIG.images }));

  const music = useBackgroundMusic(WEDDING_CONFIG.music);
  const { revealed } = useScrollParallax(trackRefs, progressBarRef, curtainOpened);

  const registerTrack = useCallback(
    (index) => (node) => {
      trackRefs.current[index] = node;
    },
    []
  );

  // Lock page scrolling until the curtain opens and the first page finishes appearing
  useEffect(() => {
    document.body.classList.toggle('locked', !scrollUnlocked);
    return () => {
      document.body.classList.remove('locked');
    };
  }, [scrollUnlocked]);

  useEffect(() => {
    if (!curtainOpened) return undefined;
    const t = window.setTimeout(() => setScrollUnlocked(true), 2200);
    return () => window.clearTimeout(t);
  }, [curtainOpened]);

  const foundRevealed = revealed.has(3);
  useEffect(() => {
    if (!foundRevealed) return undefined;
    setScrollUnlocked(false);
    const t = window.setTimeout(() => setScrollUnlocked(true), 3800);
    return () => window.clearTimeout(t);
  }, [foundRevealed]);

  useEffect(() => {
    // Preload & decode all configured photos upfront for stutter-free scrolling
    Object.values(WEDDING_CONFIG.images).forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
      if (img.decode) img.decode().catch(() => {});
    });
    return () => {
      window.clearTimeout(coverTimerRef.current);
    };
  }, []);

  const handleStart = () => {
    if (hasStarted) return;
    music.start();
    enterFullscreen();
    setHasStarted(true);
    particlesRef.current?.burst(window.innerWidth / 2, window.innerHeight / 2, 75);

    window.clearTimeout(coverTimerRef.current);
    coverTimerRef.current = window.setTimeout(() => {
      setCurtainOpened(true);
      setShowCover(false);
    }, 3400);
  };

  const handleJumpTo = (index) => {
    const target = trackRefs.current[index];
    if (target) {
      window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    }
  };

  const handlePhotoUpload = (key) => (dataUrl) => {
    setPhotos((prev) => ({ ...prev, [key]: dataUrl }));
  };

  const handleCelebrate = (x, y) => {
    particlesRef.current?.burst(x, y, 110);
  };

  return (
    <>
      <PaperTextureDefs />

      <main className="scrapbook-page">
        <div className="chapter-track" ref={registerTrack(0)} style={{ zIndex: 1 }}>
          <SceneOnceUpon
            isVisible={revealed.has(0)}
            groom={WEDDING_CONFIG.couple.groom}
            bride={WEDDING_CONFIG.couple.bride}
            brideKidSrc={photos.brideKid}
            groomKidSrc={photos.groomKid}
            onUploadBrideKid={handlePhotoUpload('brideKid')}
            onUploadGroomKid={handlePhotoUpload('groomKid')}
          />
        </div>

        <div className="chapter-track" ref={registerTrack(1)} style={{ zIndex: 2 }}>
          <SceneBride
            isVisible={revealed.has(1)}
            bride={WEDDING_CONFIG.couple.bride}
            traits={WEDDING_CONFIG.brideTraits}
            brideKidSrc={photos.brideKid}
            onUploadBrideKid={handlePhotoUpload('brideKid')}
          />
        </div>

        <div className="chapter-track" ref={registerTrack(2)} style={{ zIndex: 3 }}>
          <SceneGroom
            isVisible={revealed.has(2)}
            groom={WEDDING_CONFIG.couple.groom}
            traits={WEDDING_CONFIG.groomTraits}
            groomKidSrc={photos.groomKid}
            onUploadGroomKid={handlePhotoUpload('groomKid')}
          />
        </div>

        <div className="chapter-track" ref={registerTrack(3)} style={{ zIndex: 4 }}>
          <SceneFoundEachOther
            isVisible={revealed.has(3)}
            groom={WEDDING_CONFIG.couple.groom}
            bride={WEDDING_CONFIG.couple.bride}
            brideAdultSrc={photos.brideAdult}
            groomAdultSrc={photos.groomAdult}
            onUploadBrideAdult={handlePhotoUpload('brideAdult')}
            onUploadGroomAdult={handlePhotoUpload('groomAdult')}
          />
        </div>

        <div className="chapter-track is-final" ref={registerTrack(4)} style={{ zIndex: 5 }}>
          <SceneInvitation
            isVisible={revealed.has(4)}
            bismillah={WEDDING_CONFIG.bismillah}
            groom={WEDDING_CONFIG.couple.groom}
            bride={WEDDING_CONFIG.couple.bride}
            saveTheDate={WEDDING_CONFIG.saveTheDate}
            fullDate={WEDDING_CONFIG.fullDate}
            date={WEDDING_CONFIG.date}
            venue={WEDDING_CONFIG.venue}
            events={WEDDING_CONFIG.events}
            calendarEvent={WEDDING_CONFIG.calendarEvent}
            onBackToTop={() => handleJumpTo(0)}
          />
        </div>
      </main>

      {hasStarted && <ScrollChrome ref={progressBarRef} />}

      {showCover && (
        <CoverOverlay
          isClosing={hasStarted}
          monogram={WEDDING_CONFIG.couple.monogram}
          groom={WEDDING_CONFIG.couple.groom}
          bride={WEDDING_CONFIG.couple.bride}
          onStart={handleStart}
        />
      )}

      <ParticleCanvas ref={particlesRef} />
    </>
  );
}
