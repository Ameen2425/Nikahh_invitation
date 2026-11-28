# Royal Emerald & Gold — Muslim Nikah Invitation

A mobile-first, luxury Muslim Nikah invitation website for **Sheik Mahaboob Basha** & **Kursheed Bee**, built with **React**, **Vite**, **Framer Motion**, and **Swiper.js**.

---

## 1. How to Install Dependencies

Ensure you have **Node.js 18+** installed, then run:

```bash
npm install
```

## 2. How to Run the Website

Start the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 3. Where to Add the Two Ring-Exchange Photographs

Place your two special ring-exchange photographs in `public/images/`:

- `public/images/ring-exchange-1.jpg` (First featured memory)
- `public/images/ring-exchange-2.jpg` (Second featured memory)

## 4. Where to Add More Gallery Photographs

Place additional compressed `.jpg` or `.webp` photographs inside:

```
public/images/gallery/
```

## 5. How to Update the Photo Configuration

Open `src/data/photos.js` and add a new object to `GALLERY_PHOTOS`:

```js
{
  id: 'gallery-10',
  src: '/images/gallery/your-new-photo.jpg',
  alt: 'Descriptive alt text for accessibility',
  caption: 'Short poetic caption',
  orientation: 'portrait', // or 'landscape'
  objectPosition: '50% 25%', // keeps faces and hands centered
}
```

## 6. Where to Add Background Music

Place your MP3 audio file at:

```
public/audio/background.mp3
```

The floating music player (`src/components/MusicPlayer.jsx`) starts playback only after the visitor clicks **Open Invitation**, and gracefully handles missing audio files or browser playback restrictions.

## 7. How to Replace the WhatsApp Preview Image

Replace `public/og-image.jpg` with a **1200 × 630 px** JPEG image.  
**Important:** After deploying to Vercel, update the `og:image`, `og:image:secure_url`, and `twitter:image` meta tags in `index.html` to use your **absolute HTTPS URL** (for example, `https://your-domain.vercel.app/og-image.jpg`) so WhatsApp and social platforms reliably fetch the preview card.

## 8. How to Deploy Through GitHub and Vercel

1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial Nikah invitation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Vercel will auto-detect **Vite** (`npm run build`, output directory `dist`). Click **Deploy**.
4. Once deployed, update `og:image` in `index.html` with your live `https://...vercel.app/og-image.jpg` URL and redeploy.

## 9. How to Test the Website on a Real Mobile Phone

1. Run `npm run dev -- --host` on your computer.
2. Connect your Android or iPhone to the same Wi-Fi network and open the **Network URL** shown in the terminal (e.g. `http://192.168.x.x:5173`).
3. Verify scrolling, touch-swiping in the gallery & lightbox, music playback after tapping **Open Invitation**, and the **Open in Google Maps** button.

## 10. How to Share the Final Public Link Through WhatsApp

1. Note that `localhost` URLs do **not** generate WhatsApp link previews—always test with your live HTTPS Vercel URL.
2. Paste your deployed URL into the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or [OpenGraph.xyz](https://www.opengraph.xyz/) to verify the 1200 × 630 preview image, title, and description.
3. Send the live URL in a WhatsApp chat to yourself first to confirm the Royal Emerald & Gold preview card appears, or use the **Share Invitation** button at the bottom of the invitation.
