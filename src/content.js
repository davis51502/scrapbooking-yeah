// Site content in one place: downloads, photos and foil colors.

export const orderForm = {
  name: 'Work Order Form',
  description: 'Download our work order form',
  path: '/gallery/OrderForm-Si2025.pdf',
  size: 'PDF · 3.7 MB',
};

export const emblems = {
  name: 'Emblems',
  description: 'Browse our collection of emblems',
  path: '/gallery/Emblems_2009.pdf',
  size: 'PDF · 443 KB',
};

// Each photo has a small (~800px) and large (~1600px) version in /public/images.
const img = (name) => ({
  sm: `/images/${name}-sm.jpg`,
  lg: `/images/${name}-lg.jpg`,
});

// "Featured Works" photos.
export const featuredWorks = [
  {
    id: 'wedding',
    caption: 'Candice & Jaime, 2012',
    alt: 'White wedding album with an embroidered swirl and "Candice & Jaime, August 25th, 2012" imprinted in foil',
    width: 800,
    height: 1072,
    focus: '50% 60%',
    ...img('wedding-album'),
  },
  {
    id: 'memorial',
    caption: 'In memory of Jaime',
    alt: 'Black album reading "In Memory of… Jaime B. Mateo" in gold foil with a decorative flourish and dates',
    width: 800,
    height: 1004,
    focus: '50% 25%',
    ...img('memorial-album'),
  },
  {
    id: 'halloween',
    caption: 'Halloween',
    alt: 'Orange album with the quote "If the broom fits ride it." imprinted in purple foil',
    width: 800,
    height: 1056,
    focus: '50% 25%',
    ...img('halloween-album'),
  },
  {
    id: 'toddler',
    caption: 'Haley’s toddler years',
    alt: 'Pale pink album with "Haley Rae Wollesen, Toddler 2006–2008" on the spine and a ladybug emblem on the cover',
    width: 800,
    height: 1067,
    focus: '50% 40%',
    ...img('toddler-album'),
  },
];

// Photos used as decoration beside the welcome text and About Us.
export const heroPhoto = {
  alt: 'Gray linen album cover reading "McKinley Family Memories" in gold foil with a gold border',
  width: 800,
  height: 405,
  ...img('family-memories-album'),
};

export const aboutPhoto = {
  alt: 'Several imprinted albums, including a purple "Childhood Memories" album and "The McKinley Family Vacation"',
  width: 603,
  height: 399,
  sm: '/images/album-collection-sm.jpg',
};

// Photos of the real foil samples (72 × 36 px).
const foil = (name, file) => ({ name, image: `/images/foils/${file}.jpg` });

export const foilColors = [
  foil('Gold', 'gold'),
  foil('Silver', 'silver'),
  foil('Red', 'red'),
  foil('Purple', 'purple'),
];

export const matteColors = [
  foil('Light Blue', 'blue'),
  foil('Pink', 'pink'),
  foil('Black', 'black'),
  foil('Orange', 'orange'),
];
