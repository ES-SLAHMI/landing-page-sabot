import Photo from './Photo.jsx';
import { COLORS, SIZES } from '../content/product.js';

export default function ColorStudy({ colorId, size, onColor, onSize }) {
  const chosen = COLORS.find((color) => color.id === colorId);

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
              <Photo webp={color.webp} src={color.image} alt="" />
              <span className="color-caption">
                <i className="swatch" style={{ background: color.swatch }} aria-hidden="true" />
                <span>{color.label}</span>
                {selected ? <em>Choisi</em> : null}
              </span>
            </button>
          );
        })}
      </div>
      <p className="choice-status">{chosen ? `Coloris choisi : ${chosen.label}` : 'Aucun coloris choisi.'}</p>

      <div className="sizes">
        <h3>Pointure</h3>
        <div className="size-list" role="group" aria-label="Pointure">
          {SIZES.map((value) => (
            <button key={value} type="button" aria-pressed={size === value} onClick={() => onSize(value)}>
              {value}
            </button>
          ))}
        </div>
        <p className="choice-status">{size ? `Pointure choisie : ${size}` : 'Aucune pointure choisie.'}</p>
      </div>
    </section>
  );
}
