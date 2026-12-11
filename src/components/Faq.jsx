import { useState } from 'react';
import { EXCHANGE_POLICY, formatDh, PRICE } from '../content/product.js';

const ITEMS = [
  {
    q: 'Quelles pointures sont disponibles ?',
    a: 'Les pointures 36, 37, 38, 39, 40 et 41.',
  },
  {
    q: 'Quels coloris sont disponibles ?',
    a: 'Noir, marron foncé, camel et beige.',
  },
  {
    q: 'Comment commander ?',
    a: 'Choisissez un coloris et une pointure, indiquez la quantité, puis remplissez le formulaire. Vous pouvez aussi écrire sur WhatsApp au +212 716-620617. Aucun paiement en ligne n’est demandé.',
  },
  {
    q: 'Comment fonctionne le paiement à la livraison ?',
    a: `Vous réglez la commande en espèces au moment de la réception. Le prix est de ${formatDh(PRICE)} par paire, livraison incluse.`,
  },
  {
    q: 'La livraison est-elle comprise dans le prix ?',
    a: `Oui. La livraison est incluse partout au Maroc. Vous n’avez pas de frais de port à ajouter aux ${formatDh(PRICE)}.`,
  },
  {
    q: 'Quelle est votre politique d’échange et de retour ?',
    a: EXCHANGE_POLICY,
  },
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="section-head">
        <p className="index">05 — Questions</p>
        <h2 id="faq-title">Avant de commander.</h2>
      </div>
      <div className="faq-list">
        {ITEMS.map((item, index) => {
          const expanded = open === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div className="faq-item" key={item.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span>{item.q}</span>
                  <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
              </h3>
              <div id={panelId} role="region" hidden={!expanded}>
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
