import { Link } from 'react-router-dom';
import { CheckIcon, DownloadIcon } from '../components/Icons';
import { contact, orderFormUrl, pricing } from '../content';
import './Services.css';

const options = [
  {
    title: 'Where it goes',
    items: ['Front cover', 'Spine', 'Back cover', 'Centered, lower right, or wherever you like'],
  },
  {
    title: 'Foil colors',
    items: ['Gold, silver, red or purple (metallic)', 'Light blue, pink, orange or black (matte)', 'Other colors on request'],
  },
  {
    title: 'Lettering',
    items: ['Classic serif or flowing script', '18, 24 or 36 point sizes', 'Up to five lines per album'],
  },
];

const orderSteps = [
  'Download and print the work order form. Use a separate form for each album.',
  'Write out each line exactly as it should appear, using upper and lower case. Circle the size and style for each line.',
  'Mark where each line goes on the cover, spine and back cover diagrams, and choose any emblems from page 2.',
  'Send or bring your album and completed form to Brooke. Checks are payable to Brooke Wollesen.',
];

function Services() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Services &amp; pricing</span>
          <h1>Personalized foil imprinting</h1>
          <p>
            Add names, dates, titles and emblems to your scrapbook albums in a beautiful, lasting foil
            finish, with simple per-line pricing.
          </p>
        </div>
      </header>

      <section className="section section--tight-top" aria-labelledby="pricing-title">
        <div className="container">
          <h2 id="pricing-title" className="visually-hidden">Pricing</h2>
          <ul className="price-cards">
            {pricing.map((item, i) => (
              <li key={item.label} className={`price-card${i === 0 ? ' price-card--featured' : ''}`}>
                <span className="price-card__label">{item.label}</span>
                <span className="price-card__price">
                  <span className="price-card__currency">$</span>{item.price}
                </span>
                <span className="price-card__note">{item.note}</span>
              </li>
            ))}
          </ul>
          <p className="price-example">
            <strong>Example:</strong> a two-line cover with a name and a date, plus a heart emblem, is
            $12 + $10 + $5 = <strong>$27</strong>.
          </p>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="options-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Your options</span>
            <h2 id="options-title">Make it your own</h2>
            <p>
              Mix and match foil colors, sizes and styles line by line. <Link to="/gallery">See the foil
              colors and examples</Link>.
            </p>
          </div>
          <div className="option-grid">
            {options.map((group) => (
              <div key={group.title} className="option-card">
                <h3>{group.title}</h3>
                <ul className="check-list">
                  {group.items.map((item) => (
                    <li key={item}><CheckIcon />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="order" aria-labelledby="order-title">
        <div className="container order">
          <div className="order__copy">
            <span className="eyebrow">How to order</span>
            <h2 id="order-title">Ordering is easy</h2>
            <ol className="order-steps">
              {orderSteps.map((text) => <li key={text}>{text}</li>)}
            </ol>
          </div>

          <aside className="order-card" aria-label="Order form download">
            <span className="order-card__script script">Work Order Form</span>
            <p>Two pages: the order form, plus the full sheet of emblems to choose from.</p>
            <a href={orderFormUrl} className="btn btn--primary order-card__btn" target="_blank" rel="noreferrer">
              <DownloadIcon /> Download order form (PDF)
            </a>
            <p className="order-card__help">
              Questions before you order? Call or text{' '}
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a> or{' '}
              <Link to="/contact">send a message</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

export default Services;
