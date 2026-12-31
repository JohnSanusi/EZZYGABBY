import type { HeroSlide } from "~/types/media";
import { fetchSanityGroq, resolveMediaAsset, type CloudinaryAsset } from "../utils/sanity";

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Wedding Collection",
    subtitle: "Timeless vows & candid elegance",
    src: "/img-120.jpg",
    provider: "local",
    alt: "Wedding photography by EzzyGabby",
    order: 1,
  },
  {
    id: "slide-2",
    title: "Editorial Portraits",
    subtitle: "Natural light, honest emotion",
    src: "/img-2.jpeg",
    provider: "local",
    alt: "Editorial portrait photography",
    order: 2,
  },
  {
    id: "slide-3",
    title: "Live Celebrations",
    subtitle: "Energy, atmosphere & story",
    src: "/img-30.jpg",
    provider: "local",
    alt: "Event celebration photography",
    order: 3,
  },
  {
    id: "slide-4",
    title: "Studio Sessions",
    subtitle: "Crafted frames with depth",
    src: "/img-3.jpeg",
    provider: "local",
    alt: "Studio portrait session",
    order: 4,
  },
  {
    id: "slide-5",
    title: "Signature Moments",
    subtitle: "Memories preserved forever",
    src: "/img-124.jpg",
    provider: "local",
    alt: "Signature photography moment",
    order: 5,
  },
];

interface SanitySlideDoc {
  _id: string;
  title?: string;
  subtitle?: string;
  alt?: string;
  order?: number;
  image?: CloudinaryAsset;
}

export default defineCachedEventHandler(
  async () => {
    const query = `*[_type == "heroSlide" && active == true] | order(order asc) {
      _id,
      title,
      subtitle,
      alt,
      order,
      image
    }`;

    const docs = await fetchSanityGroq<SanitySlideDoc[]>(query);

    if (docs && docs.length > 0) {
      const slides: HeroSlide[] = docs
        .map((doc, idx) => {
          const resolved = resolveMediaAsset(doc.image);
          if (!resolved) return null;
          return {
            id: doc._id,
            title: doc.title || "Featured Work",
            subtitle: doc.subtitle,
            src: resolved.src,
            provider: resolved.provider,
            alt: doc.alt || doc.title || "EzzyGabby Photography",
            order: doc.order ?? idx + 1,
          };
        })
        .filter((item): item is HeroSlide => item !== null);

      if (slides.length > 0) {
        return { slides, source: "sanity" as const };
      }
    }

    return { slides: FALLBACK_SLIDES, source: "fallback" as const };
  },
  {
    maxAge: 60 * 5,
    swr: true,
    name: "hero-slides",
  }
);
