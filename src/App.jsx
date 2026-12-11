import { useEffect, useState } from 'react';
import Campaign from './components/Campaign.jsx';
import ColorStudy from './components/ColorStudy.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
import Hero from './components/Hero.jsx';
import OrderForm from './components/OrderForm.jsx';
import StickyCta from './components/StickyCta.jsx';
import { MAX_QTY } from './content/product.js';
import { trackInitiateCheckout, trackViewContent } from './lib/pixel.js';
import { readUtm } from './lib/utm.js';

export default function App() {
  const [colorId, setColorId] = useState(null);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    readUtm();
    trackViewContent();
    const form = document.getElementById('commander');
    if (!form) return undefined;
    const watch = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackInitiateCheckout();
          watch.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    watch.observe(form);
    return () => watch.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#commander">
        Aller à la commande
      </a>
      <Hero />
      <main>
        <Gallery />
        <ColorStudy colorId={colorId} size={size} onColor={setColorId} onSize={setSize} />
        <Campaign />
        <OrderForm
          colorId={colorId}
          size={size}
          qty={qty}
          onColor={setColorId}
          onSize={setSize}
          onQty={(value) => setQty(Math.min(MAX_QTY, Math.max(1, value)))}
          onConfirmed={() => setOrdered(true)}
          onResetSelection={() => {
            setColorId(null);
            setSize(null);
            setOrdered(false);
          }}
        />
        <Faq />
      </main>
      <Footer />
      <StickyCta hidden={ordered} />
    </>
  );
}
