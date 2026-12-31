import tailwindcss from "@tailwindcss/vite";

const cloudName = process.env.NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const hasCloudinary =
  Boolean(cloudName) && cloudName !== "your_cloudinary_cloud_name";

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },
  modules: ["@nuxt/image", "notivue/nuxt", "@nuxtjs/sitemap"],
  sitemap: {
    siteUrl: "https://eazzygabby.vercel.app",
    trailingSlash: true,
  },
  ssr: true,
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap",
        },
      ],
    },
  },
  css: [
    "~/assets/main.css",
    "notivue/notification.css",
    "notivue/animations.css",
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    format: ["avif", "webp"],
    quality: 82,
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    },
    ...(hasCloudinary
      ? {
          cloudinary: {
            baseURL: `https://res.cloudinary.com/${cloudName}/image/upload/`,
          },
        }
      : {}),
  },
  routeRules: {
    "/api/slides": { swr: 300 },
    "/api/gallery": { swr: 300 },
  },
  notivue: {},
  runtimeConfig: {
    smtpHost: process.env.SMTP_HOST,
    smtpPort: 587,
    smtpPass: process.env.SMTP_PASS,
    smtpUser: process.env.SMTP_USER,
    clientEmail: process.env.CLIENT_EMAIL,
    sanityApiVersion: process.env.SANITY_API_VERSION || "2025-01-01",
    sanityApiToken: process.env.SANITY_API_TOKEN || "",
    public: {
      sanityProjectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || "",
      sanityDataset: process.env.NUXT_PUBLIC_SANITY_DATASET || "production",
      cloudinaryCloudName: cloudName || "",
    },
  },
});
