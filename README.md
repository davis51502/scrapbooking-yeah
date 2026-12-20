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

| What | Where |
| --- | --- |
| Prices, contact details, album photos, foil colors | `src/content.js` |
| Pages (Home, Gallery, Services, Contact) | `src/pages/` |
| Header, footer and shared pieces | `src/components/` |
| Colors, fonts and buttons | `src/styles/global.css` |
| Photos used on the site | `public/images/` (`-sm` ≈ 800px, `-lg` ≈ 1600px) |
| Work order form PDF | `public/gallery/OrderForm-Si2025.pdf` |
| Original logo files | `brand/` |

### Adding a photo

1. Save two JPEG copies in `public/images/`: `name-sm.jpg` (800px wide) and `name-lg.jpg`
   (up to 1600px wide).
2. Add an entry to `albums` in `src/content.js` with a title, short detail and a description
   (`alt`) of what the photo shows.

### Updating the order form

Replace `public/gallery/OrderForm-Si2025.pdf`. If the file name changes, update
`orderFormUrl` in `src/content.js`.

The contact form sends messages through [Web3Forms](https://web3forms.com).
