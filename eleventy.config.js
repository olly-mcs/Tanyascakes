import { load as loadYaml } from "js-yaml";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import markdownIt from "markdown-it";

const md = markdownIt({ html: true, breaks: false, linkify: false, typographer: false });

export default function (eleventyConfig) {
  // Data files can be YAML (easier to edit than JSON)
  eleventyConfig.addDataExtension("yml,yaml", (contents) => loadYaml(contents));

  // Copied as-is. Originals stay available for the gallery's full-size view and social sharing.
  for (const dir of ["css", "js", "fonts", "images"]) {
    eleventyConfig.addPassthroughCopy(`src/${dir}`);
  }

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
  // Text edited in Pages CMS. "md" renders paragraphs, lists and links; "inline" renders one line
  // (headings), where *word* becomes the italic accent used in titles.
  eleventyConfig.addFilter("md", (text = "") => md.render(String(text || "")));
  // A line break in a title is kept as a line break.
  eleventyConfig.addFilter("inline", (text = "") =>
    String(text || "").trim().split("\n").map((line) => md.renderInline(line)).join("<br>")
  );
  // Shared town page copy: {town} becomes the town's name.
  eleventyConfig.addFilter("town", (text = "", name = "") => String(text || "").replaceAll("{town}", name));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
