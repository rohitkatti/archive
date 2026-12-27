import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: "https://rohitkatti.github.io/archive/",
    integrations: [
        sitemap()
    ],
    output: "static"
});