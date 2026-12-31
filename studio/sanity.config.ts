import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { cloudinarySchemaPlugin } from "sanity-plugin-cloudinary";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "EzzyGabby Studio",
  projectId: "ucmvsbgn",
  dataset: "production",
  plugins: [structureTool(), cloudinarySchemaPlugin()],
  schema: {
    types: schemaTypes,
  },
});
