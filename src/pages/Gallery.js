import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  ExpandIcon,
} from '../components/Icons';
import { albums, foils, orderFormUrl } from '../content';
import './Gallery.css';

function Swatch({ name, swatch }) {
  return (
    <li className="swatch">
      <span className="swatch__chip" style={{ background: swatch }} aria-hidden="true" />
      <span className="swatch__name">{name}</span>
    </li>
  );
}

function Gallery() {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const current = albums[index];

  const show = (i) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (dir) => setIndex((i) => (i + dir + albums.length) % albums.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    // Close when the backdrop is clicked. closedby="any" does this natively;
    // the listener covers browsers (such as Safari) that don't support it yet.
    dialog.setAttribute('closedby', 'any');
    if ('closedBy' in HTMLDialogElement.prototype) return undefined;

    const onClick = (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      const inside =
        r.top <= event.clientY && event.clientY <= r.bottom &&
        r.left <= event.clientX && event.clientX <= r.right;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Gallery</span>
          <h1>Albums &amp; foil colors</h1>
          <p>
            Every album here was personalized by Brooke. Tap any photo to see it larger, then browse the
            foil colors and emblems you can choose from.
          </p>
        </div>
      </header>

      <section className="section section--tight-top" aria-labelledby="work-title">
        <div className="container">
          <h2 id="work-title" className="visually-hidden">Recent albums</h2>
          <ul className="masonry">
            {albums.map((album, i) => (
              <li key={album.id}>
                <figure className="print masonry__item">
                  <button type="button" className="masonry__button" onClick={() => show(i)}>
                    <img
                      src={album.sm}
                      width={album.width}
                      height={album.height}
                      alt={album.alt}
                      loading={i < 3 ? undefined : 'lazy'}
                    />
                    <span className="masonry__zoom" aria-hidden="true"><ExpandIcon /></span>
                    <span className="visually-hidden">, view larger</span>
                  </button>
                  <figcaption>
                    <strong>{album.title}</strong>
                    {album.detail}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="foils-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Foil colors</span>
            <h2 id="foils-title">Choose your foil</h2>
            <p>
              Eight standard colors in shiny metallic or soft matte finishes. Other colors are available,
              just ask.
            </p>
          </div>

          <div className="foil-groups">
            <div className="foil-group">
              <h3>Metallic</h3>
              <ul className="swatches">
                {foils.metallic.map((f) => <Swatch key={f.name} {...f} />)}
              </ul>
            </div>
            <div className="foil-group">
              <h3>Matte</h3>
              <ul className="swatches">
                {foils.matte.map((f) => <Swatch key={f.name} {...f} />)}
              </ul>
            </div>
          </div>
          <p className="swatch-note">Colors shown on screen are approximate.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="style-title">
        <div className="container style-grid">
          <div className="style-card">
            <span className="eyebrow">Type styles</span>
            <h2 id="style-title">Classic or script</h2>
            <p>Each line can be set in a classic serif or a flowing script, in three sizes.</p>
            <div className="type-samples" aria-hidden="true">
              <span className="type-samples__classic">Family</span>
              <span className="type-samples__script script">Family</span>
            </div>
            <p className="type-sizes">Available in 18, 24 and 36 point</p>
          </div>

          <div className="style-card style-card--emblems">
            <span className="eyebrow">Emblems</span>
            <h2>Add a little symbol</h2>
            <p>
              Hearts, baby feet, a graduation cap, wedding rings, paw prints, palm trees, sports balls,
              animals and dozens more. Each emblem is $5.
            </p>
            <div className="btn-row">
              <a href={orderFormUrl} className="btn btn--primary" target="_blank" rel="noreferrer">
                <DownloadIcon /> See all emblems (PDF)
              </a>
            </div>
            <p className="small-print">The full emblem sheet is on page 2 of the order form.</p>
          </div>
        </div>
        <div className="container center-row">
          <Link to="/services" className="btn btn--outline">
            Pricing &amp; how to order <ArrowRightIcon />
          </Link>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onKeyDown={onKeyDown}
      >
        {/* First in order, so it receives focus when the dialog opens. */}
        <form method="dialog">
          <button className="lightbox__btn lightbox__close">
            <CloseIcon /><span className="visually-hidden">Close</span>
          </button>
        </form>
        <figure className="lightbox__figure">
          <img
            key={current.id}
            src={current.lg}
            width={current.width}
            height={current.height}
            alt={current.alt}
            fetchPriority="low"
          />
          <figcaption>
            <h1 id="lightbox-title" className="lightbox__title">{current.title}</h1>
            <p>{current.detail}</p>
            <p className="lightbox__count">{index + 1} of {albums.length}</p>
          </figcaption>
        </figure>
        <div className="lightbox__controls">
          <button type="button" className="lightbox__btn" onClick={() => step(-1)}>
            <ChevronLeftIcon /><span className="visually-hidden">Previous photo</span>
          </button>
          <button type="button" className="lightbox__btn" onClick={() => step(1)}>
            <ChevronRightIcon /><span className="visually-hidden">Next photo</span>
          </button>
        </div>
      </dialog>
    </>
  );
}

export default Gallery;
