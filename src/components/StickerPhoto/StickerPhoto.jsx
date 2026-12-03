import './StickerPhoto.css';

function PlaceholderCutout({ variant }) {
  if (variant === 'brideKid') {
    return (
      <svg className="sticker-photo-svg" viewBox="0 0 180 260" aria-hidden="true">
        {/* Cute illustrated little girl cutout in sunny yellow dress */}
        <path d="M68 205 L66 254 M110 205 L114 254" stroke="#c88d65" strokeWidth="14" strokeLinecap="round" />
        {/* Arms raised playfully */}
        <path d="M56 126 Q24 142 14 114" stroke="#c88d65" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M124 126 Q152 146 168 134" stroke="#c88d65" strokeWidth="13" strokeLinecap="round" fill="none" />
        {/* Sunny yellow dress */}
        <path d="M62 110 L118 110 L142 214 Q90 226 38 214 Z" fill="#f2a93b" />
        <path d="M62 110 Q90 124 118 110" fill="none" stroke="#d97b1e" strokeWidth="4" />
        <rect x="64" y="156" width="18" height="18" rx="4" fill="#e58c24" opacity="0.65" />
        <rect x="98" y="156" width="18" height="18" rx="4" fill="#e58c24" opacity="0.65" />
        {/* Neck & head */}
        <rect x="82" y="90" width="16" height="22" rx="6" fill="#c88d65" />
        <circle cx="90" cy="64" r="34" fill="#d39a72" />
        {/* Hair */}
        <path d="M54 64 C52 28 74 22 92 22 C112 22 128 34 126 62 C118 46 106 42 90 43 C74 44 62 50 54 64 Z" fill="#231c19" />
        {/* Smiling face */}
        <circle cx="78" cy="64" r="3.2" fill="#231c19" />
        <circle cx="102" cy="64" r="3.2" fill="#231c19" />
        <circle cx="71" cy="72" r="4.5" fill="#e98c7c" opacity="0.55" />
        <circle cx="109" cy="72" r="4.5" fill="#e98c7c" opacity="0.55" />
        <path d="M78 76 Q90 88 102 76 Z" fill="#ffffff" />
        <path d="M78 76 Q90 88 102 76" fill="none" stroke="#8a3b2c" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'groomKid') {
    return (
      <svg className="sticker-photo-svg" viewBox="0 0 180 265" aria-hidden="true">
        {/* Cute illustrated little boy cutout in pastel striped shirt & denim */}
        {/* Denim legs (one bent playfully) */}
        <path d="M72 184 L82 252" stroke="#47596b" strokeWidth="24" strokeLinecap="round" />
        <path d="M104 184 L126 218 L92 232" stroke="#3c4c5d" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Arms */}
        <path d="M56 122 L20 132" stroke="#d59f79" strokeWidth="14" strokeLinecap="round" />
        <path d="M126 122 L152 152 L134 170" stroke="#d59f79" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Striped shirt */}
        <path d="M52 110 Q90 100 128 110 L122 186 L58 186 Z" fill="#7aa6b8" />
        <path d="M68 108 L68 186 M86 105 L86 186 M104 106 L104 186" stroke="#d99b88" strokeWidth="8" opacity="0.8" />
        <path d="M76 106 L76 186 M114 108 L114 186" stroke="#c9d99b" strokeWidth="5" opacity="0.8" />
        {/* Collar */}
        <path d="M74 105 L90 122 L106 105" fill="#e6eff3" />
        {/* Neck & head */}
        <rect x="82" y="88" width="16" height="20" rx="6" fill="#d59f79" />
        <circle cx="90" cy="60" r="33" fill="#dda882" />
        {/* Hair */}
        <path d="M56 58 C56 26 76 20 94 20 C114 20 126 32 124 58 C114 42 98 38 82 40 C68 42 60 48 56 58 Z" fill="#211b18" />
        {/* Smiling face */}
        <circle cx="79" cy="60" r="3.2" fill="#211b18" />
        <circle cx="102" cy="60" r="3.2" fill="#211b18" />
        <circle cx="71" cy="68" r="4.5" fill="#e58c7e" opacity="0.45" />
        <circle cx="109" cy="68" r="4.5" fill="#e58c7e" opacity="0.45" />
        <path d="M78 72 Q90 84 103 72 Z" fill="#ffffff" />
        <path d="M78 72 Q90 84 103 72" fill="none" stroke="#8a3b2c" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'couple1') {
    return (
      <svg className="sticker-photo-svg" viewBox="0 0 260 320" aria-hidden="true">
        {/* Grown-up couple standing happily side by side */}
        {/* Bride (left) */}
        <g transform="translate(18, 22)">
          <path d="M54 176 L46 286 L104 286 L96 176 Z" fill="#23222a" />
          <circle cx="62" cy="202" r="2.2" fill="#f5eadc" />
          <circle cx="82" cy="216" r="2.2" fill="#f5eadc" />
          <circle cx="68" cy="238" r="2.2" fill="#f5eadc" />
          <circle cx="88" cy="256" r="2.2" fill="#f5eadc" />
          <circle cx="58" cy="264" r="2.2" fill="#f5eadc" />
          <path d="M44 126 Q75 114 104 126 L98 180 L52 180 Z" fill="#a87c54" />
          {/* Neck */}
          <rect x="67" y="92" width="16" height="32" rx="6" fill="#d9a17a" />
          {/* Hair */}
          <path d="M42 74 C40 34 62 24 76 24 C96 24 110 42 108 118 L92 122 L92 80 L56 80 L54 124 L40 120 Z" fill="#1e1715" />
          <circle cx="75" cy="74" r="24" fill="#d9a17a" />
          <circle cx="67" cy="72" r="2.4" fill="#1e1715" />
          <circle cx="83" cy="72" r="2.4" fill="#1e1715" />
          <path d="M66 83 Q75 91 84 83" fill="none" stroke="#85372b" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Groom (right) */}
        <g transform="translate(114, 6)">
          <rect x="34" y="188" width="24" height="114" rx="10" fill="#1b1c22" />
          <rect x="64" y="188" width="24" height="114" rx="10" fill="#23242c" />
          <path d="M22 114 Q60 100 98 114 L92 196 L30 196 Z" fill="#8b959e" />
          <rect x="52" y="88" width="16" height="28" rx="6" fill="#d39b74" />
          <path d="M58 106 L58 196" stroke="#6f7881" strokeWidth="2" />
          <circle cx="60" cy="68" r="25" fill="#d39b74" />
          <path d="M35 66 C35 34 54 28 70 30 C84 32 88 44 86 64 C76 48 54 46 35 66 Z" fill="#1e1815" />
          {/* Beard accent */}
          <path d="M40 76 Q60 98 80 76 Q74 88 60 90 Q46 88 40 76 Z" fill="#2d2420" opacity="0.55" />
          <circle cx="52" cy="66" r="2.4" fill="#1e1815" />
          <circle cx="68" cy="66" r="2.4" fill="#1e1815" />
          <path d="M52 76 Q60 83 68 76" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  /* couple2 — joyful hugging couple */
  return (
    <svg className="sticker-photo-svg" viewBox="0 0 260 320" aria-hidden="true">
      {/* Groom (right, hugging) */}
      <g transform="translate(106, 12)">
        <rect x="34" y="184" width="24" height="112" rx="10" fill="#22232b" />
        <rect x="64" y="184" width="24" height="112" rx="10" fill="#2a2b34" />
        <path d="M22 112 Q60 98 98 112 L92 192 L30 192 Z" fill="#6b4a3d" />
        <rect x="52" y="86" width="16" height="28" rx="6" fill="#d59c76" />
        <circle cx="60" cy="66" r="25" fill="#d59c76" />
        <path d="M35 64 C35 32 54 26 70 28 C84 30 88 42 86 62 C76 46 54 44 35 64 Z" fill="#1e1815" />
        <path d="M40 74 Q60 96 80 74 Q74 86 60 88 Q46 86 40 74 Z" fill="#2d2420" opacity="0.55" />
        <circle cx="52" cy="64" r="2.4" fill="#1e1815" />
        <circle cx="68" cy="64" r="2.4" fill="#1e1815" />
        <path d="M51 74 Q60 82 69 74 Z" fill="#ffffff" />
      </g>

      {/* Bride (left, leaning in warmly) */}
      <g transform="translate(32, 34)">
        <rect x="44" y="176" width="22" height="100" rx="10" fill="#3a68a8" />
        <rect x="70" y="176" width="22" height="100" rx="10" fill="#325b94" />
        <path d="M34 114 Q68 100 100 116 L96 184 L40 184 Z" fill="#e9c8cf" />
        <rect x="61" y="88" width="16" height="28" rx="6" fill="#dca37d" />
        <path d="M44 134 L94 134 M42 154 L94 154 M42 172 L94 172" stroke="#d9afb9" strokeWidth="2.5" />
        <path d="M38 72 C36 36 58 26 72 26 C92 26 102 44 100 108 L86 112 L86 76 L50 76 L48 114 L36 110 Z" fill="#1e1715" />
        <circle cx="69" cy="70" r="23" fill="#dca37d" />
        <circle cx="62" cy="68" r="2.3" fill="#1e1715" />
        <circle cx="77" cy="68" r="2.3" fill="#1e1715" />
        <path d="M61 78 Q69 86 78 78 Z" fill="#ffffff" />
        {/* Embracing arm */}
        <path d="M90 132 Q126 126 144 108" stroke="#e9c8cf" strokeWidth="14" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

export function StickerPhoto({
  src,
  variant,
  alt,
  label = 'Tap to add photo',
  onUpload,
  onPickerOpen,
  className = '',
}) {
  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <label
      className={`sticker-photo ${src ? 'has-photo' : ''} ${className}`.trim()}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        onPickerOpen?.();
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleFile(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {src ? (
        <img
          className="sticker-photo-media"
          src={src}
          alt={alt}
          draggable={false}
          loading="eager"
          decoding="async"
        />
      ) : (
        <PlaceholderCutout variant={variant} />
      )}
      <span className="sticker-photo-badge">{src ? 'Change photo' : label}</span>
    </label>
  );
}
