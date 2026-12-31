import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function loadEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnv();

const CLOUD_NAME = process.env.NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;
const SANITY_PROJECT_ID = process.env.NUXT_PUBLIC_SANITY_PROJECT_ID;
const SANITY_DATASET = process.env.NUXT_PUBLIC_SANITY_DATASET || "production";
const SANITY_API_VERSION = process.env.SANITY_API_VERSION || "2025-01-01";
const SANITY_WRITE_TOKEN = process.env.SANITY_WRITE_TOKEN;

function assertEnv() {
  const missing = [];
  if (!CLOUD_NAME || CLOUD_NAME === "your_cloudinary_cloud_name") {
    missing.push("NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME");
  }
  if (!CLOUDINARY_API_KEY) missing.push("CLOUDINARY_API_KEY");
  if (!CLOUDINARY_API_SECRET) missing.push("CLOUDINARY_API_SECRET");
  if (!SANITY_PROJECT_ID || SANITY_PROJECT_ID === "your_sanity_project_id") {
    missing.push("NUXT_PUBLIC_SANITY_PROJECT_ID");
  }
  if (!SANITY_WRITE_TOKEN) missing.push("SANITY_WRITE_TOKEN");

  if (missing.length > 0) {
    console.error("Missing required environment variables in .env:");
    for (const key of missing) console.error(`  - ${key}`);
    process.exit(1);
  }
}

function parseSlides() {
  const content = fs.readFileSync(
    path.join(ROOT, "server/api/slides.get.ts"),
    "utf8"
  );
  const blockMatch = content.match(
    /const FALLBACK_SLIDES:\s*HeroSlide\[\]\s*=\s*\[([\s\S]*?)\];/
  );
  if (!blockMatch) return [];

  const items = [];
  const objRegex = /\{([\s\S]*?)\}/g;
  let match;
  while ((match = objRegex.exec(blockMatch[1])) !== null) {
    const body = match[1];
    const id = body.match(/id:\s*"([^"]+)"/)?.[1];
    const title = body.match(/title:\s*"([^"]+)"/)?.[1];
    const subtitle = body.match(/subtitle:\s*"([^"]+)"/)?.[1];
    const src = body.match(/src:\s*"([^"]+)"/)?.[1];
    const alt = body.match(/alt:\s*"([^"]+)"/)?.[1];
    const order = Number(body.match(/order:\s*(\d+)/)?.[1] ?? items.length + 1);
    if (id && src) {
      items.push({ id, title, subtitle, src, alt, order });
    }
  }
  return items;
}

function parseGallery() {
  const content = fs.readFileSync(
    path.join(ROOT, "server/api/gallery.get.ts"),
    "utf8"
  );
  const blockMatch = content.match(
    /const LOCAL_GALLERY_SOURCE:[\s\S]*?=\s*\[([\s\S]*?)\];/
  );
  if (!blockMatch) return [];

  const items = [];
  const objRegex = /\{([\s\S]*?)\}/g;
  let match;
  while ((match = objRegex.exec(blockMatch[1])) !== null) {
    const body = match[1];
    const src = body.match(/src:\s*"([^"]+)"/)?.[1];
    const category = body.match(/category:\s*"([^"]+)"/)?.[1] || "Portraits";
    const featuredOnHome = /featuredOnHome:\s*true/.test(body);
    const aspect = body.match(/aspect:\s*"([^"]+)"/)?.[1] || "square";
    if (src) {
      items.push({
        id: `local-${items.length + 1}`,
        src,
        category,
        featuredOnHome,
        aspect,
        order: items.length + 1,
      });
    }
  }
  return items;
}

async function uploadToCloudinary(localSrc, folder, publicId) {
  const filePath = path.join(ROOT, "public", localSrc.replace(/^\/+/, ""));
  if (!fs.existsSync(filePath)) {
    throw new Error(`Local file not found: ${filePath}`);
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&overwrite=true&public_id=${publicId}&timestamp=${timestamp}${CLOUDINARY_API_SECRET}`;
  const signature = crypto
    .createHash("sha1")
    .update(paramsToSign)
    .digest("hex");

  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: mime }), path.basename(filePath));
  form.append("api_key", CLOUDINARY_API_KEY);
  form.append("timestamp", String(timestamp));
  form.append("folder", folder);
  form.append("public_id", publicId);
  form.append("overwrite", "true");
  form.append("signature", signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: form }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Cloudinary upload failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  return {
    _type: "cloudinary.asset",
    public_id: data.public_id,
    resource_type: data.resource_type || "image",
    type: data.type || "upload",
    format: data.format,
    version: data.version,
    url: data.url,
    secure_url: data.secure_url,
    width: data.width,
    height: data.height,
    bytes: data.bytes,
  };
}

async function commitSanityMutations(mutations) {
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/mutate/${SANITY_DATASET}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SANITY_WRITE_TOKEN}`,
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Sanity mutation failed (${res.status}): ${text}`);
  }

  return res.json();
}

async function main() {
  assertEnv();

  const slides = parseSlides();
  const gallery = parseGallery();
  console.log(
    `Found ${slides.length} hero slides and ${gallery.length} gallery images to migrate.`
  );

  const uploadedCache = new Map();
  const mutations = [];

  for (const slide of slides) {
    const baseName = path.basename(slide.src, path.extname(slide.src));
    const publicId = `slide-${baseName}`;
    console.log(`[Slide] Uploading ${slide.src} -> ezzygabby/slides/${publicId}`);
    const asset = await uploadToCloudinary(slide.src, "ezzygabby/slides", publicId);
    uploadedCache.set(slide.src, asset);

    mutations.push({
      createOrReplace: {
        _id: `heroSlide-${slide.id}`,
        _type: "heroSlide",
        title: slide.title,
        subtitle: slide.subtitle,
        alt: slide.alt,
        order: slide.order,
        active: true,
        image: asset,
      },
    });
  }

  for (const item of gallery) {
    const baseName = path.basename(item.src, path.extname(item.src));
    const publicId = baseName;
    let asset = uploadedCache.get(item.src);
    if (!asset) {
      console.log(
        `[Gallery ${item.order}/${gallery.length}] Uploading ${item.src} -> ezzygabby/gallery/${publicId}`
      );
      asset = await uploadToCloudinary(item.src, "ezzygabby/gallery", publicId);
      uploadedCache.set(item.src, asset);
    } else {
      console.log(
        `[Gallery ${item.order}/${gallery.length}] Reusing uploaded ${item.src}`
      );
    }

    mutations.push({
      createOrReplace: {
        _id: `galleryImage-${item.id}`,
        _type: "galleryImage",
        category: item.category,
        alt: `${item.category} photography by EzzyGabby`,
        aspect: item.aspect,
        featuredOnHome: item.featuredOnHome,
        order: item.order,
        image: asset,
      },
    });
  }

  console.log(`Committing ${mutations.length} documents to Sanity (${SANITY_PROJECT_ID}/${SANITY_DATASET})...`);
  const BATCH_SIZE = 25;
  for (let i = 0; i < mutations.length; i += BATCH_SIZE) {
    const batch = mutations.slice(i, i + BATCH_SIZE);
    await commitSanityMutations(batch);
    console.log(`  Committed ${Math.min(i + BATCH_SIZE, mutations.length)} / ${mutations.length}`);
  }

  console.log("Migration complete! You can now verify the documents in Sanity Studio.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
