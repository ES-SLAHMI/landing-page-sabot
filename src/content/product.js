export const BRAND = 'Maroc Qualité';
export const PRODUCT_NAME = 'Sabot à boucle';
export const PRICE = 250;
export const MAX_QTY = 10;

export const COLORS = [
  {
    id: 'noir',
    label: 'Noir',
    swatch: '#1C1C1C',
    image: '/media/crop-noir.webp',
    webp: '/media/crop-noir.webp',
  },
  {
    id: 'marron',
    label: 'Marron foncé',
    swatch: '#4A3024',
    image: '/media/crop-marron.webp',
    webp: '/media/crop-marron.webp',
  },
  {
    id: 'camel',
    label: 'Camel',
    swatch: '#A67C52',
    image: '/media/crop-camel.webp',
    webp: '/media/crop-camel.webp',
  },
  {
    id: 'beige',
    label: 'Beige',
    swatch: '#CDB892',
    image: '/media/crop-beige.webp',
    webp: '/media/crop-beige.webp',
    focus: '30% 62%',
  },
];

export const SIZES = [36, 37, 38, 39, 40, 41];

// Replace with the exact delay and shipping terms before the ads go live.
// Do not invent a number of days or a fee here.
export const EXCHANGE_POLICY =
  "L'échange concerne uniquement la pointure. Contactez-nous avec votre référence de commande pour l'organiser.";

export function formatDh(amount) {
  return `${amount} DH`;
}

export function colorById(id) {
  return COLORS.find((color) => color.id === id) || null;
}
