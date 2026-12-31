import type { GalleryCategory, GalleryItem } from "~/types/media";
import { fetchSanityGroq, resolveMediaAsset, type CloudinaryAsset } from "../utils/sanity";

const LOCAL_GALLERY_SOURCE: Array<{
  src: string;
  category: GalleryCategory;
  featuredOnHome?: boolean;
  aspect?: "portrait" | "square" | "landscape";
}> = [
  { src: "/img-77.jpg", category: "Weddings", featuredOnHome: true, aspect: "portrait" },
  { src: "/img-34.jpg", category: "Portraits", featuredOnHome: true, aspect: "square" },
  { src: "/img-120.jpg", category: "Weddings", featuredOnHome: true, aspect: "portrait" },
  { src: "/img-20.jpeg", category: "Portraits", featuredOnHome: true, aspect: "square" },
  { src: "/img-4.jpeg", category: "Events", featuredOnHome: true, aspect: "square" },
  { src: "/img-123.jpg", category: "Weddings", featuredOnHome: true, aspect: "portrait" },
  { src: "/img-36.jpg", category: "Portraits", featuredOnHome: true, aspect: "square" },
  { src: "/img-78.jpg", category: "Events", featuredOnHome: true, aspect: "square" },
  { src: "/img-125.jpg", category: "Weddings", featuredOnHome: true, aspect: "portrait" },
  { src: "/img-17.jpg", category: "Birthdays", featuredOnHome: true, aspect: "square" },
  { src: "/img-25.jpeg", category: "Portraits", featuredOnHome: true, aspect: "square" },
  { src: "/img-26.jpeg", category: "Events", featuredOnHome: true, aspect: "square" },
  { src: "/img-47.jpg", category: "Weddings", featuredOnHome: false, aspect: "portrait" },
  { src: "/img-127.jpg", category: "Weddings", featuredOnHome: false, aspect: "square" },
  { src: "/img-49.jpg", category: "Events", featuredOnHome: false, aspect: "square" },
  { src: "/img-50.jpg", category: "Birthdays", featuredOnHome: false, aspect: "square" },
  { src: "/img-39.jpg", category: "Portraits", aspect: "portrait" },
  { src: "/img-45.jpg", category: "Events", aspect: "square" },
  { src: "/img-71.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-121.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-124.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-126.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-128.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-72.jpg", category: "Events", aspect: "square" },
  { src: "/img-46.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-80.jpg", category: "Events", aspect: "square" },
  { src: "/img-81.jpg", category: "Events", aspect: "portrait" },
  { src: "/img-82.jpg", category: "Events", aspect: "square" },
  { src: "/img-83.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-84.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-85.jpg", category: "Birthdays", aspect: "portrait" },
  { src: "/img-86.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-87.jpg", category: "Events", aspect: "square" },
  { src: "/img-114.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-115.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-116.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-117.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-118.jpg", category: "Events", aspect: "square" },
  { src: "/img-119.jpg", category: "Events", aspect: "portrait" },
  { src: "/img-88.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-89.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-90.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-2.jpeg", category: "Portraits", aspect: "portrait" },
  { src: "/img-3.jpeg", category: "Portraits", aspect: "square" },
  { src: "/img-5.jpg", category: "Events", aspect: "square" },
  { src: "/img-65.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-66.jpg", category: "Birthdays", aspect: "portrait" },
  { src: "/img-67.jpg", category: "Events", aspect: "square" },
  { src: "/img-68.jpg", category: "Events", aspect: "square" },
  { src: "/img-69.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-70.jpg", category: "Portraits", aspect: "portrait" },
  { src: "/img-91.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-92.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-93.jpg", category: "Events", aspect: "square" },
  { src: "/img-94.jpg", category: "Events", aspect: "portrait" },
  { src: "/img-95.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-96.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-98.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-99.jpg", category: "Portraits", aspect: "portrait" },
  { src: "/img-100.jpg", category: "Events", aspect: "square" },
  { src: "/img-6.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-7.jpeg", category: "Portraits", aspect: "square" },
  { src: "/img-37.jpg", category: "Birthdays", aspect: "portrait" },
  { src: "/img-38.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-8.jpeg", category: "Events", aspect: "square" },
  { src: "/img-9.jpeg", category: "Events", aspect: "square" },
  { src: "/img-10.jpeg", category: "Portraits", aspect: "portrait" },
  { src: "/img-40.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-11.jpeg", category: "Birthdays", aspect: "square" },
  { src: "/img-12.jpeg", category: "Birthdays", aspect: "square" },
  { src: "/img-13.jpeg", category: "Events", aspect: "portrait" },
  { src: "/img-41.jpg", category: "Events", aspect: "square" },
  { src: "/img-14.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-28.jpeg", category: "Portraits", aspect: "square" },
  { src: "/img-42.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-61.jpg", category: "Events", aspect: "square" },
  { src: "/img-62.jpg", category: "Events", aspect: "square" },
  { src: "/img-101.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-102.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-103.jpg", category: "Events", aspect: "square" },
  { src: "/img-104.jpg", category: "Events", aspect: "square" },
  { src: "/img-105.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-106.jpg", category: "Birthdays", aspect: "portrait" },
  { src: "/img-107.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-108.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-109.jpg", category: "Weddings", aspect: "square" },
  { src: "/img-110.jpg", category: "Weddings", aspect: "portrait" },
  { src: "/img-111.jpg", category: "Events", aspect: "square" },
  { src: "/img-112.jpg", category: "Events", aspect: "square" },
  { src: "/img-113.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-63.jpg", category: "Portraits", aspect: "portrait" },
  { src: "/img-64.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-43.jpg", category: "Events", aspect: "square" },
  { src: "/img-18.jpeg", category: "Birthdays", aspect: "square" },
  { src: "/img-19.jpeg", category: "Birthdays", aspect: "portrait" },
  { src: "/img-44.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-27.jpeg", category: "Events", aspect: "square" },
  { src: "/img-24.jpeg", category: "Portraits", aspect: "square" },
  { src: "/img-51.jpg", category: "Events", aspect: "portrait" },
  { src: "/img-52.jpg", category: "Events", aspect: "square" },
  { src: "/img-53.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-54.jpg", category: "Birthdays", aspect: "square" },
  { src: "/img-55.jpg", category: "Portraits", aspect: "portrait" },
  { src: "/img-57.jpg", category: "Events", aspect: "square" },
  { src: "/img-58.jpg", category: "Events", aspect: "square" },
  { src: "/img-59.jpg", category: "Portraits", aspect: "square" },
  { src: "/img-60.jpg", category: "Portraits", aspect: "portrait" },
];

const FALLBACK_GALLERY: GalleryItem[] = LOCAL_GALLERY_SOURCE.map((item, idx) => ({
  id: `local-${idx + 1}`,
  src: item.src,
  provider: "local",
  alt: `${item.category} photography by EzzyGabby`,
  category: item.category,
  featuredOnHome: Boolean(item.featuredOnHome),
  order: idx + 1,
  aspect: item.aspect || "square",
}));

interface SanityGalleryDoc {
  _id: string;
  alt?: string;
  category?: string;
  featuredOnHome?: boolean;
  order?: number;
  aspect?: "portrait" | "square" | "landscape";
  image?: CloudinaryAsset;
}

export default defineCachedEventHandler(
  async () => {
    const query = `*[_type == "galleryImage"] | order(order asc) {
      _id,
      alt,
      category,
      featuredOnHome,
      order,
      aspect,
      image
    }`;

    const docs = await fetchSanityGroq<SanityGalleryDoc[]>(query);

    if (docs && docs.length > 0) {
      const images: GalleryItem[] = docs
        .map((doc, idx) => {
          const resolved = resolveMediaAsset(doc.image);
          if (!resolved) return null;
          return {
            id: doc._id,
            src: resolved.src,
            provider: resolved.provider,
            alt: doc.alt || `${doc.category || "Photography"} by EzzyGabby`,
            category: doc.category || "Portraits",
            featuredOnHome: Boolean(doc.featuredOnHome),
            order: doc.order ?? idx + 1,
            aspect: doc.aspect || "square",
          };
        })
        .filter((item): item is GalleryItem => item !== null);

      if (images.length > 0) {
        const categories = Array.from(new Set(images.map((i) => i.category)));
        return { images, categories, source: "sanity" as const };
      }
    }

    const categories = Array.from(new Set(FALLBACK_GALLERY.map((i) => i.category)));
    return { images: FALLBACK_GALLERY, categories, source: "fallback" as const };
  },
  {
    maxAge: 60 * 5,
    swr: true,
    name: "gallery-images",
  }
);
