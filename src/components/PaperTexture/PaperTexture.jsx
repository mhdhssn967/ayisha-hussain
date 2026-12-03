import './PaperTexture.css';

export function PaperTextureDefs() {
  return null;
}

export function PaperTexture({ tone = 'light' }) {
  return (
    <div className={`paper-texture-layer tone-${tone}`} aria-hidden="true">
      <div className="paper-grain" />
      <div className="paper-sheen" />
    </div>
  );
}
