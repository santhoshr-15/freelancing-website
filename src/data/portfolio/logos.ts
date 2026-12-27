/**
 * Reusable Logo Design portfolio data source.
 *
 * Leave empty until genuine, standalone logo design assets are placed in
 * `public/portfolio/logos/`. As soon as at least one item has
 * `published: true` and a valid `fullImage` / `thumbnail`, the Logo Design
 * tab automatically appears on both the homepage and `/work`.
 */

export interface LogoProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'logo';
  subcategory: string;
  fullImage: string;
  previewImage: string;
  thumbnail: string;
  width: number;
  height: number;
  alt: string;
  surface: 'light' | 'dark';
  featured: boolean;
  displayOrder: number;
  projectType: 'Logo Design';
  published: boolean;
  enquiryService: 'Logo Design';
}

export const logoProjects: LogoProjectItem[] = [];

export const getPublishedLogos = (): LogoProjectItem[] =>
  logoProjects
    .filter((item) => item.published && Boolean(item.fullImage))
    .sort((a, b) => a.displayOrder - b.displayOrder);

export const getFeaturedLogos = (limit = 3): LogoProjectItem[] => {
  const published = getPublishedLogos();
  const featured = published.filter((item) => item.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
};
