// Copy these schemas into your Sanity Studio project (sanity-plugin-cloudinary required)

export const heroSlideSchema = {
  name: "heroSlide",
  title: "Hero Slides",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Collection Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    },
    {
      name: "image",
      title: "Slide Image (Cloudinary)",
      type: "cloudinary.asset",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "alt",
      title: "Alt Text",
      type: "string",
    },
    {
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    },
    {
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    },
  ],
};

export const galleryImageSchema = {
  name: "galleryImage",
  title: "Gallery Images",
  type: "document",
  fields: [
    {
      name: "image",
      title: "Image (Cloudinary)",
      type: "cloudinary.asset",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Weddings", value: "Weddings" },
          { title: "Portraits", value: "Portraits" },
          { title: "Events", value: "Events" },
          { title: "Birthdays", value: "Birthdays" },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "alt",
      title: "Alt Text",
      type: "string",
    },
    {
      name: "aspect",
      title: "Grid Aspect Ratio",
      type: "string",
      options: {
        list: [
          { title: "Square (1:1)", value: "square" },
          { title: "Portrait (3:4)", value: "portrait" },
          { title: "Landscape (4:3)", value: "landscape" },
        ],
      },
      initialValue: "square",
    },
    {
      name: "featuredOnHome",
      title: "Feature on Homepage",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "order",
      title: "Sort Order",
      type: "number",
      initialValue: 100,
    },
  ],
};
