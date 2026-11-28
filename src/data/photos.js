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
    alt: 'Sacred ring exchange — Khursheed Bee placing the gold ring on Shaik Mahaboob Basha’s finger',
    title: 'A Promise Sealed in Gold',
    subtitle: 'Ring Exchange · First Sacred Moment',
    orientation: 'portrait',
    objectPosition: '50% 45%',
  },
  {
    id: 'ring-2',
    src: '/images/ring-exchange-2.jpg',
    alt: 'Sacred ring exchange — Shaik Mahaboob Basha placing the gold ring on Khursheed Bee’s henna-adorned hand',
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
    alt: 'Shaik Mahaboob Basha and Khursheed Bee seated together beneath floral arches and their MK monogram',
    caption: 'Together Beneath the Floral Arch',
    orientation: 'landscape',
    objectPosition: '50% 25%',
    featuredInGrid: true,
  },
  {
    id: 'gallery-2',
    src: '/images/gallery/photo-01-bride-gaze.jpg',
    alt: 'Khursheed Bee looking warmly toward Shaik Mahaboob Basha in her gold-embroidered veil',
    caption: 'A Quiet Glance of Grace',
    orientation: 'portrait',
    objectPosition: '60% 24%',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery/photo-05-couple-garlands.jpg',
    alt: 'Shaik Mahaboob Basha and Khursheed Bee standing together adorned in rose garlands',
    caption: 'Adorned in Roses & Blessings',
    orientation: 'portrait',
    objectPosition: '50% 18%',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery/photo-02-bride-emerald.jpg',
    alt: 'Khursheed Bee in emerald green attire and golden embroidered dupatta',
    caption: 'Timeless Bridal Elegance',
    orientation: 'portrait',
    objectPosition: '50% 26%',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery/photo-08-groom-sherwani.jpg',
    alt: 'Shaik Mahaboob Basha in an ivory embroidered sherwani and traditional cap',
    caption: 'Dignity & Grace',
    orientation: 'portrait',
    objectPosition: '50% 18%',
  },
  {
    id: 'gallery-6',
    src: '/images/gallery/photo-06-couple-portrait.jpg',
    alt: 'Shaik Mahaboob Basha and Khursheed Bee standing side by side with garlands',
    caption: 'Written in Destiny',
    orientation: 'portrait',
    objectPosition: '50% 18%',
  },
  {
    id: 'gallery-7',
    src: '/images/gallery/photo-07-bride-blossom.jpg',
    alt: 'Khursheed Bee smiling softly beside sunlit foliage in a gold-embroidered veil',
    caption: 'Radiant Grace',
    orientation: 'portrait',
    objectPosition: '62% 28%',
  },
  {
    id: 'gallery-8',
    src: '/images/gallery/photo-09-groom-garden.jpg',
    alt: 'Shaik Mahaboob Basha outdoors in an embroidered ivory sherwani',
    caption: 'A Calm & Joyful Heart',
    orientation: 'portrait',
    objectPosition: '50% 20%',
  },
  {
    id: 'gallery-9',
    src: '/images/gallery/photo-03-bride-garden.jpg',
    alt: 'Khursheed Bee smiling softly beside red hibiscus blossoms',
    caption: 'Blossoming Joy',
    orientation: 'portrait',
    objectPosition: '65% 30%',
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
