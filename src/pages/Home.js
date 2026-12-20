import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { DownloadIcon } from '../components/Icons';
import {
  aboutPhoto,
  emblems,
  featuredWorks,
  foilColors,
  heroPhoto,
  matteColors,
  orderForm,
} from '../content';
import './Home.css';

function Swatches({ colors }) {
  return (
    <ul className="swatches">
      {colors.map((c) => (
        <li key={c.name} className="swatch">
          <img className="swatch__image" src={c.image} width="72" height="36" alt="" loading="lazy" />
          <span className="swatch__name">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

// The whole site is one page. The old addresses (/services, /gallery,
// /contact) still work: they open this page at the matching section.
function Home({ section }) {
  // location.key changes on every click, so tapping the same menu link
  // again still scrolls back to its section.
  const { key } = useLocation();

  useEffect(() => {
    const target = section && document.getElementById(section);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [section, key]);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <h1>
              Welcome to Scrapbook Impressions
            </h1>
            <p className="hero__lead">Preserving Your Memories, One Page at a Time</p>
            <div className="btn-row">
              <a href={orderForm.path} className="btn btn--primary" download>
                <DownloadIcon /> Work Order Form
              </a>
              <Link to="/contact" className="btn btn--outline">
                Contact
              </Link>
            </div>
          </div>
          <figure className="photo hero__photo">
            <img
              src={heroPhoto.sm}
              srcSet={`${heroPhoto.sm} 800w, ${heroPhoto.lg} 1600w`}
              sizes="(min-width: 60rem) 32rem, 90vw"
              width={heroPhoto.width}
              height={heroPhoto.height}
              alt={heroPhoto.alt}
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section id="services" className="section" aria-labelledby="services-title">
        <div className="container">
          <h2 id="services-title" className="section-title">Services</h2>
          <ul className="downloads">
            {[orderForm, emblems].map((doc, i) => (
              <li key={doc.name} className={`download${i === 0 ? ' download--main' : ''}`}>
                <h3>{doc.name}</h3>
                <p>{doc.description}</p>
                <a
                  href={doc.path}
                  download
                  className={`btn ${i === 0 ? 'btn--primary' : 'btn--outline'}`}
                >
                  <DownloadIcon /> Download PDF
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="section section--deep" aria-labelledby="contact-title">
        <div className="container contact">
          <div className="contact__intro">
            <h2 id="contact-title">Ready to Start Your Project?</h2>
            <p>Contact us today to discuss your custom scrapbook design.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section id="gallery" className="section" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-head">
            <h2 id="gallery-title">Foil and Fonts</h2>
            <p>
              Explore our collection of foil designs and fonts to add a unique touch to your scrapbook
              pages.
            </p>
          </div>
          <div className="foil-groups">
            <div className="foil-group">
              <h3>Foil</h3>
              <Swatches colors={foilColors} />
            </div>
            <div className="foil-group">
              <h3>Matte Finish</h3>
              <Swatches colors={matteColors} />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section--deep" aria-labelledby="about-title">
        <div className="container">
          <div className="about">
            <figure className="photo about__photo">
              <img
                src={aboutPhoto.sm}
                width={aboutPhoto.width}
                height={aboutPhoto.height}
                alt={aboutPhoto.alt}
                loading="lazy"
              />
            </figure>
            <div>
              <h2 id="about-title">About Us</h2>
              <p className="about__intro">Crafting Memories Since 2003</p>
              <p>
                Hi, I'm Brooke Wollesen, a passionate scrapbook artist dedicated to helping you preserve
                life's precious moments. For over two decades, I've been transforming cherished photos
                and memories into beautiful, handcrafted scrapbooks that tell your unique story.
              </p>
            </div>
          </div>

          <h2 className="section-title featured-title">Featured Works</h2>
          <ul className="featured">
            {featuredWorks.map((photo) => (
              <li key={photo.id} className="featured__item">
                <img
                  src={photo.sm}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.focus }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Home;
