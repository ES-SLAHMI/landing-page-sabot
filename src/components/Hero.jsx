import Photo from './Photo.jsx';
import { formatDh, PRICE } from '../content/product.js';
import { scrollToId } from '../lib/scroll.js';
import { trackInitiateCheckout } from '../lib/pixel.js';

export default function Hero() {
  function order(event) {
    event.preventDefault();
    trackInitiateCheckout();
    scrollToId('commander');
  }

  return (
    <header className="hero">
      <div className="hero-media">
        <Photo
          className="hero-ground"
          webp="/media/campaign/plaster.webp"
          src="/media/campaign/plaster.jpg"
          alt=""
          priority
        />
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/arrangement.jpg"
          aria-label="Vidéo du sabot à boucle"
        >
          <source src="/media/video-hero.web.mp4" type="video/mp4" />
          <source src="/media/video-hero.mp4" type="video/mp4" />
        </video>
        <p className="spine">Maroc Qualité</p>
      </div>

      <div className="hero-plate">
        <div className="plate-brand">
          <Photo
            className="logo"
            webp="/media/logo.webp"
            src="/media/logo.jpg"
            alt="Maroc Qualité"
            priority
          />
          <p className="eyebrow">Sabot à boucle</p>
        </div>

        <div className="plate-offer">
          <h1>Le sabot à boucle.</h1>
          <p className="deck">Noir, marron foncé, camel ou beige. Du 36 au 41.</p>
          <p className="price">
            <span>{PRICE}</span> DH
          </p>
          <p className="ship">Livraison incluse partout au Maroc</p>
          <p className="cod">Paiement à la livraison</p>
          <a className="btn" href="#commander" onClick={order}>
            Commander maintenant
          </a>
          <p className="plate-note">{formatDh(PRICE)} la paire, sans frais de port à ajouter.</p>
        </div>
      </div>
    </header>
  );
}
