import { Link } from 'react-router-dom';
import Wordmark from './Wordmark';
import { emblems, orderForm } from '../content';
import './SiteFooter.css';

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Wordmark />
          <p>Preserving Your Memories, One Page at a Time</p>
        </div>
        <ul className="footer-links">
          <li><a href={orderForm.path} download>{orderForm.name} (PDF)</a></li>
          <li><a href={emblems.path} download>{emblems.name} (PDF)</a></li>
          <li><Link to="/contact" viewTransition>Contact</Link></li>
        </ul>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} Scrapbook Impressions</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
