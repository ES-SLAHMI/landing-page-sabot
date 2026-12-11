import Photo from './Photo.jsx';
import { formatDh, PRICE } from '../content/product.js';
import WhatsAppLink from './WhatsAppLink.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Photo webp="/media/logo.webp" src="/media/logo.jpg" alt="" className="logo" />
      <p>Maroc Qualité ✦ Sabot à boucle</p>
      <p>{formatDh(PRICE)} la paire</p>
      <p>Livraison incluse partout au Maroc. Paiement à la livraison.</p>
      <WhatsAppLink className="whatsapp whatsapp-quiet">WhatsApp +212 716-620617</WhatsAppLink>
    </footer>
  );
}
