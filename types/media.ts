export type MediaProvider = "cloudinary" | "local";

export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  src: string;
  provider: MediaProvider;
  alt: string;
  order: number;
}

export type GalleryCategory = "Weddings" | "Portraits" | "Events" | "Birthdays";

export interface GalleryItem {
  id: string;
  src: string;
  provider: MediaProvider;
  alt: string;
  category: GalleryCategory | string;
  featuredOnHome: boolean;
  order: number;
  aspect?: "portrait" | "square" | "landscape";
}
