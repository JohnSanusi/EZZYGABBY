import type { GalleryItem, HeroSlide, MediaProvider } from "~/types/media";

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

export function getMediaSrc(
  src: string,
  provider: MediaProvider,
  width = 900
): string {
  if (provider !== "cloudinary") return src;
  const config = useRuntimeConfig();
  const cloudName = config.public.cloudinaryCloudName || "qg0bcvwp";
  const cleanSrc = src.replace(/^\/+/, "");
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_${width},c_limit/${cleanSrc}`;
}

export function getMediaBlurSrc(
  src: string,
  provider: MediaProvider
): string | undefined {
  if (provider !== "cloudinary") return undefined;
  const config = useRuntimeConfig();
  const cloudName = config.public.cloudinaryCloudName || "qg0bcvwp";
  const cleanSrc = src.replace(/^\/+/, "");
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_10,w_32,e_blur:600/${cleanSrc}`;
}

export function getMediaSrcSet(
  src: string,
  provider: MediaProvider
): string | undefined {
  if (provider !== "cloudinary") return undefined;
  return [480, 800, 1280]
    .map((w) => `${getMediaSrc(src, provider, w)} ${w}w`)
    .join(", ");
}
