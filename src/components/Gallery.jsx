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
        <p className="lede">Photos et vidéos du modèle que vous recevez.</p>
      </div>
      <p className="watermark" aria-hidden="true">
        Sabot
      </p>
      <div className="gallery-grid">
        <figure className="frame frame-main">
          <Photo
            webp="/media/arrangement.webp"
            src="/media/arrangement.jpg"
            alt="Sabots à boucle noir, marron foncé, camel et beige"
          />
          <figcaption>Quatre coloris</figcaption>
        </figure>
        <figure className="frame frame-video">
          <video
            controls
            playsInline
            preload="none"
            poster="/media/display.jpg"
            aria-label="Deuxième vidéo du sabot à boucle"
          >
            <source src="/media/video-detail.web.mp4" type="video/mp4" />
            <source src="/media/video-detail.mp4" type="video/mp4" />
          </video>
          <figcaption>Vidéo</figcaption>
        </figure>
        <figure className="frame frame-side">
          <Photo
            webp="/media/display.webp"
            src="/media/display.jpg"
            alt="Sabot à boucle marron foncé, présenté avec les autres coloris"
          />
          <figcaption>Détail</figcaption>
        </figure>
        <figure className="frame frame-wide">
          <Photo
            webp="/media/lineup.webp"
            src="/media/lineup.jpg"
            alt="Sabots à boucle alignés, pointures 36 à 41"
          />
          <figcaption>Pointures 36 à 41</figcaption>
        </figure>
        <figure className="frame frame-replay">
          <video
            controls
            playsInline
            preload="none"
            poster="/media/arrangement.jpg"
            aria-label="Vidéo du sabot à boucle, avec le son"
          >
            <source src="/media/video-hero.web.mp4" type="video/mp4" />
            <source src="/media/video-hero.mp4" type="video/mp4" />
          </video>
          <figcaption>Revoir la vidéo</figcaption>
        </figure>
      </div>
    </section>
  );
}
