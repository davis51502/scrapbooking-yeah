// Everything the site says about the business lives here, so prices,
// contact details and photos can be updated in one place.

export const contact = {
  phoneDisplay: '408.839.0478',
  phoneHref: 'tel:+14088390478',
  smsHref: 'sms:+14088390478',
  email: 'brookewollesen@gmail.com',
  location: 'Danville, California',
};

export const orderFormUrl = '/gallery/OrderForm-Si2025.pdf';

export const pricing = [
  { label: 'First line of text', price: 12, note: 'Names, titles, dates or a favorite quote' },
  { label: 'Each additional line', price: 10, note: 'Add lines to the cover, spine or back' },
  { label: 'Emblem', price: 5, note: 'Choose from dozens of designs' },
];

// Each photo has a small (~800px) and large (~1600px) version in /public/images.
const img = (name) => ({
  sm: `/images/${name}-sm.jpg`,
  lg: `/images/${name}-lg.jpg`,
});

export const albums = [
  {
    id: 'wedding',
    focus: '50% 60%',
    title: 'Wedding album',
    detail: 'Foil names and date beneath an embroidered design',
    alt: 'White wedding album with an embroidered swirl and "Candice & Jaime, August 25th, 2012" imprinted in foil',
    width: 800,
    height: 1072,
    ...img('wedding-album'),
  },
  {
    id: 'family',
    title: 'Family memories',
    detail: 'Gold foil title on gray linen',
    alt: 'Gray linen album cover reading "McKinley Family Memories" in gold foil with a gold border',
    width: 800,
    height: 405,
    ...img('family-memories-album'),
  },
  {
    id: 'memorial',
    focus: '50% 25%',
    title: 'Memorial album',
    detail: 'Gold foil with a flourish emblem on black',
    alt: 'Black album reading "In Memory of… Jaime B. Mateo" in gold foil with a decorative flourish and dates',
    width: 800,
    height: 1004,
    ...img('memorial-album'),
  },
  {
    id: 'toddler',
    focus: '50% 40%',
    title: 'Toddler years',
    detail: 'Name and years on the spine, ladybug emblem on the cover',
    alt: 'Pale pink album with "Haley Rae Wollesen, Toddler 2006–2008" on the spine and a ladybug emblem on the cover',
    width: 800,
    height: 1067,
    ...img('toddler-album'),
  },
  {
    id: 'halloween',
    focus: '50% 25%',
    title: 'Halloween album',
    detail: 'Purple foil quote on orange',
    alt: 'Orange album with the quote "If the broom fits ride it." imprinted in purple foil',
    width: 800,
    height: 1056,
    ...img('halloween-album'),
  },
  {
    id: 'collection',
    title: 'A few favorites',
    detail: 'Childhood, school, travel and vacation albums',
    alt: 'Several imprinted albums: a purple "Childhood Memories" album, an Amador Valley High School album, a BYU Jerusalem Study Abroad album and "The McKinley Family Vacation"',
    width: 603,
    height: 399,
    sm: '/images/album-collection-sm.jpg',
    lg: '/images/album-collection-sm.jpg',
  },
];

// Swatch colors approximate the real foils; ask Brooke for other colors.
export const foils = {
  metallic: [
    { name: 'Gold', swatch: 'linear-gradient(135deg, #8a6a24 0%, #e9d98a 38%, #b8933f 62%, #f3e7a8 82%, #9c7a2e 100%)' },
    { name: 'Silver', swatch: 'linear-gradient(135deg, #8d8689 0%, #e8e5e1 38%, #a7a1a3 62%, #f4f2ee 82%, #8f888b 100%)' },
    { name: 'Red', swatch: 'linear-gradient(135deg, #5e0c17 0%, #d8394f 40%, #9e1d31 64%, #e65a6c 84%, #6d0b1a 100%)' },
    { name: 'Purple', swatch: 'linear-gradient(135deg, #5a2459 0%, #d266d4 40%, #7a327c 64%, #e58ae6 84%, #5f285d 100%)' },
  ],
  matte: [
    { name: 'Light blue', swatch: '#93c7dc' },
    { name: 'Pink', swatch: '#f0b3cc' },
    { name: 'Orange', swatch: '#f47f5f' },
    { name: 'Black', swatch: '#151a15' },
  ],
};
