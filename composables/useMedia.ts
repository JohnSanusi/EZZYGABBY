import type { GalleryItem, HeroSlide } from "~/types/media";

export function useHeroSlides() {
  return useFetch<{ slides: HeroSlide[]; source: "sanity" | "fallback" }>(
    "/api/slides",
    {
      key: "hero-slides",
      default: () => ({ slides: [], source: "fallback" }),
    }
  );
}

export function useGalleryImages() {
  return useFetch<{
    images: GalleryItem[];
    categories: string[];
    source: "sanity" | "fallback";
  }>("/api/gallery", {
    key: "gallery-images",
    default: () => ({ images: [], categories: [], source: "fallback" }),
  });
}
