import Photo from './Photo.jsx';
import { COLORS, SIZES } from '../content/product.js';

export default function ColorStudy({ colorId, size, onColor, onSize, colorError, sizeError }) {
  return (
    <section className="study" aria-labelledby="color-title">
      <div className="study-ground" aria-hidden="true">
        <Photo webp="/media/campaign/shadow.webp" src="/media/campaign/shadow.jpg" alt="" />
      </div>
      <div className="section-head">
        <p className="index">02 — Choix</p>
        <h2 id="color-title">Choisissez le coloris, puis la pointure.</h2>
      </div>

      <div className="color-grid" role="group" aria-label="Coloris">
        {COLORS.map((color) => {
          const selected = color.id === colorId;
          return (
            <button
              key={color.id}
              type="button"
              className="color-panel"
              aria-pressed={selected}
              onClick={() => onColor(color.id)}
            >
              <Photo webp={color.webp} src={color.image} alt="" style={color.focus ? { objectPosition: color.focus } : undefined} />
              <span className="color-caption">
                <i className="swatch" style={{ background: color.swatch }} aria-hidden="true" />
                <span>{color.label}</span>
                {selected ? <em>Choisi</em> : null}
              </span>
            </button>
          );
        })}
      </div>
      {colorError ? (
        <p className="choice-error" role="alert">
          Choisissez un coloris pour continuer.
        </p>
      ) : (
        <p className="choice-status">{colorId ? `Coloris choisi : ${COLORS.find((c) => c.id === colorId).label}` : 'Aucun coloris choisi.'}</p>
      )}

      <div className="sizes" id="pointure">
        <h3>Pointure</h3>
        <div className="size-list" role="group" aria-label="Pointure">
          {SIZES.map((value) => (
            <button key={value} type="button" aria-pressed={size === value} onClick={() => onSize(value)}>
              {value}
            </button>
          ))}
        </div>
        {sizeError ? (
          <p className="choice-error" role="alert">
            Choisissez une pointure pour continuer.
          </p>
        ) : (
          <p className="choice-status">{size ? `Pointure choisie : ${size}` : 'Aucune pointure choisie.'}</p>
        )}
      </div>
    </section>
  );
}
