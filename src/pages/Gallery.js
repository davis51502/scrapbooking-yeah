import { foilColors, matteColors } from '../content';
import './Gallery.css';

function Swatches({ colors }) {
  return (
    <ul className="swatches">
      {colors.map((c) => (
        <li key={c.name} className="swatch">
          <img className="swatch__image" src={c.image} width="72" height="36" alt="" />
          <span>{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

function Gallery() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="scribble">Foil and Fonts</h1>
          <p>
            Explore our collection of foil designs and fonts to add a unique touch to your scrapbook
            pages.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container foil-groups">
          <div className="foil-group stitched">
            <h2>Foil</h2>
            <Swatches colors={foilColors} />
          </div>
          <div className="foil-group stitched">
            <h2>Matte Finish</h2>
            <Swatches colors={matteColors} />
          </div>
        </div>
      </section>
    </>
  );
}

export default Gallery;
