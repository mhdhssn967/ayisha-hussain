import './Doodles.css';

export function CornerFlorals() {
  return (
    <svg className="doodle-layer" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Top-right red hibiscus blossom */}
      <g transform="translate(348, 30) rotate(-18)" opacity="0.92">
        <ellipse cx="-16" cy="-14" rx="22" ry="15" fill="#d94230" transform="rotate(-25 -16 -14)" />
        <ellipse cx="10" cy="-18" rx="20" ry="15" fill="#e55a44" transform="rotate(20 10 -18)" />
        <ellipse cx="-24" cy="12" rx="21" ry="15" fill="#c73526" transform="rotate(15 -24 12)" />
        <ellipse cx="2" cy="16" rx="22" ry="15" fill="#de4a35" transform="rotate(-15 2 16)" />
        <ellipse cx="-10" cy="0" rx="14" ry="12" fill="#b4291d" />
        <circle cx="-10" cy="0" r="5" fill="#f7c85c" />
      </g>

      {/* Mid-left hibiscus peek */}
      <g transform="translate(-2, 198) rotate(25)" opacity="0.9">
        <ellipse cx="14" cy="-12" rx="20" ry="13" fill="#df4c37" transform="rotate(-20 14 -12)" />
        <ellipse cx="18" cy="10" rx="19" ry="13" fill="#c73526" transform="rotate(24 18 10)" />
        <ellipse cx="0" cy="0" rx="14" ry="12" fill="#e8634a" />
        <circle cx="8" cy="0" r="4" fill="#f7c85c" />
      </g>

      {/* Bottom-left dried wildflower stems */}
      <g transform="translate(0, 560)" stroke="#7c4734" strokeWidth="1.6" fill="none" opacity="0.78">
        <path d="M-4 80 Q 14 40 24 8" />
        <path d="M-4 80 Q 8 52 10 22" />
        <circle cx="24" cy="6" r="7" fill="#d78767" stroke="none" />
        <circle cx="24" cy="6" r="3" fill="#5e241b" stroke="none" />
        <circle cx="10" cy="20" r="5.5" fill="#e4a487" stroke="none" />
        <circle cx="10" cy="20" r="2.2" fill="#5e241b" stroke="none" />
      </g>

      {/* Bottom-right pressed petal cluster */}
      <g transform="translate(360, 412)" stroke="#84523c" strokeWidth="1.4" fill="none" opacity="0.8">
        <path d="M4 68 Q -12 36 -16 4" />
        <circle cx="-16" cy="2" r="8" fill="#e29d7b" stroke="none" />
        <circle cx="-16" cy="2" r="3.4" fill="#63261d" stroke="none" />
        <circle cx="-6" cy="26" r="6" fill="#d97d60" stroke="none" />
        <circle cx="-6" cy="26" r="2.4" fill="#63261d" stroke="none" />
      </g>
    </svg>
  );
}

const HEART_POSITIONS = [
  { x: 18, y: 120, r: -16, s: 0.9 },
  { x: 118, y: 38, r: 12, s: 0.85 },
  { x: 256, y: 30, r: -10, s: 0.95 },
  { x: 332, y: 88, r: 18, s: 0.85 },
  { x: 162, y: 155, r: -12, s: 0.8 },
  { x: 298, y: 200, r: 14, s: 0.9 },
  { x: 320, y: 282, r: -18, s: 0.85 },
  { x: 24, y: 334, r: 10, s: 0.85 },
  { x: 258, y: 392, r: -14, s: 0.9 },
  { x: 330, y: 472, r: 16, s: 0.8 },
  { x: 274, y: 572, r: -12, s: 0.95 },
  { x: 38, y: 588, r: 15, s: 0.8 },
];

export function ScatteredHearts({ strokeColor = 'rgba(29, 50, 77, 0.36)', fillColor = 'rgba(255, 255, 255, 0.42)' }) {
  return (
    <svg className="doodle-layer doodle-float" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {HEART_POSITIONS.map((h, i) => (
        <g
          key={i}
          transform={`translate(${h.x}, ${h.y}) rotate(${h.r}) scale(${h.s})`}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M0 4 C-3 -2 -10 0 -8 6 C-6 10 0 14 0 14 C0 14 6 10 8 6 C10 0 3 -2 0 4 Z" />
          <path
            d="M11 -2 C9 -6 4 -5 5 -1 C6 2 11 5 11 5 C11 5 16 2 17 -1 C18 -5 13 -6 11 -2 Z"
            opacity="0.9"
          />
        </g>
      ))}
    </svg>
  );
}

export function Scene1Doodles() {
  return (
    <svg className="doodle-layer" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g fill="none" stroke="#7d251d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
        {/* Happy rays hugging Ayisha's head (top-left) */}
        <path d="M90 48 L82 34 M108 42 L108 26 M126 46 L134 33" />
        {/* Happy rays hugging Hussain's cap (top-right) */}
        <path d="M226 40 L218 26 M244 34 L246 18 M262 40 L271 27" />

        {/* Twin hearts hugging Ayisha's outer left edge */}
        <g transform="translate(36, 128) rotate(-18)">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" />
          <path d="M13 -2 C10 -7 4 -6 6 -1 C7 2 13 6 13 6 C13 6 19 2 20 -1 C22 -6 16 -7 13 -2 Z" />
          <circle cx="-13" cy="2" r="1.6" fill="#7d251d" />
          <circle cx="23" cy="10" r="1.6" fill="#7d251d" />
        </g>

        {/* Swirl loop hugging Ayisha's left skirt edge */}
        <path d="M 28 218 C 44 206, 56 220, 44 228 C 34 234, 30 220, 40 212" opacity="0.78" />

        {/* Hand-drawn stars hugging Hussain's outer right edge */}
        <g transform="translate(318, 124) rotate(12)">
          <path d="M0 -13 L3.5 -3.5 L13 -3.5 L5.5 2.5 L8.5 12 L0 6.2 L-8.5 12 L-5.5 2.5 L-13 -3.5 L-3.5 -3.5 Z" />
        </g>
        <g transform="translate(306, 164) rotate(-14) scale(0.75)">
          <path d="M0 -13 L3.5 -3.5 L13 -3.5 L5.5 2.5 L8.5 12 L0 6.2 L-8.5 12 L-5.5 2.5 L-13 -3.5 L-3.5 -3.5 Z" />
        </g>

        {/* Cute heart & sparkle framing the title */}
        <g transform="translate(44, 344) rotate(12) scale(0.95)">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" />
          <path d="M13 -1 C10 -6 5 -5 6 0 C7 3 13 7 13 7 C13 7 18 3 19 0 C21 -5 16 -6 13 -1 Z" />
        </g>
        <path d="M312 336 L314.5 344.5 L323 347 L314.5 349.5 L312 358 L309.5 349.5 L301 347 L309.5 344.5 Z" fill="#7d251d" stroke="none" opacity="0.8" />
        <circle cx="296" cy="370" r="1.8" fill="#7d251d" />
        <circle cx="328" cy="322" r="1.5" fill="#7d251d" />

        {/* Extra engaging doodles: dashed arcs, squiggles, hearts, and stars around the start */}
        <path d="M 46 82 Q 66 56 96 58" strokeDasharray="4 4" opacity="0.72" />
        <path d="M 312 76 Q 290 50 260 52" strokeDasharray="4 4" opacity="0.72" />
        <path d="M 18 302 Q 36 290 48 304 Q 60 318 76 306" opacity="0.7" />
        <path d="M 294 268 Q 312 256 324 270 Q 336 284 348 272" opacity="0.7" />

        {/* Small floating heart between the two kids */}
        <g transform="translate(178, 86) rotate(-6) scale(0.85)">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" fill="#7d251d" opacity="0.22" />
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" />
        </g>

        {/* Bottom caption framing doodles */}
        <g transform="translate(36, 488) rotate(-14) scale(0.8)">
          <path d="M0 -11 L3 -3 L11 -3 L4.5 2 L7 10 L0 5 L-7 10 L-4.5 2 L-11 -3 L-3 -3 Z" />
        </g>
        <g transform="translate(316, 476) rotate(14) scale(0.85)">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" />
        </g>
        <path d="M 122 558 Q 180 572 238 558" strokeDasharray="5 5" opacity="0.6" />
        <circle cx="56" cy="436" r="1.8" fill="#7d251d" />
        <circle cx="304" cy="432" r="1.8" fill="#7d251d" />
        <circle cx="78" cy="526" r="1.5" fill="#7d251d" />
        <circle cx="282" cy="524" r="1.5" fill="#7d251d" />
      </g>
    </svg>
  );
}

export function SparkleCluster() {
  return (
    <svg className="doodle-layer doodle-float" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Vibrant colorful twinkling 4-point sparkles framing the couple photo */}
      <g>
        <path
          className="doodle-twinkle"
          fill="#ffd166"
          d="M62 326 L65 335 L74 338 L65 341 L62 350 L59 341 L50 338 L59 335 Z"
        />
        <path
          className="doodle-twinkle d2"
          fill="#ff758f"
          d="M298 322 L300.5 329 L308 331.5 L300.5 334 L298 341 L295.5 334 L288 331.5 L295.5 329 Z"
        />
        <path
          className="doodle-twinkle d3"
          fill="#7dd3fc"
          d="M46 446 L48 452 L54 454 L48 456 L46 462 L44 456 L38 454 L44 452 Z"
        />
        <path
          className="doodle-twinkle"
          fill="#6ee7b7"
          d="M312 456 L314.5 463 L322 465.5 L314.5 468 L312 475 L309.5 468 L302 465.5 L309.5 463 Z"
        />
      </g>

      {/* Vibrant hand-drawn rays, dashed arcs, hearts, and stars hugging the couple */}
      <g fill="none" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        {/* Happy rays above the couple's heads */}
        <path d="M132 302 L125 288 M148 296 L148 280 M164 300 L170 287" stroke="#ffd166" />
        <path d="M204 298 L198 285 M220 294 L222 278 M236 300 L244 288" stroke="#ff758f" />

        {/* Dashed frame arcs hugging left & right of the couple */}
        <path d="M 52 372 Q 36 410 50 434" stroke="#7dd3fc" strokeDasharray="4 5" />
        <path d="M 308 368 Q 324 406 310 432" stroke="#6ee7b7" strokeDasharray="4 5" />

        {/* Twin hearts hugging left & right of the couple */}
        <g transform="translate(36, 514) rotate(-14)" stroke="#ff758f">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" fill="rgba(255,117,143,0.28)" />
          <path d="M13 -2 C10 -7 4 -6 6 -1 C7 2 13 6 13 6 C13 6 19 2 20 -1 C22 -6 16 -7 13 -2 Z" />
        </g>
        <g transform="translate(302, 516) rotate(16) scale(0.95)" stroke="#ffd166">
          <path d="M0 5 C-4 -2 -12 0 -9 7 C-7 11 0 16 0 16 C0 16 7 11 9 7 C12 0 4 -2 0 5 Z" fill="rgba(255,209,102,0.28)" />
          <path d="M13 -2 C10 -7 4 -6 6 -1 C7 2 13 6 13 6 C13 6 19 2 20 -1 C22 -6 16 -7 13 -2 Z" />
        </g>

        {/* Colorful accent stars & dots beside the couple */}
        <g transform="translate(54, 396) rotate(-12) scale(0.82)" stroke="#ffd166">
          <path d="M0 -11 L3 -3 L11 -3 L4.5 2 L7 10 L0 5 L-7 10 L-4.5 2 L-11 -3 L-3 -3 Z" />
        </g>
        <g transform="translate(308, 394) rotate(15) scale(0.85)" stroke="#ff758f">
          <path d="M0 -11 L3 -3 L11 -3 L4.5 2 L7 10 L0 5 L-7 10 L-4.5 2 L-11 -3 L-3 -3 Z" />
        </g>
        <circle cx="72" cy="484" r="2.2" fill="#7dd3fc" stroke="none" />
        <circle cx="290" cy="488" r="2.2" fill="#6ee7b7" stroke="none" />
      </g>
    </svg>
  );
}

export function IslamicTopBanner() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      className="doodle-layer"
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMin slice"
      style={{ height: 'auto', maxHeight: '230px' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mandala-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b01c31" />
          <stop offset="70%" stopColor="#7a1220" />
          <stop offset="100%" stopColor="#4a0712" />
        </radialGradient>
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0b3" />
          <stop offset="45%" stopColor="#e6c36a" />
          <stop offset="100%" stopColor="#9c721b" />
        </linearGradient>
        <radialGradient id="ib-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffb703" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Left, Right & Center ornate rotating gold-linework mandalas */}
      {[
        { cx: 52, cy: -8, r: 62, dir: 360, dur: '85s' },
        { cx: 308, cy: -8, r: 62, dir: -360, dur: '85s' },
        { cx: 180, cy: -6, r: 78, dir: 360, dur: '100s' },
      ].map((m, idx) => {
        const s = m.r / 150;
        const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
        return (
          <g key={idx} transform={`translate(${m.cx}, ${m.cy}) scale(${s})`} fill="none" stroke="url(#gold-grad)" strokeLinecap="round" strokeLinejoin="round">
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0"
                to={m.dir}
                dur={m.dur}
                repeatCount="indefinite"
              />
              <circle r="24" strokeWidth="1.4" />
              <circle r="32" strokeWidth="2" />
              <circle r="38" strokeWidth="1" strokeDasharray="1.5 3.5" opacity="0.85" />
              <circle r="68" strokeWidth="1.4" opacity="0.75" />
              <circle r="75" strokeWidth="1" strokeDasharray="2 4" opacity="0.65" />
              <circle r="108" strokeWidth="1.2" opacity="0.55" />

              {spokes.map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <path d="M -5,-12 Q 0,-22 5,-12" strokeWidth="1.2" fill="rgba(122, 18, 32, 0.5)" />
                  <circle cx="0" cy="-28" r="1.4" fill="#ffe599" stroke="none" />

                  <path d="M -11,-32 Q -6,-56 0,-66 Q 6,-56 11,-32" strokeWidth="1.8" fill="rgba(122, 18, 32, 0.45)" />
                  <path d="M -6,-36 Q 0,-54 6,-36" strokeWidth="1.1" opacity="0.9" />
                  <path d="M 0,-35 L 0,-58" strokeWidth="0.9" opacity="0.75" />

                  <path d="M -15,-75 C -14,-95 -4,-104 0,-112 C 4,-104 14,-95 15,-75 Z" strokeWidth="1.8" fill="rgba(92, 10, 24, 0.5)" />
                  <path d="M -8,-79 C -7,-91 -2,-96 0,-103 C 2,-96 7,-91 8,-79" strokeWidth="1" opacity="0.85" />
                  <path d="M 0,-80 L 0,-100" strokeWidth="1.1" />
                  <circle cx="0" cy="-106" r="1.5" fill="#ffe599" stroke="none" />

                  <path d="M -22,-110 C -18,-132 -6,-138 0,-146 C 6,-138 18,-132 22,-110" strokeWidth="2.2" />
                  <path d="M -18,-112 C -14,-128 -5,-133 0,-140 C 5,-133 14,-128 18,-112" strokeWidth="1" opacity="0.8" />
                  <path d="M -20,-116 C -26,-122 -24,-131 -17,-129" strokeWidth="1.4" />
                  <path d="M 20,-116 C 26,-122 24,-131 17,-129" strokeWidth="1.4" />

                  <circle cx="0" cy="-150" r="1.6" fill="#fff0b3" stroke="none" />
                  <circle cx="0" cy="-136" r="2.3" fill="#ffe599" stroke="none" />
                  <circle cx="-6" cy="-129" r="1.7" fill="#e6c36a" stroke="none" />
                  <circle cx="6" cy="-129" r="1.7" fill="#e6c36a" stroke="none" />
                  <circle cx="-11" cy="-122" r="1.4" fill="#e6c36a" stroke="none" />
                  <circle cx="11" cy="-122" r="1.4" fill="#e6c36a" stroke="none" />

                  <g transform="rotate(15)">
                    <path d="M -4,-78 L 0,-90 L 4,-78 L 0,-70 Z" strokeWidth="1.1" opacity="0.85" />
                    <circle cx="0" cy="-96" r="1.4" fill="#e6c36a" stroke="none" />
                    <path d="M -5,-112 Q 0,-122 5,-112" strokeWidth="1.1" opacity="0.75" />
                  </g>
                </g>
              ))}

              <circle r="10" fill="url(#gold-grad)" stroke="none" />
              <circle r="6" fill="#4a0712" stroke="none" opacity="0.35" />
              <circle r="3" fill="#fff0b3" stroke="none" />
            </g>
          </g>
        );
      })}

      {/* Hanging stars (outer left & right, anchored to mandala rims) */}
      {[
        { x: 24, y1: 44, y2: 112, delay: '-0.8s' },
        { x: 336, y1: 44, y2: 112, delay: '-2.1s' },
      ].map((s, idx) => (
        <g
          key={idx}
          className="lantern-pendulum"
          style={{ transformOrigin: `${s.x}px ${s.y1}px`, animationDelay: s.delay }}
        >
          <line x1={s.x} y1={s.y1} x2={s.x} y2={s.y2} stroke="#e6c36a" strokeWidth="1.2" opacity="0.88" />
          <polygon
            transform={`translate(${s.x}, ${s.y2 + 6})`}
            points="0,-9 2.5,-2.5 9,-2.5 3.8,1.8 5.8,8.5 0,4.5 -5.8,8.5 -3.8,1.8 -9,-2.5 -2.5,-2.5"
            fill="url(#gold-grad)"
          />
        </g>
      ))}

      {/* Realistic hanging gold lanterns (fanoos) anchored to mandala rims */}
      {[
        { lx: 56, delay: '0s', dur: '4.8s' },
        { lx: 304, delay: '-1.9s', dur: '5.2s' },
      ].map(({ lx, delay, dur }, idx) => (
        <g
          key={idx}
          className="lantern-pendulum"
          style={{
            transformOrigin: `${lx}px 54px`,
            animationDelay: delay,
            animationDuration: dur,
          }}
        >
          <line x1={lx} y1="54" x2={lx} y2="108" stroke="#e6c36a" strokeWidth="1.3" />
          <g transform={`translate(${lx}, 108)`}>
            <circle cx="0" cy="30" r="24" fill="url(#ib-glow)" />
            <circle cx="0" cy="2" r="2.6" fill="none" stroke="url(#lgold)" strokeWidth="1.4" />
            <path d="M-2 5 L0 1 L2 5 Z" fill="url(#gold-grad)" />
            <path d="M-11 16 C-11 9, -4 6, 0 5 C4 6, 11 9, 11 16 Z" fill="url(#gold-grad)" />
            <rect x="-13" y="16" width="26" height="3" rx="1" fill="url(#gold-grad)" />
            <path
              d="M-11 19 L11 19 L9 43 L-9 43 Z"
              fill="rgba(74, 10, 20, 0.88)"
              stroke="url(#gold-grad)"
              strokeWidth="1.6"
            />
            <path
              d="M-5 43 L-5 27 C-5 22, 5 22, 5 27 L5 43"
              fill="rgba(255, 209, 102, 0.28)"
              stroke="url(#gold-grad)"
              strokeWidth="1.1"
            />
            <line x1="0" y1="22" x2="0" y2="43" stroke="url(#gold-grad)" strokeWidth="0.9" opacity="0.75" />
            <circle cx="0" cy="32" r="3.4" fill="#fff3b0" />
            <rect x="-11" y="43" width="22" height="2.8" rx="1" fill="url(#gold-grad)" />
            <path d="M-9 46 L9 46 L0 54 Z" fill="url(#gold-grad)" />
            <line x1="0" y1="54" x2="0" y2="60" stroke="url(#gold-grad)" strokeWidth="1.3" />
            <circle cx="0" cy="61" r="1.8" fill="#ffd166" />
          </g>
        </g>
      ))}

      {/* Soft glowing gold bokeh dots */}
      <circle className="doodle-twinkle" cx="104" cy="96" r="2.6" fill="#ffd166" opacity="0.85" />
      <circle className="doodle-twinkle d2" cx="256" cy="94" r="2.6" fill="#ffd166" opacity="0.85" />
      <circle className="doodle-twinkle d3" cx="142" cy="112" r="2" fill="#ffe599" opacity="0.75" />
      <circle className="doodle-twinkle" cx="218" cy="110" r="2" fill="#ffe599" opacity="0.75" />
    </svg>
  );
}

export function LanternGarland() {
  const lanterns = [
    { x: 30, topY: 28, y: 74, s: 0.72, delay: '0s', dur: '4.4s' },
    { x: 86, topY: 37, y: 120, s: 0.92, delay: '-1.1s', dur: '5.1s' },
    { x: 140, topY: 33, y: 84, s: 0.76, delay: '-2.3s', dur: '4.7s' },
    { x: 180, topY: 22, y: 126, s: 1.1, delay: '-0.6s', dur: '5.4s' },
    { x: 220, topY: 33, y: 84, s: 0.76, delay: '-1.8s', dur: '4.8s' },
    { x: 274, topY: 37, y: 120, s: 0.92, delay: '-2.9s', dur: '5.0s' },
    { x: 330, topY: 28, y: 74, s: 0.72, delay: '-0.9s', dur: '4.5s' },
  ];

  return (
    <svg
      className="doodle-layer"
      viewBox="0 0 360 225"
      preserveAspectRatio="xMidYMin slice"
      style={{ height: 'auto', maxHeight: '235px' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lgold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0b3" />
          <stop offset="45%" stopColor="#e6c36a" />
          <stop offset="100%" stopColor="#9c721b" />
        </linearGradient>
        <radialGradient id="lglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffb703" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Double scalloped gold garland */}
      <path
        d="M 0 18 Q 90 54 180 22 Q 270 54 360 18"
        fill="none"
        stroke="url(#lgold)"
        strokeWidth="1.5"
        opacity="0.82"
      />
      <path
        d="M 0 26 Q 90 62 180 30 Q 270 62 360 26"
        fill="none"
        stroke="rgba(230, 195, 106, 0.42)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* 7 ornate realistic Islamic lanterns */}
      {lanterns.map((l, idx) => (
        <g
          key={idx}
          className="lantern-pendulum"
          style={{
            transformOrigin: `${l.x}px ${l.topY}px`,
            animationDelay: l.delay,
            animationDuration: l.dur,
          }}
        >
          <line x1={l.x} y1={l.topY} x2={l.x} y2={l.y} stroke="#e6c36a" strokeWidth="1.2" opacity="0.88" />
          <g transform={`translate(${l.x}, ${l.y}) scale(${l.s})`}>
            {/* Warm ambient halo */}
            <circle cx="0" cy="30" r="24" fill="url(#lglow)" />
            {/* Hanging ring & finial */}
            <circle cx="0" cy="2" r="2.6" fill="none" stroke="url(#lgold)" strokeWidth="1.4" />
            <path d="M-2 5 L0 1 L2 5 Z" fill="url(#lgold)" />
            {/* Onion dome */}
            <path
              d="M-11 16 C-11 9, -4 6, 0 5 C4 6, 11 9, 11 16 Z"
              fill="url(#lgold)"
            />
            <rect x="-13" y="16" width="26" height="3" rx="1" fill="url(#lgold)" />
            {/* Glowing glass body with ornate arch & lattice */}
            <path
              d="M-11 19 L11 19 L9 43 L-9 43 Z"
              fill="rgba(74, 10, 20, 0.88)"
              stroke="url(#lgold)"
              strokeWidth="1.6"
            />
            <path
              d="M-5 43 L-5 27 C-5 22, 5 22, 5 27 L5 43"
              fill="rgba(255, 209, 102, 0.28)"
              stroke="url(#lgold)"
              strokeWidth="1.1"
            />
            <line x1="0" y1="22" x2="0" y2="43" stroke="url(#lgold)" strokeWidth="0.9" opacity="0.75" />
            <circle cx="0" cy="32" r="3.4" fill="#fff3b0" />
            {/* Base & tassel */}
            <rect x="-11" y="43" width="22" height="2.8" rx="1" fill="url(#lgold)" />
            <path d="M-9 46 L9 46 L0 54 Z" fill="url(#lgold)" />
            <line x1="0" y1="54" x2="0" y2="60" stroke="url(#lgold)" strokeWidth="1.3" />
            <circle cx="0" cy="61" r="1.8" fill="#ffd166" />
          </g>
        </g>
      ))}

      {/* Twinkling gold stars */}
      <circle className="doodle-twinkle" cx="56" cy="70" r="2.2" fill="#ffd166" />
      <circle className="doodle-twinkle d2" cx="114" cy="64" r="1.8" fill="#ffe599" />
      <circle className="doodle-twinkle d3" cx="246" cy="64" r="1.8" fill="#ffe599" />
      <circle className="doodle-twinkle" cx="304" cy="70" r="2.2" fill="#ffd166" />
    </svg>
  );
}

export function IslamicBottomSkyline() {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      className="doodle-layer"
      viewBox="0 0 360 155"
      preserveAspectRatio="xMidYMax slice"
      style={{ top: 'auto', bottom: 0, height: 'auto', maxHeight: '165px' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mnd-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0b3" />
          <stop offset="50%" stopColor="#e6c36a" />
          <stop offset="100%" stopColor="#b98f2e" />
        </linearGradient>
        <radialGradient id="mnd-glow" cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="180" cy="155" r="152" fill="url(#mnd-glow)" />

      {/* Ornate rotating gold-linework mandala rising from the bottom */}
      <g transform="translate(180, 155)" fill="none" stroke="url(#mnd-gold)" strokeLinecap="round" strokeLinejoin="round">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="90s"
            repeatCount="indefinite"
          />

          {/* Concentric filigree rings */}
          <circle r="24" strokeWidth="1.2" fill="rgba(74, 7, 18, 0.6)" />
          <circle r="32" strokeWidth="1.8" />
          <circle r="38" strokeWidth="0.9" strokeDasharray="1.5 3.5" opacity="0.85" />
          <circle r="68" strokeWidth="1.3" opacity="0.75" />
          <circle r="75" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.65" />
          <circle r="108" strokeWidth="1.1" opacity="0.5" />

          {spokes.map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              {/* Innermost rosette petal */}
              <path d="M -5,-12 Q 0,-22 5,-12" strokeWidth="1.1" fill="rgba(122, 18, 32, 0.5)" />
              <circle cx="0" cy="-28" r="1.3" fill="#ffe599" stroke="none" />

              {/* Inner pointed lotus petal with double-line & vein */}
              <path
                d="M -11,-32 Q -6,-56 0,-66 Q 6,-56 11,-32"
                strokeWidth="1.6"
                fill="rgba(122, 18, 32, 0.45)"
              />
              <path d="M -6,-36 Q 0,-54 6,-36" strokeWidth="1" opacity="0.9" />
              <path d="M 0,-35 L 0,-58" strokeWidth="0.8" opacity="0.75" />

              {/* Mid floral paisley + 3-leaf crest */}
              <path
                d="M -15,-75 C -14,-95 -4,-104 0,-112 C 4,-104 14,-95 15,-75 Z"
                strokeWidth="1.6"
                fill="rgba(92, 10, 24, 0.5)"
              />
              <path d="M -8,-79 C -7,-91 -2,-96 0,-103 C 2,-96 7,-91 8,-79" strokeWidth="0.9" opacity="0.85" />
              <path d="M 0,-80 L 0,-100" strokeWidth="1" />
              <circle cx="0" cy="-106" r="1.4" fill="#ffe599" stroke="none" />

              {/* Outer scalloped arch with double rim & curly filigree scrolls */}
              <path
                d="M -22,-110 C -18,-132 -6,-138 0,-146 C 6,-138 18,-132 22,-110"
                strokeWidth="2"
              />
              <path
                d="M -18,-112 C -14,-128 -5,-133 0,-140 C 5,-133 14,-128 18,-112"
                strokeWidth="0.9"
                opacity="0.8"
              />
              <path d="M -20,-116 C -26,-122 -24,-131 -17,-129" strokeWidth="1.3" />
              <path d="M 20,-116 C 26,-122 24,-131 17,-129" strokeWidth="1.3" />

              {/* Beaded gold pearl dots */}
              <circle cx="0" cy="-150" r="1.4" fill="#fff0b3" stroke="none" />
              <circle cx="0" cy="-136" r="2.2" fill="#ffe599" stroke="none" />
              <circle cx="-6" cy="-129" r="1.6" fill="#e6c36a" stroke="none" />
              <circle cx="6" cy="-129" r="1.6" fill="#e6c36a" stroke="none" />
              <circle cx="-11" cy="-122" r="1.3" fill="#e6c36a" stroke="none" />
              <circle cx="11" cy="-122" r="1.3" fill="#e6c36a" stroke="none" />
              <circle cx="-15" cy="-115" r="1" fill="#e6c36a" stroke="none" />
              <circle cx="15" cy="-115" r="1" fill="#e6c36a" stroke="none" />

              {/* Inter-spoke lace diamond at +15 deg */}
              <g transform="rotate(15)">
                <path d="M -4,-78 L 0,-90 L 4,-78 L 0,-70 Z" strokeWidth="1" opacity="0.85" />
                <circle cx="0" cy="-96" r="1.3" fill="#e6c36a" stroke="none" />
                <path d="M -5,-112 Q 0,-122 5,-112" strokeWidth="1" opacity="0.75" />
              </g>
            </g>
          ))}

          {/* Center glowing pearl & inner ring */}
          <circle r="10" fill="url(#mnd-gold)" stroke="none" />
          <circle r="6" fill="#4a0712" stroke="none" opacity="0.35" />
          <circle r="3" fill="#fff0b3" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
