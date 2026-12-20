import { Link } from 'react-router-dom';
import { DownloadIcon } from '../components/Icons';
import { aboutPhoto, featuredWorks, heroPhoto, orderForm } from '../content';
import './Home.css';

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <h1>Welcome to Scrapbook Impressions</h1>
            <p className="hero__lead">Preserving Your Memories, One Page at a Time</p>
            <div className="btn-row">
              <a href={orderForm.path} className="btn btn--primary" download>
                <DownloadIcon /> Work Order Form
              </a>
              <Link to="/contact" viewTransition className="btn btn--outline">
                Contact
              </Link>
            </div>
          </div>
          <figure className="photo hero__photo mounted tilt-right">
            <img
              src={heroPhoto.sm}
              srcSet={`${heroPhoto.sm} 800w, ${heroPhoto.lg} 1600w`}
              sizes="(min-width: 56rem) 32rem, 90vw"
              width={heroPhoto.width}
              height={heroPhoto.height}
              alt={heroPhoto.alt}
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="container about">
          <figure className="photo about__photo mounted tilt-left reveal">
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
              life's precious moments. For over two decades, I've been transforming cherished photos and
              memories into beautiful, handcrafted scrapbooks that tell your unique story.
            </p>
            <p className="signature" aria-hidden="true">Brooke</p>
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="featured-title">
        <div className="container">
          <h2 id="featured-title" className="section-title scribble">Featured Works</h2>
          <ul className="featured">
            {featuredWorks.map((photo, i) => (
              <li
                key={photo.id}
                className={`featured__item mounted reveal ${i % 2 ? 'tilt-right' : 'tilt-left'}`}
              >
                <img
                  src={photo.sm}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.focus }}
                />
                <p className="featured__caption">{photo.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section cta" aria-labelledby="cta-title">
        <div className="container">
          <h2 id="cta-title">Ready to Start Your Project?</h2>
          <p>Contact us today to discuss your custom scrapbook design.</p>
          <Link to="/contact" viewTransition className="btn btn--primary">Get Started</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
