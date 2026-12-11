import Photo from './Photo.jsx';

export default function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="gallery-ground" aria-hidden="true">
        <Photo webp="/media/campaign/linen.webp" src="/media/campaign/linen.jpg" alt="" />
      </div>
      <div className="section-head">
        <p className="index">01 — Images</p>
        <h2 id="gallery-title">La paire, telle qu’elle part.</h2>
        <p className="lede">Photos et vidéo du modèle que vous recevez.</p>
      </div>
      <p className="watermark" aria-hidden="true">
        Sabot
      </p>
      <div className="gallery-grid">
        <figure className="frame frame-main">
          <Photo
            webp="/media/studio-trio.webp"
            src="/media/studio-trio.jpg"
            alt="Sabots à boucle beige, noir et marron foncé"
          />
          <figcaption>Beige, noir, marron</figcaption>
        </figure>
        <figure className="frame frame-side">
          <Photo
            webp="/media/studio-buckle.webp"
            src="/media/studio-buckle.jpg"
            alt="Bride et boucle dorée du sabot camel"
          />
          <figcaption>La boucle</figcaption>
        </figure>
        <figure className="frame frame-video">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/media/studio-camel.jpg"
            aria-label="Vidéo du sabot à boucle"
          >
            <source src="/media/video-hero.web.mp4" type="video/mp4" />
            <source src="/media/video-hero.mp4" type="video/mp4" />
          </video>
          <figcaption>Vidéo</figcaption>
        </figure>
      </div>
      <div className="proof">
        <p className="index">Stock</p>
        <p className="proof-title">Les paires, photographiées avant l’envoi.</p>
        <div className="proof-row">
          <figure>
            <Photo
              webp="/media/stock-colors.webp"
              src="/media/stock-colors.jpg"
              alt="Quatre sabots à boucle : camel, noir, beige et marron foncé, posés sur leurs boîtes"
            />
            <figcaption>Quatre coloris</figcaption>
          </figure>
          <figure>
            <Photo
              webp="/media/stock-sizes.webp"
              src="/media/stock-sizes.jpg"
              alt="Sabots à boucle en boîte, avec la pointure, et une semelle retournée"
            />
            <figcaption>En boîte</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
