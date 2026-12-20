import { Link } from 'react-router-dom';
import Wordmark from './Wordmark';
import { MailIcon, PhoneIcon, PinIcon } from './Icons';
import { contact, orderFormUrl } from '../content';
import './SiteFooter.css';

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Wordmark light />
          <p>Personalized foil imprinting on scrapbook albums, one album at a time since 2003.</p>
        </div>

        <div>
          <h2 className="footer-title">Explore</h2>
          <ul className="footer-list">
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/services">Services &amp; Pricing</Link></li>
            <li><a href={orderFormUrl} target="_blank" rel="noreferrer">Order form (PDF)</a></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Get in touch</h2>
          <ul className="footer-list footer-contact">
            <li><PhoneIcon /><a href={contact.phoneHref}>Call or text {contact.phoneDisplay}</a></li>
            <li><MailIcon /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><PinIcon /><span>{contact.location}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} Scrapbook Impressions · Brooke Wollesen</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
