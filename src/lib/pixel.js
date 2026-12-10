const fired = new Set();

export function installPixel() {
  const id = import.meta.env.VITE_META_PIXEL_ID;
  if (!id || window.__mqPixelInstalled) return;
  window.__mqPixelInstalled = true;

  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', id);
  window.fbq('track', 'PageView');
  fired.add('PageView');
}

function track(event, params, eventId) {
  const id = import.meta.env.VITE_META_PIXEL_ID;
  if (!id || typeof window.fbq !== 'function') return;
  const key = `${event}:${eventId || 'once'}`;
  if (fired.has(key)) return;
  fired.add(key);
  if (eventId) window.fbq('track', event, params, { eventID: eventId });
  else window.fbq('track', event, params);
}

export function trackViewContent() {
  track(
    'ViewContent',
    {
      content_name: 'Sabot à boucle',
      content_ids: ['sabot-boucle'],
      content_type: 'product',
      value: 250,
      currency: 'MAD',
    },
    'view-sabot',
  );
}

export function trackInitiateCheckout() {
  track(
    'InitiateCheckout',
    {
      content_name: 'Sabot à boucle',
      content_ids: ['sabot-boucle'],
      content_type: 'product',
      value: 250,
      currency: 'MAD',
    },
    'checkout-sabot',
  );
}

export function trackPurchase({ reference, value, quantity }) {
  track(
    'Purchase',
    {
      content_name: 'Sabot à boucle',
      content_ids: ['sabot-boucle'],
      content_type: 'product',
      value,
      currency: 'MAD',
      num_items: quantity,
    },
    reference,
  );
}
