/**
 * Photo configuration for Featured Ring-Exchange Memories and the Personal Photo Gallery.
 *
 * To add more gallery photos:
 * 1. Place the compressed image inside `public/images/gallery/`.
 * 2. Append a new entry to `GALLERY_PHOTOS` below with its path, orientation ('portrait' | 'landscape'),
 *    and `objectPosition` so faces/hands are never cropped.
 */

export const FEATURED_RING_MEMORIES = [
  {
    id: 'ring-1',
    src: '/images/ring-exchange-1.jpg',
    alt: 'Sacred ring exchange — Kursheed Bee placing the gold ring on Sheik Mahaboob Basha’s finger',
    title: 'A Promise Sealed in Gold',
    subtitle: 'Ring Exchange · First Sacred Moment',
    orientation: 'portrait',
    objectPosition: '50% 45%',
  },
  {
    id: 'ring-2',
    src: '/images/ring-exchange-2.jpg',
    alt: 'Sacred ring exchange — Sheik Mahaboob Basha placing the gold ring on Kursheed Bee’s henna-adorned hand',
    title: 'Two Hearts, One Blessed Covenant',
    subtitle: 'Ring Exchange · Second Sacred Moment',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'gallery-1',
    src: '/images/gallery/photo-04-couple-seated.jpg',
    alt: 'Sheik Mahaboob Basha and Kursheed Bee seated together beneath floral arches and their MK monogram',
    caption: 'Together Beneath the Floral Arch',
    orientation: 'landscape',
    objectPosition: '50% 28%',
    featuredInGrid: true,
  },
  {
    id: 'gallery-2',
    src: '/images/gallery/photo-01-bride-gaze.jpg',
    alt: 'Kursheed Bee looking warmly toward Sheik Mahaboob Basha in her gold-embroidered veil',
    caption: 'A Quiet Glance of Grace',
    orientation: 'portrait',
    objectPosition: '60% 24%',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery/photo-05-couple-garlands.jpg',
    alt: 'Sheik Mahaboob Basha and Kursheed Bee standing together adorned in rose garlands',
    caption: 'Adorned in Roses & Blessings',
    orientation: 'portrait',
    objectPosition: '50% 20%',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery/photo-02-bride-emerald.jpg',
    alt: 'Kursheed Bee in emerald green attire and golden embroidered dupatta',
    caption: 'Timeless Bridal Elegance',
    orientation: 'portrait',
    objectPosition: '50% 26%',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery/photo-08-groom-sherwani.jpg',
    alt: 'Sheik Mahaboob Basha in an ivory embroidered sherwani and traditional cap',
    caption: 'Dignity & Grace',
    orientation: 'portrait',
    objectPosition: '50% 18%',
  },
  {
    id: 'gallery-6',
    src: '/images/gallery/photo-06-couple-portrait.jpg',
    alt: 'Sheik Mahaboob Basha and Kursheed Bee standing side by side with garlands',
    caption: 'Written in Destiny',
    orientation: 'portrait',
    objectPosition: '50% 20%',
  },
  {
    id: 'gallery-7',
    src: '/images/gallery/photo-03-bride-garden.jpg',
    alt: 'Kursheed Bee smiling softly beside red hibiscus blossoms',
    caption: 'Radiant Joy',
    orientation: 'portrait',
    objectPosition: '65% 30%',
  },
  {
    id: 'gallery-8',
    src: '/images/gallery/photo-09-groom-garden.jpg',
    alt: 'Sheik Mahaboob Basha outdoors in an embroidered ivory sherwani',
    caption: 'A Calm & Joyful Heart',
    orientation: 'portrait',
    objectPosition: '55% 24%',
  },
  {
    id: 'gallery-9',
    src: '/images/gallery/photo-07-couple-together.jpg',
    alt: 'Sheik Mahaboob Basha and Kursheed Bee sharing a cherished moment together',
    caption: 'Hand in Hand Forever',
    orientation: 'portrait',
    objectPosition: '50% 22%',
    featuredInGrid: true,
  },
];

export const ALL_GALLERY_ITEMS = [
  ...FEATURED_RING_MEMORIES.map((item) => ({
    ...item,
    caption: item.title,
  })),
  ...GALLERY_PHOTOS,
];
