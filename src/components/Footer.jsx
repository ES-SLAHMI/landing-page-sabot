import Photo from './Photo.jsx';
import { formatDh, PRICE } from '../content/product.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Photo webp="/media/logo.webp" src="/media/logo.jpg" alt="" className="logo" />
      <p>Maroc Qualité ✦ Sabot à boucle</p>
      <p>{formatDh(PRICE)} la paire</p>
      <p>Livraison incluse partout au Maroc. Paiement à la livraison.</p>
    </footer>
  );
}
