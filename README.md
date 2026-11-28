# Royal Emerald & Antique Gold — Digital Nikah Invitation

A luxury, mobile-first digital Nikah invitation web application crafted for **SHAIK MAHABOOB BASHA** (Son of **SHAIK AFZAL**) and **KHURSHEED BEE** (Daughter of **ABDUL MADEEN**), celebrating their blessed Nikah ceremony on **Sunday, 3 January 2027 at 11:30 AM (IST)** at **Alamkrutha Function Hall, Gudivada**.

---

## Visual Theme & Color Palette

Designed around a timeless **Royal Emerald Velvet & Antique 24K Gold** Muslim wedding aesthetic:

| Role | Color / Token | Hex / Value |
| :--- | :--- | :--- |
| Deep Emerald Background | `--deep-emerald` | `#052620` |
| Deepest Velvet Accent | `--deep-emerald-dark` | `#031915` |
| Royal Emerald Surface | `--royal-green` | `#0A4338` |
| Rich Emerald Highlight | `--royal-green-rich` | `#0E5648` |
| Antique Gold | `--antique-gold` | `#C6A45A` |
| Bright Antique Gold | `--antique-gold-bright` | `#ECC880` |
| Warm Ivory Text | `--warm-ivory` | `#F7F0DF` |
| Champagne Subtitles | `--champagne` | `#DCC99C` |
| Royal Burgundy Accent | `--burgundy` / `--burgundy-accent` | `#301722` / `#462031` |

### Typography
- **Display Headings**: `Cinzel` — classical serif capitals for names, titles, and section headers.
- **Editorial & Poetic Copy**: `Cormorant Garamond` — italic serif for subtitles, translations, and captions.
- **UI & Metadata**: `Plus Jakarta Sans` — clean, legible sans-serif for dates, buttons, and labels.
- **Arabic Calligraphy**: `Amiri` — traditional Naskh styling for *Bismillah* and *Barakallahu Lakuma*.

---

## UI / UX Highlights

1. **Interactive 3D Digital Envelope (`src/components/Opening.jsx`)**
   - Displays *Bismillah* calligraphy, a 3D emerald envelope with Mughal corner ornaments, and a centered antique-gold wax seal featuring an 8-point Islamic star.
   - Features the top gold-embossed envelope heading **`AKM'S GRAND INVITATION`** (`AKM'S` prominent, `GRAND INVITATION` tracked beneath with delicate gold separators).
   - **Music-Triggered Letter-by-Letter Animation**: Each character of `AKM'S GRAND INVITATION` is split into individual `motion.span` elements. When background music playback succeeds for the first time (verified via the HTML5 audio `'playing'` event), the characters reveal smoothly (`opacity: 0 → 1`, `y: 8px → 0`, `0.068s` stagger) with a soft antique-gold glow. Pausing/resuming never replays the animation, and if audio fails or the visitor opens the envelope first, the heading remains clearly visible.
   - Tapping the envelope opens the 3D flap (`rotateX: 175°`), triggers music playback on user gesture, and slides out the arched invitation card displaying **`ABDUL'S NIKAH INVITATION`**.

2. **Hero Arch Card (`src/components/Hero.jsx`)**
   - Islamic geometric arch frame featuring **`ABDUL'S NIKAH INVITATION`**, Arabic & English *Bismillah*, the couple's names in uppercase, an ornamental diamond divider, and ceremony date/time pill.

3. **Family Introductions (`src/components/FamilySection.jsx`)**
   - Balanced two-column card layout honoring both families (**Shaik Afzal** & **Abdul Madeen**).

4. **Sacred Ring Exchange & Editorial Portrait Gallery (`src/components/FeaturedMemories.jsx`, `src/components/PhotoGallery.jsx`, `src/components/Lightbox.jsx`)**
   - Dedicated 2-card showcase for the ring-exchange milestones.
   - Responsive **2-column mobile / 3-column desktop** portrait grid with Mughal corner frames, face-safe `object-position` framing, and full-screen interactive Lightbox viewer with keyboard/swipe navigation.

5. **Mughal Colonnade Live Countdown (`src/components/Countdown.jsx`)**
   - Four arched Mughal niche pillars counting down Days, Hours, Minutes, and Seconds to `2027-01-03T11:30:00+05:30`.

6. **Custom Stylized Venue Map (`src/components/VenueSection.jsx`)**
   - Bespoke emerald-and-gold vector map preview with pulsating pin and direct Google Maps navigation link for **Alamkrutha Function Hall, Gudivada**.

7. **Closing Dua, Calendar & Family Seal (`src/components/ClosingDua.jsx`, `src/components/AddToCalendar.jsx`)**
   - *Barakallahu Lakuma* dua in Arabic and English, one-tap **Add to Google Calendar** action, and the **Shaik & Abdul Families** MK monogram seal.

8. **Smart Background Audio & Scroll Progress (`src/App.jsx`, `src/components/MusicPlayer.jsx`)**
   - Floating music player accessible from both the opening envelope and main invitation.
   - Automatically pauses music when switching tabs, minimizing, or leaving the page (`visibilitychange`, `pagehide`, `blur`) and resumes cleanly on return (`pageshow`, `focus`) unless manually paused.
   - Top 2px antique-gold scroll progress bar (`useScroll` + `useSpring`).

---

## Mobile Performance & Optimization

Engineered for **60 FPS** scrolling on iOS Safari and Android Chrome:
- **Zero Mobile `backdrop-filter` Lag**: Expensive Gaussian `backdrop-filter` blurs are disabled below `768px` and replaced with rich opaque emerald gradients.
- **No Live CSS Image Filters**: Gallery photos render natively without real-time `filter: saturate/contrast` GPU shader overhead.
- **Layout Containment**: Off-screen sections use `content-visibility: auto` and `contain-intrinsic-size` to minimize initial paint and scroll work.
- **Lightweight Ambient Motion**: Falling rose petals (`src/components/RosePetalAtmosphere.jsx`) use pure 2D transforms (`translate3d` + `rotate`) and scale down to 6 petals on mobile; ambient ripples and opening particles are trimmed on small viewports.
- **Responsive Verification**: Tested across `360px`, `375px`, `390px`, `412px`, `430px`, and `1280px` viewports with zero horizontal overflow and zero console errors.

---

## Project Structure

```text
├── index.html                  # SEO, OpenGraph, Google Fonts & root mount
├── package.json                # Dependencies (React 18, Vite 6, Framer Motion, Lucide)
├── vercel.json                 # Vercel SPA routing configuration
├── public/
│   ├── audio/background.mp3    # Nikah Nasheed background audio
│   ├── images/                 # Ring exchange & gallery photography
│   ├── favicon.svg             # Gold MK/emerald icon
│   └── og-image.jpg            # Social share preview image
└── src/
    ├── App.jsx                 # Audio lifecycle, tab visibility, scroll progress & layout
    ├── main.jsx                # React entry point
    ├── animations/variants.js  # Shared Framer Motion variants & ROYAL_EASE
    ├── data/
    │   ├── invitation.js       # Titles, names, ceremony time, venue & dua copy
    │   └── photos.js           # Ring exchange & gallery photo manifest
    ├── components/             # Opening, Hero, Family, Gallery, Countdown, Venue, ClosingDua, MusicPlayer, Lightbox
    └── styles/
        ├── global.css          # Theme tokens, luxury surfaces & section styles
        ├── animations.css      # 2D rose petals, ripples, particles & reduced-motion rules
        └── responsive.css      # Mobile 60fps overrides & 360px–900px+ breakpoints
```

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

Deployed on **Vercel** from the `main` branch (`npm run build` → `dist/`).
