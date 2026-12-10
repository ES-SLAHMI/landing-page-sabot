import Photo from './Photo.jsx';
import { formatDh, PRICE } from '../content/product.js';

export default function Campaign() {
  return (
    <>
      <section className="band" aria-label="Prix et livraison">
        <Photo
          className="band-bg"
          webp="/media/campaign/architecture.webp"
          src="/media/campaign/architecture.jpg"
          alt=""
        />
        <div className="band-copy">
          <p className="band-price">{formatDh(PRICE)}</p>
          <h2>
            Livraison incluse.
            <br />
            Paiement à la réception.
          </h2>
        </div>
      </section>

      <section className="note" aria-labelledby="note-title">
        <div>
          <p className="index">03 — Le modèle</p>
          <h2 id="note-title">
            Une bride.
            <br />
            Une boucle.
          </h2>
        </div>
        <div className="note-copy">
          <p>Un sabot fermé devant, ouvert derrière, avec une bride tenue par une boucle.</p>
          <ul>
            <li>Noir, marron foncé, camel, beige</li>
            <li>Pointures 36, 37, 38, 39, 40 et 41</li>
            <li>{formatDh(PRICE)} la paire, livraison incluse</li>
          </ul>
        </div>
      </section>

      <section className="trust" aria-label="Livraison et paiement">
        <ul>
          <li>
            <strong>{formatDh(PRICE)}, livraison comprise</strong>
            <span>Le prix affiché est le prix de la paire.</span>
          </li>
          <li>
            <strong>Livraison partout au Maroc</strong>
            <span>Aucun frais de port à ajouter.</span>
          </li>
          <li>
            <strong>Paiement à la livraison</strong>
            <span>Vous réglez en espèces à la réception.</span>
          </li>
        </ul>
      </section>
    </>
  );
}
