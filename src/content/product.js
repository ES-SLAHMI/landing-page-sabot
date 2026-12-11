export const BRAND = 'Maroc Qualité';
export const PRODUCT_NAME = 'Sabot à boucle';
export const PRICE = 250;
export const MAX_QTY = 10;

export const COLORS = [
  {
    id: 'noir',
    label: 'Noir',
    swatch: '#1C1C1C',
    image: '/media/color-noir.jpg',
    webp: '/media/color-noir.webp',
  },
  {
    id: 'marron',
    label: 'Marron foncé',
    swatch: '#4A3024',
    image: '/media/color-marron.jpg',
    webp: '/media/color-marron.webp',
  },
  {
    id: 'camel',
    label: 'Camel',
    swatch: '#A67C52',
    image: '/media/color-camel.jpg',
    webp: '/media/color-camel.webp',
  },
  {
    id: 'beige',
    label: 'Beige',
    swatch: '#CDB892',
    image: '/media/color-beige.jpg',
    webp: '/media/color-beige.webp',
  },
];

export const SIZES = [36, 37, 38, 39, 40, 41];

export const WHATSAPP_NUMBER = '+212 716-620617';
export const WHATSAPP_URL = `https://wa.me/212716620617?text=${encodeURIComponent('Bonjour, je souhaite commander le sabot à boucle.')}`;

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
