// Business details used across the site (header, footer, contact page, search engine data).
export default {
  name: "Tanya's Patisserie",
  url: "https://www.tanyaspatisserie.co.uk",
  email: "tanyaspatisserie@outlook.com",
  instagram: "https://www.instagram.com/tanyaspatisserie/",
  facebook: "https://www.facebook.com/tanyaspatisserie",
  handle: "@tanyaspatisserie",
  town: "Blandford",
  county: "Dorset",
  areas: ["Dorset", "Hampshire", "Wiltshire", "Somerset"],
  areasText: "Dorset, Hampshire and parts of Wiltshire and Somerset",
  nav: [
    { text: "Home", url: "/" },
    { text: "About", url: "/about/" },
    { text: "My Bakes", url: "/my-bakes/" },
    { text: "Inspiration", url: "/inspiration/" },
    { text: "Reviews", url: "/reviews/" },
    { text: "FAQs", url: "/faqs/" },
  ],
  // Small "Placeholder" tags on lorem ipsum copy and sample reviews. Set to false only once all are replaced.
  showPlaceholderTags: true,
  // Keeps the whole site out of Google while it's a sample. Set to false at launch.
  // Adds a noindex meta tag to every page and an X-Robots-Tag header to every file (see src/_headers.njk).
  noindex: true,
};
