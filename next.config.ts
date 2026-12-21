import type { NextConfig } from "next";
import { defaultLanguage } from "./src/i18n/languages";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Temporary, so browsers do not remember it if the default language changes.
    return [{ source: "/", destination: `/${defaultLanguage}`, permanent: false }];
  },
};

export default nextConfig;
