import { Link } from 'react-router-dom';
import { ArrowRightIcon, DownloadIcon } from '../components/Icons';
import { albums, orderFormUrl, pricing } from '../content';
import './Home.css';

const byId = Object.fromEntries(albums.map((a) => [a.id, a]));
const featured = ['wedding', 'memorial', 'halloween', 'toddler'].map((id) => byId[id]);

const steps = [
  {
    title: 'Choose your words',
    text: 'Names, dates, a title or a favorite saying. Write each line out on the order form, up to five lines per album.',
  },
  {
    title: 'Pick the details',
    text: 'Select a foil color, a classic or script type style, a size, and where each line goes: the front cover, the spine or the back cover. You can add an emblem too.',
  },
  {
    title: 'Brooke imprints it',
    text: 'Send or bring your album with the order form. Each line is carefully foil-imprinted, so the album is ready to fill and treasure.',
  },
];

const highlights = [
  { value: '20+', label: 'years of imprinting' },
  { value: '8', label: 'foil colors, plus more on request' },
  { value: '3', label: 'places to imprint: cover, spine and back' },
];

function Home() {
  const hero = byId.family;
  const accent = byId.wedding;

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <span className="eyebrow">Album foil imprinting · Since 2003</span>
            <h1>
              Your memories,{' '}
              <span className="home-hero__accent foil-text">beautifully imprinted</span>
            </h1>
            <p className="home-hero__lead">
              Personalized names, dates and emblems pressed in foil on scrapbook albums: for weddings,
              new babies, family trips and every memory you want to keep close.
            </p>
            <div className="btn-row">
              <Link to="/gallery" className="btn btn--primary">
                See the gallery <ArrowRightIcon />
              </Link>
              <Link to="/services" className="btn btn--outline">
                Services &amp; pricing
              </Link>
            </div>
          </div>

          <div className="home-hero__photos">
            <figure className="print home-hero__print home-hero__print--main">
              <img
                src={hero.sm}
                srcSet={`${hero.sm} 800w, ${hero.lg} 1600w`}
                sizes="(min-width: 60rem) 34rem, 90vw"
                width={hero.width}
                height={hero.height}
                alt={hero.alt}
                fetchPriority="high"
              />
            </figure>
            <figure className="print home-hero__print home-hero__print--accent">
              <img
                src={accent.sm}
                width={accent.width}
                height={accent.height}
                alt={accent.alt}
              />
            </figure>
            <span className="home-hero__tape" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="At a glance">
        <ul className="container highlights__list">
          {highlights.map((item) => (
            <li key={item.label}>
              <span className="highlights__value">{item.value}</span>
              <span className="highlights__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps</h2>
            <p>Every album is personalized one line at a time, exactly the way you want it.</p>
          </div>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} className="step">
                <span className="step__number script" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Recent work</span>
            <h2>Albums made to be kept</h2>
            <p>A few of the albums Brooke has personalized for families over the years.</p>
          </div>
          <div className="featured-grid">
            {featured.map((album, i) => (
              <figure key={album.id} className={`print featured-card featured-card--${i + 1}`}>
                <img
                  src={album.sm}
                  width={album.width}
                  height={album.height}
                  alt={album.alt}
                  loading="lazy"
                  style={{ objectPosition: album.focus }}
                />
                <figcaption>
                  <strong>{album.title}</strong>
                  {album.detail}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="center-row">
            <Link to="/gallery" className="btn btn--outline">
              View the full gallery <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about">
          <figure className="print about__photo">
            <img
              src={byId.collection.sm}
              width={byId.collection.width}
              height={byId.collection.height}
              alt={byId.collection.alt}
              loading="lazy"
            />
          </figure>
          <div className="about__copy">
            <span className="eyebrow">Meet the artist</span>
            <h2>Hi, I'm Brooke</h2>
            <p>
              For over two decades I've helped families turn their scrapbook albums into keepsakes, with
              names, dates and little details imprinted in foil so each one tells its own story.
            </p>
            <p>
              Whether it's a baby's first year, a wedding, a graduation or a family vacation, I'd love to
              help you make an album you'll be proud to pass down.
            </p>
            <p className="about__signature script">Brooke Wollesen</p>
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Pricing</span>
            <h2>Simple, per-line pricing</h2>
            <p>You only pay for what you imprint.</p>
          </div>
          <ul className="price-strip">
            {pricing.map((item) => (
              <li key={item.label}>
                <span className="price-strip__price">${item.price}</span>
                <span className="price-strip__label">{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="center-row">
            <Link to="/services" className="btn btn--outline">
              See all the options <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Ready to personalize an album?</h2>
            <p>Download the order form, or send Brooke a note with any questions.</p>
          </div>
          <div className="btn-row">
            <a href={orderFormUrl} className="btn btn--light" target="_blank" rel="noreferrer">
              <DownloadIcon /> Order form (PDF)
            </a>
            <Link to="/contact" className="btn btn--ghost-light">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
