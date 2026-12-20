# Scrapbook Impressions

Website for [Scrapbook Impressions](https://scrapbookimpressions.org): personalized foil
imprinting on scrapbook albums by Brooke Wollesen.

## Working on the site

```bash
npm install
npm start        # local preview at http://localhost:3000
npm run build    # production build into build/
```

Pushing to `main` deploys automatically (see `.github/workflows/deploy.yml`).

## Where things live

The site is a single page. The old addresses (`/services`, `/gallery`, `/contact`) still
work and open that page at the matching section.

| What | Where |
| --- | --- |
| Page sections (Services, Contact, Foil and Fonts, About Us, Featured Works) | `src/pages/Home.js` |
| Contact form | `src/components/ContactForm.js` |
| Download links, photos and foil colors | `src/content.js` |
| Colors, fonts and buttons | `src/styles/global.css` |
| Photos (`-sm` about 800px, `-lg` about 1600px) and foil swatches | `public/images/` |
| Work order form and emblems PDFs | `public/gallery/` |
| Original logo files | `brand/` |

### Updating the order form

Replace `public/gallery/OrderForm-Si2025.pdf`. If the file name changes, update
`orderForm.path` in `src/content.js`.

The contact form sends messages through [Web3Forms](https://web3forms.com).
