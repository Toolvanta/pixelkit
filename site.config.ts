import type { SiteConfig } from "#shared/seo";

// Project #4 · Image · local: http://localhost:4200
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Image Tools",
  tagline: "Free Image Tools tools that run in your browser",
  description: "Image Tools for everyone who edits photos for forms and social media: Color palette from image, Favicon and PWA icon generator, Image to WebP/AVIF converter, Batch watermark tool, Simple collage maker, Print photo border maker, 4x6 passport photo sheet, Logo resizer for all platforms, Color name finder, Image to sketch converter, Resize image to exact KB, Signature resizer for forms, Image background color changer. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-pixelkit.netlify.app",
  theme: { accent: "#ca7bea" },
  tools: [
    { slug: "", name: "Color palette from image", description: "Color palette from image — Extract colors. Free, private and works in your browser; nothing is uploaded." },
    {
      slug: "favicon-and-pwa-icon-generator",
      name: "Favicon and PWA icon generator",
      h1: "Favicon & PWA Icon Generator with Web App Manifest",
      intro: "Generate favicon.ico, every PWA icon size, the manifest and head tags from one image, preview maskable masks, and validate an existing manifest for installability.",
      description: "Make favicon.ico and all PWA icon sizes from one image, with maskable icons, manifest.webmanifest and head tags in a ZIP. Runs in your browser.",
      keywords: ["favicon generator","pwa icon generator","maskable icon","web app manifest generator","manifest.webmanifest"],
      lastModified: "2026-12-09",
      ready: true,
    },
    { slug: "image-to-webp-avif-converter", name: "Image to WebP/AVIF converter", description: "Image to WebP/AVIF converter — Batch convert. Free, private and works in your browser; nothing is uploaded." },
    { slug: "batch-watermark-tool", name: "Batch watermark tool", description: "Batch watermark tool — Logos on photos. Free, private and works in your browser; nothing is uploaded." },
    { slug: "simple-collage-maker", name: "Simple collage maker", description: "Simple collage maker — Grid layouts. Free, private and works in your browser; nothing is uploaded." },
    { slug: "print-photo-border-maker", name: "Print photo border maker", description: "Print photo border maker — Frames for prints. Free, private and works in your browser; nothing is uploaded." },
    { slug: "4x6-passport-photo-sheet", name: "4x6 passport photo sheet", description: "4x6 passport photo sheet — Print many on one sheet. Free, private and works in your browser; nothing is uploaded." },
    { slug: "logo-resizer-for-all-platforms", name: "Logo resizer for all platforms", description: "Logo resizer for all platforms — Social and app sizes. Free, private and works in your browser; nothing is uploaded." },
    { slug: "color-name-finder", name: "Color name finder", description: "Color name finder — Name any hex. Free, private and works in your browser; nothing is uploaded." },
    { slug: "image-to-sketch-converter", name: "Image to sketch converter", description: "Image to sketch converter — Pencil effect. Free, private and works in your browser; nothing is uploaded." },
    { slug: "resize-image-to-exact-kb", name: "Resize image to exact KB", description: "Resize image to exact KB — 20KB, 50KB, 100KB for online forms. Free, private and works in your browser; nothing is uploaded." },
    { slug: "signature-resizer-for-forms", name: "Signature resizer for forms", description: "Signature resizer for forms — Exact size for portals. Free, private and works in your browser; nothing is uploaded." },
    { slug: "image-background-color-changer", name: "Image background color changer", description: "Image background color changer — Solid backgrounds. Free, private and works in your browser; nothing is uploaded." },
  ],
};
