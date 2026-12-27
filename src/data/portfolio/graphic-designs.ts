/**
 * Single source of truth for all MITHOS poster & banner portfolio designs.
 *
 * Original source artwork is preserved outside the repo and optimized into
 * WebP derivatives using:
 *   node scripts/optimize-graphic-designs.mjs --source "<path-to-folder>"
 *
 * Generated folders:
 *   public/portfolio/posters/
 *   public/portfolio/banners/
 *   public/portfolio/previews/
 *   public/portfolio/thumbnails/
 */

export type GraphicDesignCategory = 'poster' | 'banner';
export type GraphicDesignOrientation = 'portrait' | 'landscape' | 'square';

export interface GraphicDesignItem {
  id: string;
  slug: string;
  title: string;
  category: GraphicDesignCategory;
  subcategory: string;
  orientation: GraphicDesignOrientation;
  fullImage: string;
  previewImage: string;
  thumb480: string;
  thumb800: string;
  width: number;
  height: number;
  alt: string;
  featured: boolean;
  displayOrder: number;
  projectType: 'Poster Design' | 'Banner Design';
  published: boolean;
  enquiryService: 'Banner Design';
}

export const graphicDesigns: GraphicDesignItem[] = [
  // Featured #1 — Luminous landscape product banner (electronics)
  {
    id: 'auralux-x9-headphones-banner',
    slug: 'auralux-x9-headphones-banner',
    title: 'Auralux X9 — Product Launch Banner',
    category: 'banner',
    subcategory: 'Product Advertisement',
    orientation: 'landscape',
    fullImage: '/portfolio/banners/auralux-x9-headphones-banner.webp',
    previewImage: '/portfolio/previews/auralux-x9-headphones-banner.webp',
    thumb480: '/portfolio/thumbnails/auralux-x9-headphones-banner-480.webp',
    thumb800: '/portfolio/thumbnails/auralux-x9-headphones-banner-800.webp',
    width: 1536,
    height: 1024,
    alt: 'Auralux X9 wireless headphones product launch landscape banner displaying five pastel and metallic colorways on illuminated pedestals',
    featured: true,
    displayOrder: 1,
    projectType: 'Banner Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  // Featured #2 — Editorial navy/gold portrait fashion showcase
  {
    id: 'brand-threads-editorial-showcase',
    slug: 'brand-threads-editorial-showcase',
    title: 'The Brand Threads — Editorial Showcase',
    category: 'poster',
    subcategory: 'Brand Showcase',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-editorial-showcase.webp',
    previewImage: '/portfolio/previews/brand-threads-editorial-showcase.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-editorial-showcase-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-editorial-showcase-800.webp',
    width: 1086,
    height: 1448,
    alt: 'The Brand Threads editorial fashion brand showcase poster with a navy and gold arch portrait and clothing category cutouts',
    featured: true,
    displayOrder: 2,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  // Featured #3 — High-contrast black/red bold promotional poster
  {
    id: 'brand-thread-black-friday-sale',
    slug: 'brand-thread-black-friday-sale',
    title: 'Black Friday Special Offer Poster',
    category: 'poster',
    subcategory: 'Promotional Offer',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-thread-black-friday-sale.webp',
    previewImage: '/portfolio/previews/brand-thread-black-friday-sale.webp',
    thumb480: '/portfolio/thumbnails/brand-thread-black-friday-sale-480.webp',
    thumb800: '/portfolio/thumbnails/brand-thread-black-friday-sale-800.webp',
    width: 1122,
    height: 1402,
    alt: 'Bold black and red Black Friday promotional sale poster featuring brush typography and up to 40 percent discount offer',
    featured: true,
    displayOrder: 3,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-diwali-perfume-gold',
    slug: 'brand-threads-diwali-perfume-gold',
    title: 'Bella Vitaa — Diwali Gold Edition',
    category: 'poster',
    subcategory: 'Product Advertisement',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-diwali-perfume-gold.webp',
    previewImage: '/portfolio/previews/brand-threads-diwali-perfume-gold.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-diwali-perfume-gold-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-diwali-perfume-gold-800.webp',
    width: 1024,
    height: 1536,
    alt: 'Diwali special offer poster displaying five Bella Vitaa perfume bottles on stone podiums against a dark gold festive background',
    featured: false,
    displayOrder: 4,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-diwali-tshirts',
    slug: 'brand-threads-diwali-tshirts',
    title: 'Medicine — Diwali T-Shirt Collection',
    category: 'poster',
    subcategory: 'Product Campaign',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-diwali-tshirts.webp',
    previewImage: '/portfolio/previews/brand-threads-diwali-tshirts.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-diwali-tshirts-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-diwali-tshirts-800.webp',
    width: 1024,
    height: 1536,
    alt: 'Diwali graphic T-shirt collection promotional poster showcasing hanging and folded shirts with bundle pricing',
    featured: false,
    displayOrder: 5,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-diwali-shirts',
    slug: 'brand-threads-diwali-shirts',
    title: 'Half Sleeve Shirts — Diwali Offer',
    category: 'poster',
    subcategory: 'Product Campaign',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-diwali-shirts.webp',
    previewImage: '/portfolio/previews/brand-threads-diwali-shirts.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-diwali-shirts-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-diwali-shirts-800.webp',
    width: 1055,
    height: 1491,
    alt: 'Vibrant blue and amber Diwali offer poster presenting five patterned half sleeve shirts with tiered pricing badges',
    featured: false,
    displayOrder: 6,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-diwali-perfume-purple',
    slug: 'brand-threads-diwali-perfume-purple',
    title: 'Bella Vita — Diwali Purple Edition',
    category: 'poster',
    subcategory: 'Product Advertisement',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-diwali-perfume-purple.webp',
    previewImage: '/portfolio/previews/brand-threads-diwali-perfume-purple.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-diwali-perfume-purple-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-diwali-perfume-purple-800.webp',
    width: 1054,
    height: 1492,
    alt: 'Purple and gold Diwali special offer poster showcasing five Bella Vita perfumes with bundle pricing callouts',
    featured: false,
    displayOrder: 7,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-christmas-offer',
    slug: 'brand-threads-christmas-offer',
    title: 'Christmas Special Offer Poster',
    category: 'poster',
    subcategory: 'Festive Campaign',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-christmas-offer.webp',
    previewImage: '/portfolio/previews/brand-threads-christmas-offer.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-christmas-offer-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-christmas-offer-800.webp',
    width: 1137,
    height: 1383,
    alt: 'Festive Christmas special offer poster featuring Buy 3 Get 1 Free promotion on apparel and accessories',
    featured: false,
    displayOrder: 8,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
  {
    id: 'brand-threads-diwali-dhamaka',
    slug: 'brand-threads-diwali-dhamaka',
    title: 'Diwali Dhamaka Multi-Tier Campaign',
    category: 'poster',
    subcategory: 'Festive Campaign',
    orientation: 'portrait',
    fullImage: '/portfolio/posters/brand-threads-diwali-dhamaka.webp',
    previewImage: '/portfolio/previews/brand-threads-diwali-dhamaka.webp',
    thumb480: '/portfolio/thumbnails/brand-threads-diwali-dhamaka-480.webp',
    thumb800: '/portfolio/thumbnails/brand-threads-diwali-dhamaka-800.webp',
    width: 1055,
    height: 1491,
    alt: 'Illustrated Diwali Dhamaka shopping campaign poster highlighting Smart Save, Super Save and Max Save bundle offers',
    featured: false,
    displayOrder: 9,
    projectType: 'Poster Design',
    published: true,
    enquiryService: 'Banner Design',
  },
];

export const getPublishedGraphicDesigns = (): GraphicDesignItem[] =>
  graphicDesigns
    .filter((item) => item.published && Boolean(item.fullImage))
    .sort((a, b) => a.displayOrder - b.displayOrder);

export const getFeaturedGraphicDesigns = (limit = 3): GraphicDesignItem[] => {
  const published = getPublishedGraphicDesigns();
  const featured = published.filter((item) => item.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
};
