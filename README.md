# Sky Flowers

A website concept for Sky Flowers, a florist that takes orders by text message (WhatsApp works too).
The main feature is a bouquet builder: customers pick a size, colours and flowers, add delivery details, and the order opens in their texting app already written out, with WhatsApp as a backup.

Built with Vite, React (served by Preact's compat layer to keep the JavaScript small), Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/sky-flowers/
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Editing content

All the editable content lives in **`src/data/site.js`**: the shop's number, sizes, colour moods, flower types, delivery slots, discount and page copy.

### Adding real photos

Drop images into **`public/photos/`** (jpg, png, webp or avif). They show up in the gallery in filename order (`01.jpg`, `02.jpg`, …) and replace the illustrated placeholders. Restart `npm run dev` or rebuild after adding files. Captions and alt text go in `photoCaptions` in `site.js`.

### Hosting somewhere else

The site is built for `/sky-flowers/` (GitHub Pages). For Vercel or a custom domain, build with `BASE=/ npm run build`, or set `BASE=/` as an environment variable in Vercel.

## TODO: confirm with Sky Flowers before going live

Nothing below has been made up. These are the placeholders still waiting on the shop:

- [x] **Shop number**: +1 (425) 443-7105 in `SHOP_NUMBER` (`src/data/site.js`). Orders go by text, WhatsApp is the backup.
- [x] **Prices**: Small $65, Medium $85, Large $150 (`sizes` in `src/data/site.js`). The first-order 10% comes off in the builder's summary and the order message.
- [ ] **Delivery time slots**: Morning / Afternoon / Evening are placeholders with no hours (`timeWindows`).
- [ ] **Delivery area and address**: not shown anywhere yet.
- [ ] **Real bouquet photos** for `public/photos/`. The gallery shows six "Photo coming soon" slots for now.
- [ ] **Reviews and testimonials**: none yet. Add only real ones.
- [ ] **Social links** (Instagram etc.), if they want them in the footer.
- [ ] **First-order discount wording**: the 10% comes from the shop. Check they're happy with how it's added to the order message.
- [ ] **Colour swatches** in the custom mood: check they can actually source those colours.

## What's where

```
src/data/site.js              editable content
src/components/Bouquet.jsx    the animated SVG bouquet (size, mood and flower type)
src/components/Builder.jsx    the step-by-step builder
src/components/builder/       builder preview and steps
src/lib/whatsapp.js           builds the order message, sms: and wa.me links
src/components/Petals.jsx     falling petals in the hero (off for reduced motion)
src/components/Gallery.jsx    gallery and lightbox (swipe, arrow keys, Esc)
concept/                      the original static concept
```
