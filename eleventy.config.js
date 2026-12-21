import { load as loadYaml } from "js-yaml";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // Data files can be YAML (easier to edit than JSON)
  eleventyConfig.addDataExtension("yml,yaml", (contents) => loadYaml(contents));

  // Copied as-is. Originals stay available for the gallery's full-size view and social sharing.
  for (const dir of ["css", "js", "fonts", "images"]) {
    eleventyConfig.addPassthroughCopy(`src/${dir}`);
  }
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // Every <img> gets resized and converted to WebP automatically at build time.
  // Add eleventy:ignore to an <img> to skip this (the logo uses it to keep its transparency).
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 960, 1600],
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } },
  });

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("byCategory", (items = [], cat) => items.filter((i) => i.category === cat));
  eleventyConfig.addFilter("featured", (items = []) => items.filter((i) => i.featured));
  eleventyConfig.addFilter("head", (items = [], n) => items.slice(0, n));
  eleventyConfig.addFilter("exceptUrl", (items = [], url) => items.filter((i) => i.url !== url));
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
