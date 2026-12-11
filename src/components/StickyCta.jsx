import { useEffect, useState } from 'react';
import { formatDh, PRICE } from '../content/product.js';
import { trackInitiateCheckout } from '../lib/pixel.js';
import { scrollToId } from '../lib/scroll.js';
import WhatsAppLink from './WhatsAppLink.jsx';

export default function StickyCta({ hidden }) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    const form = document.getElementById('commander');
    if (!hero || !form) return undefined;

    const heroWatch = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0.18 });
    const formWatch = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.2 });
    heroWatch.observe(hero);
    formWatch.observe(form);
    return () => {
      heroWatch.disconnect();
      formWatch.disconnect();
    };
  }, [hidden]);

  function order(event) {
    event.preventDefault();
    trackInitiateCheckout();
    scrollToId('commander');
  }

  const show = pastHero && !formVisible && !hidden;

  return (
    <>
      <WhatsAppLink className={`wa-float${show ? ' is-raised' : ''}`} iconOnly />
      <div className={`dock ${show ? 'is-visible' : ''}`} aria-hidden={show ? undefined : true}>
        <div>
          <strong>{formatDh(PRICE)}</strong>
          <span>Livraison incluse</span>
        </div>
        <a className="dock-order" href="#commander" onClick={order}>
          Commander
        </a>
      </div>
    </>
  );
}
