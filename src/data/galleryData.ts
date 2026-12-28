import type { GalleryCategory, GalleryItem } from '../types/salon';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Haircuts',
  'Beard',
  'Styling',
  'Salon Interior',
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Grooming Floor',
    category: 'Salon Interior',
    image: '/images/gallery/salon-interior-1.jpg',
    caption: 'Custom leather chairs, backlit mirrors, and calm ambient lighting.',
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Precision Low Skin Fade',
    category: 'Haircuts',
    image: '/images/haircuts/low-fade.jpg',
    caption: 'Seamless skin-to-crown blend with razor-detailed beard transition.',
    aspect: 'portrait',
  },
  {
    id: 'gal-3',
    title: 'Straight-Razor Beard Sculpt',
    category: 'Beard',
    image: '/images/gallery/beard-grooming-1.jpg',
    caption: 'Hot-towel prep followed by precision clipper shaping and razor line-up.',
    aspect: 'landscape',
  },
  {
    id: 'gal-4',
    title: 'French Textured Crop',
    category: 'Haircuts',
    image: '/images/haircuts/textured-crop.jpg',
    caption: 'Point-cut texture finished with zero-shine matte clay.',
    aspect: 'portrait',
  },
  {
    id: 'gal-5',
    title: 'Voluminous Pompadour Finish',
    category: 'Styling',
    image: '/images/haircuts/pompadour.jpg',
    caption: 'Blow-dried volume with natural hold and clean tapered sides.',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    title: 'Disconnected Slick Undercut',
    category: 'Styling',
    image: '/images/haircuts/undercut.jpg',
    caption: 'High-contrast profile sculpted with dry matte paste.',
    aspect: 'portrait',
  },
  {
    id: 'gal-7',
    title: 'Sharp High Drop Fade',
    category: 'Haircuts',
    image: '/images/haircuts/high-fade.jpg',
    caption: 'Clean temple geometry and defined perimeter.',
    aspect: 'portrait',
  },
  {
    id: 'gal-8',
    title: 'Precision Buzz & Beard Line',
    category: 'Beard',
    image: '/images/haircuts/buzz-cut.jpg',
    caption: 'Crisp cheek and neckline detailing paired with a uniform buzz cut.',
    aspect: 'portrait',
  },
];
