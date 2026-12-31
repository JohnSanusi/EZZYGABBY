export interface CloudinaryAsset {
  public_id?: string;
  secure_url?: string;
  url?: string;
}

export function isSanityConfigured(): boolean {
  const config = useRuntimeConfig();
  const projectId = config.public.sanityProjectId;
  return Boolean(projectId) && projectId !== "your_sanity_project_id";
}

export function isCloudinaryConfigured(): boolean {
  const config = useRuntimeConfig();
  const cloudName = config.public.cloudinaryCloudName;
  return Boolean(cloudName) && cloudName !== "your_cloudinary_cloud_name";
}

/**
 * Resolves a Sanity Cloudinary asset into a `src` and `provider` for <NuxtImg>.
 * When Cloudinary cloud name is configured and `public_id` exists, uses the
 * `cloudinary` provider so @nuxt/image generates responsive f_auto/q_auto URLs.
 */
export function resolveMediaAsset(asset?: CloudinaryAsset | null): {
  src: string;
  provider: "cloudinary" | "local";
} | null {
  if (!asset) return null;

  if (isCloudinaryConfigured() && asset.public_id) {
    return { src: asset.public_id, provider: "cloudinary" };
  }

  if (asset.secure_url || asset.url) {
    return { src: (asset.secure_url || asset.url)!, provider: "local" };
  }

  return null;
}

export async function fetchSanityGroq<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured()) return null;

  const config = useRuntimeConfig();
  const projectId = config.public.sanityProjectId;
  const dataset = config.public.sanityDataset || "production";
  const version = config.sanityApiVersion || "2025-01-01";
  const token = config.sanityApiToken;

  const url = `https://${projectId}.apicdn.sanity.io/v${version}/data/query/${dataset}?query=${encodeURIComponent(query)}`;

  try {
    const headers: Record<string, string> = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await $fetch<{ result: T }>(url, { headers });
    return response?.result ?? null;
  } catch (err) {
    console.warn("[Sanity] Query failed, falling back to local media:", err);
    return null;
  }
}
