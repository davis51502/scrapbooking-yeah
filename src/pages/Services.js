import { DownloadIcon } from '../components/Icons';
import { emblems, orderForm } from '../content';
import './Services.css';

function Services() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="scribble">Services</h1>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <ul className="downloads">
            {[orderForm, emblems].map((doc, i) => (
              <li key={doc.name} className={`download stitched${i === 0 ? ' download--main' : ''}`}>
                <h2>{doc.name}</h2>
                <p>{doc.description}</p>
                <a
                  href={doc.path}
                  download
                  className={`btn ${i === 0 ? 'btn--primary' : 'btn--outline'}`}
                >
                  <DownloadIcon /> Download PDF
                </a>
                <span className="download__meta">{doc.size}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Services;
