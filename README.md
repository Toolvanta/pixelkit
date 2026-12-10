# Image Tools (toolvanta-pixelkit.netlify.app)

Image Tools is a browser-only kit for the small, exact image jobs that sit between design and paperwork: pulling a colour palette out of a photo, naming a hex code, building a favicon set, resizing a logo for every platform, and hitting a KB limit or a print size without guessing. It is for web makers, small brands and people filling in forms who want numbers they can trust and files that never leave their device. This README is the build prompt: an agent given only this file should be able to finish the project to a high standard.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-pixelkit.netlify.app |
| Category | A. Image |
| Sister projects | Image Studio (imgshrink.netlify.app), Photo Magic (picfixer.netlify.app), Collage, GIF & Mockup Desk (gifdesk.netlify.app) |
| Local dev port | 4200 (`npm run dev`, http://localhost:4200) |
| Tools ready | 1 of 13 (Favicon and PWA icon generator) |
| Audience 1: web makers | Freelance developers and students shipping a site or PWA who need favicon.ico, maskable icons, a valid manifest and WebP or AVIF images in one sitting |
| Audience 2: small brands and shop owners | A bakery in Lahore or an online clothing seller with one logo file who needs it at the right size for a WhatsApp Business profile, a Facebook page and a Daraz or Shopify store, plus the exact brand colours as hex codes for the printer |
| Audience 3: form fillers | Students and job seekers uploading a photo or signature to a portal with a strict KB and pixel rule, and families printing passport photos on a 4x6 sheet at a photo shop |
| Audience 4: designers and hobbyists | People who want a palette from a holiday photo, a name for a colour they saw, or a pencil sketch for a card |
| One-line promise | Exact image numbers, measured and shown before you download, with nothing uploaded |

Current state, checked against the code:

- `site.config.ts` lists 13 tools. Only `favicon-and-pwa-icon-generator` has `ready: true`; the other 12 pages render a "Coming soon" stub through `ToolPage`.
- `site.theme.accent` is still `#ca7bea` (the catalog value). It must become `#14B8A6` to match the registry and `--tk-brand`.
- The site description and tool descriptions in `site.config.ts` contain em dashes and a doubled word ("Image Tools tools"). Rewrite them.
- `lib/metadesk/` holds `manifest.ts` (used, with `manifest.test.ts`) plus `schema.ts`, `serp.ts`, `share.ts`, `limits.ts` and `util.ts`, brought in from an SEO tags tool. Keep what the favicon tool imports; remove the rest or move it to the project that owns it (seokit), so there is no dead code.
- The finished tool saves to `seo-tags:manifest` and `seo-tags:manifest-paste`. Rename them to `pixelkit:manifest` and `pixelkit:manifest-paste`, with a one-time read of the old keys.

## 2. Prompt for the AI agent

You are building Image Tools at toolvanta-pixelkit.netlify.app, a set of 13 free image tools that run entirely in the browser. The goal is a site that people bookmark because it gives exact, checkable numbers: the hex codes in a photo, the real KB of the output, the pixel size at 300 DPI, the list of icon files a PWA needs. Every result is shown as a small dashboard first (summary tiles, one chart, then a detailed table) and only then offered for download.

Your users are web makers finishing a site, small business owners with one logo and many platforms, people pushing a photo or signature through a government or university portal, and hobbyists playing with colour. They want to get one job done in under a minute, on a phone or a laptop, without an account and without uploading anything.

The standard to beat is the typical ad-heavy online converter and favicon generator: they upload your file to a server, hide the output size until after download, cover the page in ads and offer one fixed setting. Beat them on privacy (no upload, said clearly), on transparency (every number visible before download), on defaults (one click gives a good result) and on depth (advanced options are there when needed).

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no API routes or server actions. Heavy work runs in a Web Worker that loads only when the user starts the tool.
- Next.js App Router with `output: "export"` and `trailingSlash: true`, deployed to Netlify. Page files stay server components; the tool is a client island.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id` and `zh`, as set out in section 6.
- The visual identity in section 5: Space Grotesk and Inter Tight only, `--tk-brand` `#14B8A6` used as a fill with dark ink, the `dashboard` layout, and the 3x3 pixel progress badge.
- Technical SEO from section 7 and on-page SEO from section 8, including noindex for unfinished tools.
- The quality bar in section 9: no em or en dashes, no stock phrases, no invented numbers, typed code, pure functions in `lib/` with tests.
- No new npm dependency without the owner's approval. Prefer Canvas, OffscreenCanvas, `CompressionStream` and the in-house ZIP and ICO code.

Order of work:

1. Fix the config problems listed in section 1 and apply the identity tokens.
2. Bring the finished favicon tool up to the dashboard anatomy and add its upgrades.
3. Build the coming-soon tools in the build order at the end of section 3, one at a time, each to the definition of done.
4. Add the shared pages, blog posts and the English SEO.
5. Add locales in the rollout order from section 6, publishing each only when it is fully translated.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Color palette from image | `/` | Coming soon | P1 (home tool) |
| Favicon and PWA icon generator | `/favicon-and-pwa-icon-generator/` | Finished | P1 (upgrade) |
| Image to WebP/AVIF converter | `/image-to-webp-avif-converter/` | Coming soon | P1 |
| Batch watermark tool | `/batch-watermark-tool/` | Coming soon | P3 |
| Simple collage maker | `/simple-collage-maker/` | Coming soon | P3 |
| Print photo border maker | `/print-photo-border-maker/` | Coming soon | P3 |
| 4x6 passport photo sheet | `/4x6-passport-photo-sheet/` | Coming soon | P2 |
| Logo resizer for all platforms | `/logo-resizer-for-all-platforms/` | Coming soon | P1 |
| Color name finder | `/color-name-finder/` | Coming soon | P2 |
| Image to sketch converter | `/image-to-sketch-converter/` | Coming soon | P3 |
| Resize image to exact KB | `/resize-image-to-exact-kb/` | Coming soon | P1 |
| Signature resizer for forms | `/signature-resizer-for-forms/` | Coming soon | P2 |
| Image background color changer | `/image-background-color-changer/` | Coming soon | P2 |

**Overlap with Image Studio.** Image Studio (imgshrink) already has finished tools for target KB (`/compress-to-target-size/`, `/photo-kb-size-for-forms/`), signatures (`/signature-resizer/`), passport sheets (`/passport-and-id-photo-maker/`, `/photo-print-layout/`), watermarks (`/watermark-studio/`), PNG backgrounds (`/add-background-to-png/`) and AVIF and WebP conversion. Photo Magic (picfixer) has `/photo-to-sketch-cartoon/` and Collage, GIF & Mockup Desk (gifdesk) owns collage-style layouts. Image Tools must not be a copy. Each overlapping page here takes the "measure and explain" angle: it shows the numbers behind the result (a quality-to-size curve, a pixel and DPI table, a per-file report) and targets a different phrasing of the search. Cross-link to the sister tool in the related list where the sister does the job better, and never copy text between the sites.

### Color palette from image (`/`)

The home tool. Status: Coming soon.

- **Default flow**: an example photo (a market scene with spice colours, shipped in `public/examples/`) is loaded on first visit. The user drops their own image and gets 6 colours at once, sorted by how much of the image each covers, with hex codes and a "Copy all" button.
- **Inputs and controls**:
  - Image: JPG, PNG, WebP, GIF (first frame), AVIF where the browser decodes it, SVG rasterised at 1024 px. Max 25 MB; images are downsampled to at most 400 px on the long side for analysis.
  - Colour count: 3 to 12, default 6.
  - Method: "Dominant" (k-means in OKLab, default) or "Vibrant" (weights saturated colours higher).
  - Ignore near-white and near-black: toggle, default off, with a threshold of OKLab L above 0.96 or below 0.08.
  - Ignore transparent pixels: always on for alpha below 128.
  - Pick a colour by hand: click the image to add the colour under the cursor (5x5 average) to the palette.
- **Outputs**:
  - Summary tiles: image size in px, colours found, the darkest and lightest swatch, and the contrast ratio between them.
  - Chart: a horizontal 100% bar showing the share of each colour.
  - Table: swatch, hex, RGB, HSL, OKLCH, share in %, nearest name (from the Color name finder data), contrast against white and against black with AA pass or fail.
  - Export: copy as hex list, CSS custom properties, Tailwind config snippet, JSON, a GIMP/Inkscape `.gpl` palette, and a PNG swatch card (1200x630) with hex labels.
- **Advanced options**: lock a colour and re-run for the rest; merge two swatches; sort by hue, lightness or share; colour-blind preview of the palette (protanopia, deuteranopia, tritanopia simulation).
- **Validation and edge cases**: a single-colour image returns one swatch and says so instead of inventing more; a fully transparent PNG shows "No visible pixels"; a CMYK JPEG that the browser renders with shifted colours gets a note that the values are as displayed on screen; animated GIFs use frame 1 and say so; very large images (over 50 megapixels) are refused with a clear message about phone memory.
- **Presets and examples**: "Brand from logo" (4 colours, ignore white), "Interior photo" (6, dominant), "Truck art from Pakistan" example image for vibrant mode, "Website screenshot" (8 colours).
- **Formula or method**: k-means++ in OKLab (Bjorn Ottosson's published OKLab definition), fixed seed for repeatable results, 10 iterations or until centroids move less than 0.001. Share is pixel count per cluster divided by counted pixels. Contrast uses the WCAG 2.x relative luminance formula. Unit tests use a generated 4-colour image with known shares.
- **Privacy note**: the image is read into a canvas in the page and never leaves it. `pixelkit:palette:settings` in `localStorage` stores colour count, method and toggles only, never the image or the palette.

### Favicon and PWA icon generator (`/favicon-and-pwa-icon-generator/`)

Status: Finished. Generates favicon.ico, every PWA icon size, the manifest and head tags from one image, previews maskable masks, and validates an existing manifest for installability.

Existing features, as built in `app/favicon-and-pwa-icon-generator/Tool.tsx` and `lib/metadesk/manifest.ts`:

- **Input**
  - Choose a PNG, JPG, WebP, GIF or SVG image up to 10 MB.
  - SVGs without width and height get dimensions automatically (`svgWithDimensions`, 512 px fallback).
  - A warning appears when the image is under 512x512 px, and the tool notes when the image has a transparent background.
  - Non-square images can be padded to fit inside ("contain") or cropped to fill ("cover").
  - Padding sliders: 0 to 30% for standard icons, 0 to 40% for maskable icons (default 10% to stay inside the Android safe circle).
  - Maskable and iOS icons are filled with the background colour because they cannot be transparent.
- **Generated files**
  - PNG icons: icon-192.png and icon-512.png, icon-maskable-512.png, apple-touch-icon.png (180x180), favicon-32.png and favicon-16.png, each with its size, file size and a Download button.
  - A multi-size favicon.ico with 16, 32 and 48 px images, encoded in the browser (`encodeIco`).
  - Icons are resized on canvas with high-quality smoothing and update live as settings change.
  - Install card preview: the maskable icon with its safe-zone circle; circle, squircle and rounded home-screen masks; and an Android splash screen mock-up using the app name and background colour.
  - "Download everything (ZIP)" builds `pwa-manifest-pack.zip` with manifest.webmanifest, head-tags.html, the icons in the chosen icon folder, and favicon.ico.
- **Manifest generator**
  - Identity: name, short name (warns above 12 characters), description, start URL, scope, id and categories.
  - Display and colours: display mode (standalone, fullscreen, minimal-ui, browser), orientation, a display_override list, theme and background colours (picker, output as hex), language, text direction including rtl, the icon folder path, and a switch to list the generated icons in the manifest.
  - Repeatable lists for shortcuts, screenshots (src, size, MIME type, wide or narrow form factor, label) and protocol handlers (the URL template must contain `%s`), plus a share target with action URL, GET or POST, and title, text and URL parameters.
  - Output tabs: manifest.webmanifest JSON and HTML head tags (manifest link, theme-color, favicon ICO and PNG links, apple-touch-icon, apple-mobile-web-app-title, mobile-web-app-capable), each with Copy and Download.
- **Validation**
  - Installability checks based on Chrome's criteria: name or short_name, start_url inside scope, a valid display mode, display_override and orientation values, dir, colour formats, theme and background colour hints, and the required 192x192 and 512x512 icons.
  - A second tab validates a pasted manifest.webmanifest; invalid JSON reports the line and column.
- **Privacy and storage**
  - The image never leaves the page.
  - Manifest settings persist in `localStorage` (`seo-tags:manifest`; the paste tab uses `seo-tags:manifest-paste`). A "Copy share link" button puts only the text fields in the URL.
  - Unit tests in `lib/metadesk/manifest.test.ts` cover the manifest builder, validator and helpers.

**Upgrades**:

1. Rename storage keys to `pixelkit:manifest` and `pixelkit:manifest-paste` with a one-time migration, and add a visible "Clear saved data" button.
2. Dashboard header: summary tiles for source size, files generated, total ZIP size and checks passed (for example "11 of 12 checks pass"), with the failing check linked.
3. Add an SVG favicon output (`icon.svg`) when the source is SVG, with an optional `prefers-color-scheme` dark variant, and the matching `<link rel="icon" type="image/svg+xml">` tag.
4. A Next.js and plain-HTML "where to put the files" table: `app/icon.png`, `app/apple-icon.png`, `public/manifest.webmanifest` for Next.js; root paths for static sites.
5. Optional 64, 128 and 256 px layers in favicon.ico, off by default, with the size change shown.
6. A light and dark browser-tab preview strip at real 16 px and 32 px so the user sees blur before downloading.
7. Move ZIP building and resizing into a Worker so the UI stays responsive on low-end phones.
8. Add a monochrome icon (`purpose: "monochrome"`) generator for Android themed icons, marked optional.

### Image to WebP/AVIF converter (`/image-to-webp-avif-converter/`)

Status: Coming soon. Angle: a web-performance report, not a general converter (Image Studio's `/` converter covers all formats).

- **Default flow**: drop images, get WebP at quality 80 for each, with a table of original KB, new KB and saving in %. AVIF is offered when the browser can encode it.
- **Inputs and controls**:
  - Files: JPG, PNG, GIF (first frame), BMP, WebP, AVIF. Up to 200 files, 50 MB each.
  - Output: WebP (default), AVIF (feature detected), or "Both".
  - Quality: 1 to 100, default 80 for WebP and 60 for AVIF.
  - Lossless WebP: toggle, default on for PNGs with fewer than 256 colours.
  - Max long side: off, 640, 1280, 1920, 2560 px or custom.
  - Keep transparency: always on for WebP and AVIF.
- **Outputs**:
  - Tiles: files, total before, total after, total saved in KB and %.
  - Chart: before and after bars per file (top 20 by size).
  - Table: file, dimensions, format in, size in, size out per format, saving, and a "larger than original" warning row colour (plus an icon, not colour alone).
  - Export: per-file download, ZIP of all, and a copyable `<picture>` snippet with `srcset` for each file.
- **Advanced options**: generate 1x and 2x widths for `srcset`; keep the original next to the new file in the ZIP; file name suffix pattern (`{name}.webp` default).
- **Validation and edge cases**: browsers that cannot encode AVIF (detect with `canvas.toBlob(…, "image/avif")` returning PNG or null) show "Your browser cannot make AVIF files; WebP is ready" instead of failing; if WebP comes out larger than the source (common for tiny PNG icons), keep the original and say why; animated GIFs are flagged as converted to a still image and linked to gifdesk; HEIC files link to Image Studio's HEIC to JPG.
- **Presets and examples**: "Blog photos" (WebP 80, max 1600 px), "Product shots on white" (WebP 85), "Hero image" (AVIF 55 plus WebP 80 fallback), "UI screenshots" (lossless WebP).
- **Formula or method**: browser encoders via `OffscreenCanvas.convertToBlob` in a Worker. Saving % = (before - after) / before x 100. No size estimates: every number is the real encoded size.
- **Privacy note**: files are decoded and encoded in a Worker in this tab. `pixelkit:webp:settings` stores format, quality and max side only.

### Batch watermark tool (`/batch-watermark-tool/`)

Status: Coming soon. Angle: logo-first batch stamping with a per-photo placement report. Image Studio's Watermark Studio is the full text and tiled editor; link to it for tiled text.

- **Default flow**: drop a logo PNG and a set of photos; the logo is placed bottom-right at 15% of the photo width with 3% margin and 70% opacity, and all photos are ready to download as a ZIP.
- **Inputs and controls**:
  - Logo: PNG or SVG (transparent recommended), or a text line if no logo.
  - Photos: JPG, PNG, WebP, up to 300 files.
  - Size: 5 to 50% of photo width, default 15%.
  - Position: 9-point grid, default bottom-right; margin 0 to 10% of the short side, default 3%.
  - Opacity: 10 to 100%, default 70%.
  - Auto contrast: switch between a light and dark logo version per photo based on the brightness under the logo, default on.
  - Output: same format as input (default), JPG or WebP; JPG quality 1 to 100, default 88.
- **Outputs**:
  - Tiles: photos, done, skipped, output total size.
  - Thumbnail grid with the logo in place, and a click-to-nudge override per photo.
  - Table: file, size, logo position used, light or dark variant, output KB.
  - Export: per-file download and ZIP.
- **Advanced options**: save up to 5 named templates; keep EXIF or strip it (default strip GPS); rotate logo; add a 1 px outline for busy backgrounds.
- **Validation and edge cases**: logo larger than the photo; tiny photos under 300 px where a logo would cover the subject (warn); portrait and landscape mixed in one batch (size is relative to the short side when "Mixed" is detected); JPG logos without transparency (offer "make white transparent" via the background tool logic).
- **Presets and examples**: "Daraz or Shopify product photos" (bottom-right, 12%), "Real estate listing in Islamabad" (bottom-centre, 20%), "Photographer proofing" (centre, 30%, 35% opacity).
- **Formula or method**: placement in pixels from percentage settings; brightness under the logo area as mean relative luminance; threshold 0.5 picks the variant. Tests cover placement maths for odd sizes.
- **Privacy note**: photos and logo stay in memory in this tab. `pixelkit:watermark:templates` stores template settings and the logo as a data URL only if the user ticks "Remember my logo".

### Simple collage maker (`/simple-collage-maker/`)

Status: Coming soon. Angle: fixed-grid collages with exact output pixels and print size, for people who want a clean grid in one minute. Freeform and themed collages belong to gifdesk; link to it.

- **Default flow**: drop 2 to 9 photos; the tool picks a grid that fits the count (2 side by side, 3 in a row, 4 as 2x2 and so on), fills cells with smart centre crop, and exports a 2048x2048 JPG.
- **Inputs and controls**:
  - Photos: up to 16.
  - Layout: 12 grids (1+2, 2x2, 3x3, 1 large + 3, strips), default auto.
  - Canvas: square 1:1, 4:5, 9:16, 16:9, A4 or 4x6 print, or custom px; default 1:1 at 2048 px.
  - Gap: 0 to 60 px, default 12 px; outer border same range; corner radius 0 to 40 px.
  - Background: colour picker, default white.
  - Per cell: drag to swap photos, drag inside to reposition, zoom 100 to 300%.
- **Outputs**:
  - Tiles: canvas size in px, print size at 300 DPI in cm and inches, file size.
  - Live preview, then export as JPG (quality 90), PNG or WebP; print button with exact size.
- **Advanced options**: caption bar with one text line in the body font; equal or golden split for 2-photo layouts; export at 1x, 2x.
- **Validation and edge cases**: photos far smaller than their cell get a "will look soft" badge; more photos than cells (extra photos listed as unused); very tall panoramas; EXIF orientation applied before cropping.
- **Presets and examples**: "Instagram 4:5 three photos", "Wedding 3x3 for WhatsApp", "School project A4 with 6 photos", "Before and after 1+1".
- **Formula or method**: cell rectangles computed from canvas size, gap and layout template; cover-fit crop centred on the focal point. Print size = px / 300 x 2.54 cm. Tests check cell maths with gaps.
- **Privacy note**: photos are composed on a canvas in this tab. `pixelkit:collage:settings` stores layout, canvas, gap and colours only.

### Print photo border maker (`/print-photo-border-maker/`)

Status: Coming soon. Angle: borders measured in millimetres for real prints, not decorative frames.

- **Default flow**: drop a photo; it is placed on a 6x4 in (152x102 mm) print at 300 DPI with a 5 mm white border on all sides and exported as a JPG ready for the photo shop.
- **Inputs and controls**:
  - Print size: 6x4 in, 7x5 in, 8x10 in, A5, A4, 10x15 cm, custom (mm or inches).
  - DPI: 150, 200, 300 (default), 600.
  - Border width: 0 to 30 mm, default 5 mm; separate top, side and bottom (for a "Polaroid style" bottom up to 40 mm).
  - Border colour: white (default), black, cream, or picker.
  - Fit: fit inside with border (default) or fill and crop.
  - Optional caption on the bottom border, 6 to 14 pt.
- **Outputs**:
  - Tiles: output px, print size, photo area in mm, effective DPI of the photo (warn below 200).
  - Table: each border side in mm and px.
  - Export: JPG (95), PNG, and a PDF page at exact size for printing at 100% scale.
- **Advanced options**: thin inner keyline (0.25 to 1 mm); bleed of 3 mm for print shops; landscape or portrait auto.
- **Validation and edge cases**: photo too small for the print size at 200 DPI; border wider than half the paper; aspect mismatch shown as the crop it will cause; inch and mm rounding (1 in = 25.4 mm exactly).
- **Presets and examples**: "Studio 4R print with white border", "Polaroid style 3.5x4.2 in", "A4 certificate photo frame", "Frame shop 8x10 with 20 mm mat look".
- **Formula or method**: px = mm / 25.4 x DPI, rounded to the nearest pixel; effective DPI = photo px / photo area in inches. Tests use 6x4 at 300 DPI = 1800x1200 px.
- **Privacy note**: everything runs in this tab. `pixelkit:border:settings` stores size, DPI, border and colour only.

### 4x6 passport photo sheet (`/4x6-passport-photo-sheet/`)

Status: Coming soon. Angle: the print sheet only, for people who already have a correct photo. Image Studio's Passport & ID Photo Maker handles cropping to country rules and background; link to it from the first step.

- **Default flow**: drop a photo that is already cropped; choose 2x2 in or 35x45 mm (default chosen from page locale: 35x45 mm for `ur`, `hi` and most others, 2x2 in for `en` US visitors as a suggestion, never forced); the tool fills a 6x4 in sheet at 300 DPI with as many copies as fit, with 2 mm gaps and cut lines.
- **Inputs and controls**:
  - Photo size: 2x2 in (51x51 mm), 35x45 mm, 40x60 mm, 33x48 mm, custom mm.
  - Sheet: 6x4 in (default), 5x7 in, A4, Letter.
  - Copies: auto maximum (default) or a fixed number.
  - Gap: 0 to 5 mm, default 2 mm; cut lines on or off, default on (0.2 mm grey).
  - Crop helper: drag and zoom inside the frame if the photo is not exactly the ratio.
- **Outputs**:
  - Tiles: copies per sheet, sheet px, each photo in px, effective DPI.
  - Preview of the sheet with a ruler showing 1 inch on the side.
  - Export: JPG at 300 DPI with the DPI written in the JPEG header, PNG, and PDF at exact size.
- **Advanced options**: mix two sizes on one sheet (for example 4 x 35x45 and 2 x 2x2); name and date strip under each photo (some offices ask for it); a calibration square to check the printer scale.
- **Validation and edge cases**: source smaller than 413x531 px for 35x45 mm at 300 DPI (warn); photo ratio not matching (show the crop); printing at "fit to page" shrinks photos, so the page tells the user to print at 100% or "actual size".
- **Presets and examples**: "Pakistan passport 35x45 mm on 4R", "US visa 2x2 in on 4x6", "Schengen 35x45 mm on A4", "Indian visa 2x2 in". Each preset links to the official spec page, and sizes are verified with the issuing authority (DGIP for Pakistan, US Department of State, and so on) before launch.
- **Formula or method**: copies = floor((sheet width + gap) / (photo width + gap)) x floor((sheet height + gap) / (photo height + gap)), tested in both orientations and the larger kept. 35x45 mm at 300 DPI = 413x531 px. Tests cover 2x2 on 6x4 (6 copies with 2 mm gaps) and 35x45 on 6x4.
- **Privacy note**: the photo stays in this tab. `pixelkit:sheet:settings` stores the size, sheet and gap only.

### Logo resizer for all platforms (`/logo-resizer-for-all-platforms/`)

Status: Coming soon. Angle: one logo in, a named ZIP of every profile and app size out, with the source and the date each size was checked. Image Studio's Social Media Resizer is for photos and posts; this tool is for logos and avatars.

- **Default flow**: drop a logo; it is centred on a square with 12% padding and the background colour picked from the palette engine (or transparent where allowed), and the ZIP contains every size in the default set, each named like `facebook-profile-320.png`.
- **Inputs and controls**:
  - Logo: SVG (best), PNG, JPG, WebP.
  - Platforms: checkboxes grouped as Social (Facebook, Instagram, X, LinkedIn, YouTube, TikTok, WhatsApp Business, Pinterest), Stores and maps (Google Business Profile, Shopify, Daraz seller logo), Apps (iOS app icon 1024, Android 512 Play listing), Web (favicon set, link to the favicon tool), Email signature.
  - Padding: 0 to 30%, default 12%.
  - Background: transparent, solid colour, or auto from logo.
  - Circle preview: toggle to see how round-cropped profile images cut the logo.
- **Outputs**:
  - Tiles: sizes chosen, files, ZIP size, "last checked" date of the size list.
  - Table: platform, use (profile, cover, app icon), size in px, shape (square or circle crop), format, file size, source link.
  - Preview grid with circle masks where the platform crops to a circle.
  - Export: per-file download and ZIP.
- **Advanced options**: wide lockup mode for covers and banners (logo on a coloured band); export JPG where a platform rejects transparency; add a 1 px inner safety ring preview.
- **Validation and edge cases**: logos with thin text that disappear at 48 px (warn with a preview at real size); very wide logos in circle crops; SVGs with external fonts that will not render (ask for outlined text); raster logos under 512 px.
- **Presets and examples**: "New shop in Karachi: WhatsApp, Facebook, Instagram, Google Business", "App launch: iOS, Android, favicon", "YouTube channel: avatar and banner".
- **Formula or method**: all sizes live in one dated data file `lib/platformSizes.ts` with `lastChecked` and a `source` URL per row, shown on the page. No size is written from memory: each must be verified against the platform's own help page before launch and reviewed every 6 months.
- **Privacy note**: the logo stays in this tab. `pixelkit:logo:settings` stores selected platforms, padding and background only.

### Color name finder (`/color-name-finder/`)

Status: Coming soon.

- **Default flow**: an example colour (`#14B8A6`) is shown with its nearest names. The user types or pastes any colour, or picks one from an image, and sees the closest named colour, its CSS keyword if any, and 5 near neighbours.
- **Inputs and controls**:
  - Text input accepting `#RGB`, `#RRGGBB`, `#RRGGBBAA`, `rgb()`, `hsl()`, `oklch()` and CSS names.
  - Native colour picker.
  - Image eyedropper: drop an image and click a pixel (1x1, 3x3 or 5x5 average, default 3x3).
  - Name list: CSS named colours (default), extended list, or both.
- **Outputs**:
  - Tiles: nearest name, Delta E distance (with "exact", "very close" under 2, "close" under 5), CSS keyword yes or no, contrast with white and black.
  - Table of the 5 nearest: swatch, name, hex, Delta E.
  - Conversions: hex, RGB, HSL, HSV, CMYK (approximate, labelled as screen conversion, not a print proof), OKLCH.
  - Export: copy each value; share link with the colour in the URL (`?c=14b8a6`).
- **Advanced options**: tints and shades strip (10 steps); complementary, analogous and triadic swatches; check text contrast against a second colour.
- **Validation and edge cases**: 3 and 8 digit hex; uppercase and spaces; invalid input explained ("`#12345` has 5 digits; hex colours have 3, 4, 6 or 8"); alpha ignored for naming with a note; out-of-gamut OKLCH clamped and flagged.
- **Presets and examples**: "Pakistan flag green", "Truck art orange", "School uniform navy", each as a hex the user can click. Flag colour values are taken from an official source and cited.
- **Formula or method**: CIEDE2000 colour difference in CIELAB (D65), as defined by the CIE; CSS named colours from the CSS Color Module Level 4 spec. Any extended name list must have a licence that allows reuse, checked and credited on the page. Tests cover exact matches (`#FF0000` is `red`) and known Delta E pairs from the published CIEDE2000 test data.
- **Privacy note**: nothing is sent anywhere. `pixelkit:colorname:recent` stores the last 12 colours, with a clear button.

### Image to sketch converter (`/image-to-sketch-converter/`)

Status: Coming soon. Angle: a printable pencil sketch with tunable line weight, for colouring and card making. Photo Magic has the broader cartoon and line art tools; link to them.

- **Default flow**: drop a photo; get a pencil sketch at the original size with medium line strength, shown with a before and after slider.
- **Inputs and controls**:
  - Photo: JPG, PNG, WebP up to 30 MB (processed at max 4000 px long side).
  - Style: pencil (default), charcoal, ink outline.
  - Line strength: 1 to 10, default 5 (maps to blur radius).
  - Darkness: -50 to +50, default 0.
  - Paper: white, cream, or transparent PNG.
- **Outputs**:
  - Tiles: output px, processing time, file size.
  - Before and after slider; export PNG, JPG, and an A4 print page fitted with margins.
- **Advanced options**: pencil texture overlay on or off; keep a little colour (0 to 50%); detail boost for faces.
- **Validation and edge cases**: very dark night photos (suggest raising darkness); flat graphics with no gradients (output may be near blank: say so); huge images processed in tiles in a Worker with progress and Cancel.
- **Presets and examples**: "Portrait for a birthday card", "Building in Lahore for a school drawing reference", "Pet photo to colour in".
- **Formula or method**: grayscale (Rec. 709 luma), invert, Gaussian blur, then colour dodge blend of the grayscale over the blurred inverse; charcoal adds a contrast curve; ink uses Sobel edges with a threshold. Tests run on a small synthetic gradient with known output values.
- **Privacy note**: processing runs in a Worker in this tab. `pixelkit:sketch:settings` stores style and sliders only.

### Resize image to exact KB (`/resize-image-to-exact-kb/`)

Status: Coming soon. Angle: show the user the quality-to-size curve so they understand the trade-off, with an exact final KB. Image Studio's Compress to Target Size and Exam & Form Photo KB Resizer are the portal-preset tools; target the "resize to KB" phrasing here and cross-link both ways.

- **Default flow**: drop a photo, type a KB number (default 100 KB) and get a JPG just under it, at the largest pixel size that still looks good.
- **Inputs and controls**:
  - Target: number with KB or MB unit, 5 KB to 10 MB, default 100 KB. Quick chips: 20, 50, 100, 200, 500 KB, 1 MB.
  - Mode: "Under the limit" (default) or "Between min and max" (for portals with a minimum, such as 10 to 50 KB).
  - Format: JPG (default), WebP.
  - Pixel size: auto (default), keep original, or fixed width and height.
  - KB definition: 1 KB = 1024 bytes (default, as most portals use) or 1000 bytes, with a note.
- **Outputs**:
  - Tiles: original KB, final KB, final px, quality used.
  - Chart: quality (x) against file size (y) for the current pixel size, with the target line drawn.
  - Table: each attempt (px, quality, KB), so the user sees why the tool chose that result.
  - Export: download, copy to clipboard (where supported), and "Try a smaller pixel size" button.
- **Advanced options**: chroma subsampling 4:2:0 or 4:4:4; strip metadata (default on); grayscale for scanned documents.
- **Validation and edge cases**: target smaller than the smallest possible file at minimum size (explain the floor and suggest a smaller pixel size); PNG input with transparency (flattened on white, said clearly); target larger than the original (return the original and say no change is needed); the 1000 versus 1024 byte difference near the limit.
- **Presets and examples**: "20 KB photo for a university admission form", "50 KB CNIC scan for a job portal", "200 KB for email attachments", "1 MB for a visa portal". Name portals only with a link to their own published rules.
- **Formula or method**: binary search on encoder quality (8 steps) at a starting size; if the target is not met at quality 0.4, step pixel size down by 10% and repeat. Every candidate is a real encode in a Worker. Tests use a fixed fixture and assert the result is under the target.
- **Privacy note**: the photo stays in this tab. `pixelkit:kb:settings` stores the target, unit, mode and format only.

### Signature resizer for forms (`/signature-resizer-for-forms/`)

Status: Coming soon. Angle: a measured "portal check" report for a signature, with ink clean-up as a step. Image Studio's Signature Resizer is the general tool; this page targets "signature size for form" searches and focuses on the requirement table.

- **Default flow**: drop a phone photo of a signature on paper; the tool finds the ink, trims margins, makes the paper pure white and the ink near black, and exports 300x80 px JPG under 20 KB. A pass or fail list shows each rule.
- **Inputs and controls**:
  - Image: JPG, PNG, WebP, HEIC link to Image Studio.
  - Output size: 140x60, 200x80, 300x80, 350x100 px or custom px; or mm at a DPI.
  - Max KB: 10, 20 (default), 30, 50, or custom; min KB optional.
  - Ink colour: black (default), dark blue, keep original.
  - Clean strength: 1 to 10, default 5 (threshold offset).
  - Rotate: -10 to +10 degrees to level the line.
- **Outputs**:
  - Tiles: final px, final KB, ink coverage %, pass count.
  - Checks table: width, height, KB, format, background whiteness (mean of paper pixels above 245), each pass or fail.
  - Export: JPG, PNG, transparent PNG for documents.
- **Advanced options**: keep pen pressure (grayscale) or pure two-tone; thicken thin strokes by 1 px; add margin 0 to 20 px.
- **Validation and edge cases**: shadow across the paper (adaptive threshold handles it; warn if coverage looks wrong); lined or coloured paper; signature touching the photo edge; blue ballpoint on blue lines.
- **Presets and examples**: common pixel and KB combinations seen on Pakistani and Indian exam and job portals, each linked to the portal's published instructions and verified before launch.
- **Formula or method**: Otsu threshold on a background-corrected grayscale image (divide by a large-radius blur), bounding box of ink pixels, then the KB solver from the exact KB tool. Tests use a synthetic signature on a gradient background.
- **Privacy note**: the signature never leaves the tab, and nothing about it is stored. `pixelkit:signature:settings` stores size, KB and ink settings only.

### Image background color changer (`/image-background-color-changer/`)

Status: Coming soon. Angle: change a plain background to a new solid colour on photos and product shots (not only transparent PNGs, which Image Studio's Add Background to PNG covers).

- **Default flow**: drop an image; the tool samples the border pixels to find the background colour, replaces it with white within a tolerance and shows a before and after.
- **Inputs and controls**:
  - Image: JPG, PNG, WebP.
  - New colour: white (default), light grey `#F2F2F2`, light blue, transparent, or picker; or a palette swatch from the home tool.
  - Source colour: auto from border (default) or eyedropper.
  - Tolerance: 0 to 100, default 18.
  - Edge softness: 0 to 10 px, default 2.
  - Flood mode: connected to the edges only (default, protects similar colours inside the subject) or everywhere.
- **Outputs**:
  - Tiles: detected background hex, pixels changed %, output size.
  - Before and after slider; a mask view toggle.
  - Export: PNG, JPG, WebP; batch ZIP when several files share a background.
- **Advanced options**: brush to add or remove areas from the mask; shadow keep (preserves darker pixels near the subject's base); square padding for marketplaces.
- **Validation and edge cases**: gradient or textured backgrounds (warn that this tool handles plain backgrounds and link to Photo Magic's background tools); subject colour equal to background (white shirt on white wall); JPEG artefacts around edges; transparent input.
- **Presets and examples**: "Product on white for an online store", "Blue background for an ID photo where allowed", "Light grey for a team page".
- **Formula or method**: distance in OKLab from the sampled colour, flood fill from edge pixels within tolerance, feathered alpha over the edge-softness width. Tests on a synthetic subject on a flat background.
- **Privacy note**: all processing in this tab. `pixelkit:bgcolor:settings` stores colour, tolerance and mode only.

### Build order

Highest search demand and lowest effort first, also reusing engines as they land:

1. Color palette from image (`/`), because the home page cannot stay a stub and the OKLab code feeds two later tools.
2. Color name finder (shares the colour maths; small).
3. Resize image to exact KB (very high demand; the KB solver is reused by the signature tool).
4. Image to WebP/AVIF converter.
5. Logo resizer for all platforms (needs the verified size data file).
6. Signature resizer for forms.
7. 4x6 passport photo sheet.
8. Image background color changer.
9. Print photo border maker (shares mm and DPI maths with the sheet).
10. Batch watermark tool.
11. Simple collage maker.
12. Image to sketch converter.

Favicon upgrades run alongside step 1, since that tool is already live.

## 4. UI and UX

**Home page.** The home page is the Color palette tool in the dashboard layout, with the example image already analysed so the first screen shows real tiles, a share bar and a table. Below it, tools are grouped into five named groups, each a tile row with a one-line job description:

| Group | Tools |
|---|---|
| Colour | Color palette from image, Color name finder, Image background color changer |
| Icons and logos | Favicon and PWA icon generator, Logo resizer for all platforms |
| Size and format | Resize image to exact KB, Image to WebP/AVIF converter, Signature resizer for forms |
| Print | 4x6 passport photo sheet, Print photo border maker, Simple collage maker |
| Effects | Batch watermark tool, Image to sketch converter |

Then the latest two blog posts, the home FAQ and the sponsor list. Coming-soon tools are hidden from the grid and menu until `ready: true`.

**Tool page anatomy** (top to bottom on desktop, main column about 8 of 12 grid columns, right rail 4):

1. Breadcrumb, H1 and the 2 to 3 sentence intro (server rendered).
2. Input strip: a compact drop zone (120 px tall) with accepted formats, size limit, paste hint and "Your files stay on this device."
3. Summary tiles: 3 or 4 tiles showing input facts on the left and result facts on the right.
4. Main panel: the chart or preview (palette bar, size curve, sheet preview, icon grid) with its controls in a collapsible "Settings" panel directly above it.
5. Detail table: one row per file, size or colour, with the download buttons in the last column and "Download all (ZIP)" in the table footer.
6. Right rail on 1024 px and wider: the sponsor list (5 slots), sticky. On mobile it sits below the table and above "How to use".
7. How to use (numbered), the explainer text, FAQ, and related tools (3 to 6 cards, including sister-site tools where they fit better).

**States:**

- **Empty**: every tool ships an example (image, colour or logo) so tiles and table are filled on first load, labelled "Example" with a "Use your own" button.
- **Loading and progress**: heavy work (KB search, WebP batches, sketch, collage export, ZIP) runs in a Worker. Progress shows as the 3x3 pixel badge filling cell by cell (see section 5) plus a percentage and "3 of 40 files", with Cancel.
- **Errors**: plain and specific, with a fix. Examples: "This file is HEIC from an iPhone. Convert it with HEIC to JPG on Image Studio, then drop it here." "20 KB is too small for a 1200x1600 photo. Try 600x800, or raise the limit to 45 KB." Errors appear next to the input and in an `aria-live` region; the tool never shows raw exception text.
- **Success**: the tiles update, a short status line says what happened ("Saved 1.8 MB across 12 files"), and the next action is offered: "Download ZIP", "Copy CSS variables", or a link to the next tool in the chain (palette to colour name, KB to signature, favicon to logo resizer).

**Mobile at 360 px:** tiles become a 2x2 grid, the chart takes full width, and the detail table turns into stacked cards (label and value pairs) with the download button full width at the bottom of each card. Settings open in a bottom sheet. Tap targets are at least 44 px. Nothing scrolls sideways.

**Keyboard and screen readers (WCAG 2.2 AA):** every control is reachable by Tab with a 2 px `--tk-accent-2` focus ring and 2 px offset. Swatches are buttons with names like "Copy #14B8A6, teal, 23 percent". Charts have a visually hidden table twin and `aria-describedby` summaries. The before and after slider is a proper `role="slider"` with arrow keys. Progress uses `role="progressbar"` with `aria-valuenow`. Colour is never the only signal: pass and fail rows carry text and an icon.

**Autosave:** settings (never files) are saved under `pixelkit:<tool>:settings` through `safeStorage`. Each tool has "Reset to defaults" in its settings panel and "Clear saved data" in the footer of the panel; both are listed on `/cookie-policy/`.

**Undo:** palette edits (lock, merge, remove), mask brush strokes, collage swaps and watermark nudges get Ctrl+Z and Ctrl+Shift+Z with a 30-step history in memory.

**Sharable URLs:** colour state is in the URL for the Color name finder (`?c=`), the palette export (`?p=14b8a6-0f172a-...` for palettes typed or edited by hand), and the favicon manifest text fields (existing). Never put image data in a URL.

**Print styles:** the 4x6 sheet, border maker and collage have a print view that hides the site chrome, sets `@page` size to the chosen paper and reminds the user to print at 100%. The palette has a printable swatch sheet.

**Performance budget:** under 150 KB gzip JS per tool route (checked by `scripts/check-bundle.mjs`), LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. Workers, ZIP code and the ICO encoder load on demand.

## 5. Visual identity

**Theme name: "Pixel Grid".** Pixel-grid teal with graphite. The mood is a clean measurement bench: graphite text and borders on a cool, slightly grey-green paper, with teal used for fills that mark active and finished things. It feels like an instrument panel, precise and calm, the opposite of the warm darkroom of Image Studio.

**Fonts** (exactly 2 families):

| Role | Font | Weights | Notes |
|---|---|---|---|
| Headings, tile values, chart labels | Space Grotesk | 500, 700 | Squared, slightly technical letter shapes that suit numbers in tiles. Has `latin` and `latin-ext` only, no Cyrillic |
| Body, labels, tables | Inter Tight | 400, 600 | Compact and very legible in dense tables. Use `font-variant-numeric: tabular-nums` for KB, px and hex columns. Has `latin`, `latin-ext`, `cyrillic` and `cyrillic-ext` |

```ts
// apps/pixelkit/app/layout.tsx
import { Space_Grotesk, Inter_Tight } from "next/font/google";

const heading = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  variable: "--font-heading",
  display: "swap",
  preload: true,
});

const body = Inter_Tight({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});
```

**Colour tokens** (`app/theme.css`, and set `site.theme.accent` to `#14B8A6`):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | `#14B8A6` | `#14B8A6` | Fills only: primary buttons, active tile edge, progress cells, selected chips |
| `--tk-brand-ink` | `#062A26` | `#062A26` | Text and icons on brand fills |
| `--tk-accent-2` | `#0B6B61` | `#5EEAD4` | Links, focus ring, chart lines |
| `--tk-bg` | `#F4F6F6` | `#121618` | Page background |
| `--tk-surface` | `#FFFFFF` | `#1B2124` | Tiles, panels, tables |
| `--tk-ink` | `#1C2326` | `#E8EEF0` | Body text (graphite) |
| `--tk-muted` | `#56606A` | `#9AA6AD` | Help text, table headers, units |
| `--tk-border` | `#D5DCDE` | `#2E373B` | Grid lines, tile borders |
| `--tk-success` | `#15803D` | `#4ADE80` | Pass rows |
| `--tk-warning` | `#B45309` | `#FBBF24` | Soft limits, "will look soft" |
| `--tk-danger` | `#B91C1C` | `#F87171` | Fail rows and errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 14.69:1 | 15.53:1 |
| muted on bg | 5.91:1 | 7.31:1 |
| muted on surface | 6.41:1 | 6.54:1 |
| accent-2 on bg | 5.88:1 | 12.30:1 |
| accent-2 on surface | 6.38:1 | 11.01:1 |
| brand-ink on brand | 6.17:1 | 6.17:1 |
| success on surface | 5.02:1 | 9.34:1 |
| warning on surface | 5.02:1 | 9.75:1 |
| danger on surface | 6.47:1 | 5.89:1 |
| brand on bg (dark only, as a fill edge) | not used | 7.31:1 |

`#14B8A6` on white measures 2.49:1, so it is never used for text or thin lines on light surfaces. In light mode, links and focus rings use `--tk-accent-2`; teal appears only as a filled shape with `--tk-brand-ink` on top.

**Layout: `dashboard`.**

- **Header**: a 56 px top bar on `--tk-surface` with a 1 px bottom border. Logo mark and "Image Tools" in Space Grotesk 700 on the left; a "Find a tool" search button in the centre that opens a command palette (Ctrl+K) listing the 5 groups; "Blog" and the language switcher (a globe icon button opening a list of the 11 language names in their own scripts) on the right. On mobile the search becomes an icon and the groups open in a full-height sheet.
- **Home structure**: palette tool dashboard first (tiles, share bar, table), then the 5 group rows of tool tiles, then blog, FAQ, sponsors.
- **Tool page grid**: 12-column grid with 24 px gutters at 1280 px max width; main column 8, right rail 4; at 768 to 1023 px the rail drops below; at 360 px one column. Tiles use a 4-up row (2x2 on mobile).
- **Cards and panels**: 6 px radius, 1 px `--tk-border`, no drop shadows; the active or result tile gets a 3 px teal fill strip on its inline-start edge. Tables have zebra rows using a 3% ink tint, and right-aligned numbers.
- **Icons**: 24 px grid, 2 px stroke, square caps and joins, aligned to whole pixels so they stay sharp; no filled emoji-style icons.
- **Signature detail: the 3x3 pixel badge.** Each summary tile carries a small 12x12 px badge of 9 square cells. While a job runs, the cells fill with teal one by one as progress passes each ninth; when done, all 9 are filled and the badge "splits" into the logo's grid shape. The same 3x3 grid is used as the bullet in the How to use list. No other project uses it.
- **Motion**: tile values cross-fade in 120 ms; the badge fills cell by cell at the real progress rate (no fake animation); the settings bottom sheet slides in 180 ms. Under `prefers-reduced-motion: reduce` all transitions are removed and the badge shows the filled count instantly.

**How this differs from its sisters.** Image Studio (imgshrink) is a warm amber darkroom in the `studio` layout: a big drop zone, settings left, large preview right, Bricolage Grotesque headings. Photo Magic (picfixer) is violet and peach in the `split` layout with Sora and Manrope, built around before and after. Collage, GIF & Mockup Desk (gifdesk) is playful pink and mint on an edge-to-edge `canvas` with Righteous headings. Image Tools is the only one led by numbers: a cool graphite and teal `dashboard` with tiles, a chart and a table, tight 6 px corners, Space Grotesk figures and the 3x3 pixel badge.

**Logo prompt:**

> Minimal flat vector logo mark for "Image Tools", a set of exact image utilities. Concept: a single solid square pixel on the left that splits into a 3x3 grid of smaller squares on the right, as if one pixel is being measured and divided; the 9 small squares have even gaps and the centre square is slightly darker. Colours: teal #14B8A6 squares, deep teal #0B6B61 centre square, graphite #1C2326 for a thin baseline under the shapes, transparent background. Style: flat vector, strict geometric grid, square corners with a 1 px radius, 2 px stroke weight at 64 px size, no gradients, no shadows, no text. Must stay readable at 16 px as a favicon. Centred, 1:1, generous padding.

**Negative prompt:** text, letters, numbers, 3D, bevel, gradient, glow, isometric cubes, Rubik's cube, mosaic photo, rounded blobs, thin hairlines, more than 3 colours, camera, brush.

**Variants:**

- **Favicon**: the 3x3 grid only (no single pixel, no baseline) at 16 and 32 px, cells snapped to whole pixels: 4 px cells with 1 px gaps at 16 px.
- **Horizontal lockup**: the mark plus "Image Tools" in Space Grotesk 700, graphite `#1C2326`, with a 3 px teal underline under "Tools".
- **Dark-mode version**: squares `#14B8A6`, centre `#5EEAD4`, baseline and wordmark `#E8EEF0`.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `lockup-dark.svg`, `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180), `og-default.png` (1200x630). Copy `icon.png` (512) and `apple-icon.png` (180) into `app/`.

## 6. Languages

English stays at the root. Ten locales are added under prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:**

- `app/[locale]/...` with `generateStaticParams` returning the 10 prefixed locales; root pages and locale pages share components.
- English slugs in every locale (`/es/resize-image-to-exact-kb/`).
- No redirects by IP or browser language. A dismissible banner ("Ver esta página en Español?") compares `navigator.language` with the page locale and remembers the choice in `pixelkit:locale`.

**Messages:**

- Typed JSON files: `messages/<locale>.json`, with the English file as the type source (`typeof en`).
- Missing keys fall back to English at build time and make CI fail through the missing-key check; a locale is not published (switcher, sitemap, hreflang) until it has zero missing keys.

**Formatting:** all KB, px, percentages, DPI and dates go through `Intl.NumberFormat` and `Intl.DateTimeFormat` with the page locale. Hex codes, CSS snippets and file names are never localised.

- `ar`: Arabic-Indic digits or Latin digits as a user setting (default Latin for tables with hex and px values; the setting is saved in `pixelkit:digits`).
- `ur`: lakh and crore grouping option for any PKR amount (only the sponsors page mentions prices, if ever); file sizes use standard grouping.
- `hi`: lakh grouping in `en-IN` style for large counts (for example pixel totals).

**RTL for `ar` and `ur`:**

- `dir="rtl"` on `<html>` and CSS logical properties everywhere (the tile edge strip uses `border-inline-start`).
- Mirror arrows and chevrons; never mirror image previews, the before and after slider content, logos or the 3x3 badge.
- Charts, hex inputs, number inputs and code snippets stay LTR inside `<bdi>` or `dir="ltr"` blocks.

**Fonts per script** (still 2 families per locale):

| Locale | Headings | Body |
|---|---|---|
| `es`, `pt`, `fr`, `de`, `id` | Space Grotesk | Inter Tight |
| `ru` | Inter Tight 600 (Space Grotesk has no Cyrillic) | Inter Tight |
| `ar` | Noto Naskh Arabic 700 | Noto Naskh Arabic 400 |
| `ur` | Noto Nastaliq Urdu 700, line height 2.0 | Noto Naskh Arabic 400 for long text and labels |
| `hi` | Space Grotesk (brand and Latin only) | Noto Sans Devanagari 400, 600 |
| `zh` | System stack | `"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif` |

**Localised content beyond words:**

| Tool | What changes per locale |
|---|---|
| 4x6 passport photo sheet | Default photo size and sheet: 35x45 mm and 4R for `ur`, `hi`, `de`, `fr`, `es`; 2x2 in only as a choice; A4 default for European locales; Letter for US English users who choose it. Official spec links per country |
| Resize image to exact KB | Example portals and common limits for `ur` (Pakistani boards and job portals) and `hi` (Indian exam portals), with links to their published rules; KB as 1024 bytes explained in each language |
| Signature resizer for forms | Same portal examples as above; `ar` and `ur` notes that signatures in Arabic script may run right to left and need wider canvases |
| Logo resizer for all platforms | Locally popular platforms added only with verified sizes: VK for `ru`, WeChat for `zh`, Daraz for `ur`, Tokopedia for `id`, Mercado Libre for `es` and `pt` |
| Print photo border maker | Local print size names (10x15 cm in `es`, `pt`, `fr`, `de`, `id`; 4R and 6x4 in `ur`, `hi`) |
| Color name finder | Colour names stay English CSS names (they are code); a translated display name is shown only where a reviewed list exists |
| Favicon and PWA icon generator | Manifest `lang` and `dir` default to the page locale |

**Rollout order for this project:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market; KB, signature and passport sheet tools serve Pakistani forms directly |
| 2 | `hi` | Largest audience for exam-form photo tools |
| 3 | `es` | Large audience for palette, WebP and logo tools |
| 4 | `pt` | Brazil's large small-business and web-maker audience |
| 5 | `id` | Mobile-first sellers and makers needing logo and collage sizes |
| 6 | `ar` | Gulf visa photo and small-business logo needs; needs the RTL pass |
| 7 | `fr` | France, Canada and West Africa |
| 8 | `de` | Privacy-minded users who value no-upload tools |
| 9 | `ru` | Large audience; heading font swap needed |
| 10 | `zh` | System fonts only; platform sizes need careful verification |

**SEO per locale:** translated title, description, H1, intro, steps and FAQ written natively (for example "Extraer paleta de colores de una imagen", "Foto ka size KB mein kam karein" as a Roman Urdu variant used only in body text where users search that way). Every page lists hreflang alternates for all 11 locales plus `x-default` pointing to English, and each locale has its own sitemap section with `xhtml:link` alternates.

## 7. Technical SEO

- **Rendering:** static export (`output: "export"`). The H1, intro, steps, explainer, FAQ, related links and JSON-LD are rendered at build time in the server page; each tool is a client island loaded under them. If JavaScript fails, the page still explains the tool.
- **URLs:** `trailingSlash: true`, lowercase slugs, one canonical per page (`https://toolvanta-pixelkit.netlify.app/<slug>/` or `/<locale>/<slug>/`). No query-string variants are canonical; `?c=` colour links canonicalise to the clean URL.
- **Robots and sitemap:**
  - `robots.txt` allows all and points to `/sitemap.xml`.
  - `sitemap.xml` lists ready tools, home, blog, posts, about, contact, legal pages and sponsors, with real `lastModified` dates and hreflang alternates for each published locale.
  - Coming-soon tools get `robots: { index: false }` and are left out of the sitemap and menus until `ready: true`.
- **Metadata:** Open Graph and Twitter `summary_large_image` cards on every page, with a generated 1200x630 OG image per tool showing the tool name in Space Grotesk on the graphite and teal grid (extend `scripts/fix-export.mjs`).
- **JSON-LD:**
  - Home: `WebSite` (with `SearchAction` only if the tool search has a URL form) and `Organization` with the owner as `founder`.
  - Each tool: `WebApplication` with `applicationCategory: "MultimediaApplication"` (DeveloperApplication for the favicon tool), `operatingSystem: "Any"`, `offers` price 0, `inLanguage`.
  - `BreadcrumbList` on every tool and post.
  - `FAQPage` only where the FAQ is visible on the page.
  - `HowTo` on tools that show numbered steps (all of them once built).
- **Error pages:** a custom 404 with a tool search box (client-side filter over the tool list) and the 5 groups.
- **Performance:**
  - Fonts via `next/font` with `display: "swap"`; only Space Grotesk is preloaded.
  - Images (examples, OG, blog) in AVIF or WebP with explicit width and height.
  - Workers, ZIP and ICO code, and colour name data load only when a tool starts.
- **Headers (`netlify.toml`):** long cache (`max-age=31536000, immutable`) for `/_next/static/*` and `/brand/*`; short cache for HTML. Security headers: `Content-Security-Policy` with `default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com; img-src 'self' data: blob: https://*.google-analytics.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'`, plus `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `Permissions-Policy` disabling camera, microphone and geolocation, and `frame-ancestors 'none'`.
- **Internal links:** each tool links to 3 to 6 related tools, its blog post, the group hub on the home page, and sister-site tools through the shared catalog (for example the KB tool links to Image Studio's form tools).
- **Monitoring:** Google Search Console and Bing Webmaster verification files in `public/`; Lighthouse CI with all four scores at 95 or above on home and three tool routes; a link checker in CI over the exported `out/` folder.

## 8. On-page SEO

Lengths are counted in characters including spaces.

### Color palette from image (`/`)

- **Intent:** get the main colours of a photo or logo as codes.
- **Keywords:** color palette from image, extract colors from image, image color picker hex, get hex code from picture, brand colors from logo.
- **Title (58):** Color Palette from Image - Extract Hex Codes | Image Tools
- **Meta (156):** Drop a photo or logo and get its main colours as hex, RGB and HSL codes with share percentages. Copy CSS or Tailwind. Free and private, nothing is uploaded.
- **H1:** Color palette from image
- **Intro:** Drop any photo or logo and get its 6 main colours, sorted by how much of the picture each one covers. Copy them as hex codes, CSS variables or a Tailwind snippet. The image never leaves your device.
- **How to use:** 1. Drop or paste an image. 2. Pick how many colours you want. 3. Lock or merge swatches. 4. Copy codes or download the swatch card.
- **FAQ:** How do I find the exact hex code of a colour in a photo? Why are my palette colours different in another tool? Can I get colours from a logo with a white background? How many colours should a brand palette have? Does this work with screenshots?
- **Related:** Color name finder, Image background color changer, Logo resizer for all platforms.

### Favicon and PWA icon generator (`/favicon-and-pwa-icon-generator/`)

- **Intent:** make all favicon and app icon files plus a manifest.
- **Keywords:** favicon generator, pwa icon generator, maskable icon, web app manifest generator, manifest.webmanifest, favicon.ico from png.
- **Title (58):** Favicon and PWA Icon Generator with Manifest | Image Tools
- **Meta (152):** Make favicon.ico, Apple touch and maskable PWA icons from one image, with a checked manifest.webmanifest and head tags in one ZIP. Runs in your browser.
- **H1:** Favicon and PWA icon generator with web app manifest
- **Intro:** Turn one logo into favicon.ico, the 192 and 512 px PWA icons, a maskable icon and an Apple touch icon. Fill in the manifest, see install checks pass or fail, and download everything as one ZIP.
- **How to use:** 1. Choose a square logo of 512 px or more, or an SVG. 2. Set padding and background colour. 3. Fill in name, short name and colours. 4. Fix any failed checks. 5. Download the ZIP and copy the head tags.
- **FAQ:** What icon sizes does a PWA need? What is a maskable icon? Do I still need favicon.ico? Why does my short name get cut off? Where do the files go in a Next.js app?
- **Related:** Logo resizer for all platforms, Color palette from image, Image to WebP/AVIF converter.

### Image to WebP/AVIF converter (`/image-to-webp-avif-converter/`)

- **Intent:** make site images smaller in modern formats.
- **Keywords:** convert image to webp, jpg to avif, png to webp bulk, webp converter for website, avif converter.
- **Title (53):** Convert Images to WebP and AVIF in Bulk | Image Tools
- **Meta (153):** Batch convert JPG and PNG to WebP or AVIF, see the real size saved per file, and copy picture srcset code. Free, private, and nothing leaves your device.
- **H1:** Convert images to WebP and AVIF
- **Intro:** Convert a folder of JPG and PNG images to WebP, and to AVIF where your browser supports it. Each file shows its real size before and after, so you keep only the ones that got smaller.
- **How to use:** 1. Drop your images. 2. Choose WebP, AVIF or both. 3. Set quality and a max width. 4. Check the savings table. 5. Download the ZIP and copy the picture code.
- **FAQ:** Is WebP smaller than JPG? Why can my browser not make AVIF? Will WebP keep transparency? Why did one file get bigger? Do all browsers show AVIF?
- **Related:** Resize image to exact KB, Favicon and PWA icon generator, Logo resizer for all platforms.

### Batch watermark tool (`/batch-watermark-tool/`)

- **Intent:** stamp a logo on many photos at once.
- **Keywords:** batch watermark photos, add logo to multiple photos, watermark images online free, bulk logo watermark.
- **Title (51):** Batch Watermark Photos with Your Logo | Image Tools
- **Meta (155):** Add your logo to hundreds of photos at once with size, position and opacity set once. Light or dark logo is picked per photo. Free and runs on your device.
- **H1:** Batch watermark tool for photos
- **Intro:** Put your logo on a whole set of product or event photos in one go. Size and position are set as a percentage, so portrait and landscape shots both look right, and you get one ZIP.
- **How to use:** 1. Add your logo. 2. Drop the photos. 3. Set size, corner and opacity. 4. Nudge any photo that needs it. 5. Download the ZIP.
- **FAQ:** What size should a watermark be? Should I use PNG for my logo? Can a watermark be removed? Does it keep my photo quality? Can I save my settings for next time?
- **Related:** Logo resizer for all platforms, Image to WebP/AVIF converter, Simple collage maker.

### Simple collage maker (`/simple-collage-maker/`)

- **Intent:** put a few photos in a clean grid.
- **Keywords:** simple collage maker, photo grid maker, 2x2 photo collage, combine photos into one, collage for instagram.
- **Title (54):** Simple Collage Maker - Clean Photo Grids | Image Tools
- **Meta (152):** Put 2 to 16 photos into a clean grid with even gaps and exact output size for Instagram, WhatsApp or print. Free, private and works in your web browser.
- **H1:** Simple collage maker
- **Intro:** Drop a few photos and get a neat grid with even spacing in seconds. Choose a square, story or print size, drag photos between cells, and download at full quality.
- **How to use:** 1. Drop 2 to 16 photos. 2. Pick a layout and size. 3. Set the gap and background. 4. Drag to swap or reposition. 5. Download or print.
- **FAQ:** What size should an Instagram collage be? How do I print a collage at 4x6? Why does one photo look blurry? Can I add a caption? How many photos fit nicely?
- **Related:** Print photo border maker, Batch watermark tool, 4x6 passport photo sheet.

### Print photo border maker (`/print-photo-border-maker/`)

- **Intent:** add a white border sized for real prints.
- **Keywords:** add white border to photo for printing, photo border for 4x6 print, polaroid border photo, photo frame in mm.
- **Title (55):** Print Photo Border Maker in mm and Inches | Image Tools
- **Meta (154):** Add an exact white or coloured border in millimetres to a photo for 4x6, 5x7 or A4 prints at 300 DPI, with a Polaroid style option. Free and private here.
- **H1:** Print photo border maker
- **Intro:** Add a border measured in millimetres so your print comes out exactly as planned. Pick the paper size and DPI, set the border, and download a file the photo shop can print at 100%.
- **How to use:** 1. Drop a photo. 2. Choose print size and DPI. 3. Set border width and colour. 4. Check the effective DPI tile. 5. Download JPG or PDF.
- **FAQ:** How wide should a photo border be? What DPI does a photo shop need? Why is my border uneven after printing? How do I make a Polaroid style print? Can I add a caption?
- **Related:** 4x6 passport photo sheet, Simple collage maker, Image to sketch converter.

### 4x6 passport photo sheet (`/4x6-passport-photo-sheet/`)

- **Intent:** print many passport photos on one 4x6 sheet.
- **Keywords:** 4x6 passport photo sheet, passport photo print template, 2x2 photos on 4x6, 35x45 photos on 4x6, print passport photos at home.
- **Title (54):** 4x6 Passport Photo Sheet - 2x2 and 35x45 | Image Tools
- **Meta (154):** Fill a 4x6 inch print with 2x2 inch or 35x45 mm passport photos, with cut lines and a scale check, at 300 DPI. Free, private and nothing is ever uploaded.
- **H1:** 4x6 passport photo sheet
- **Intro:** Place as many passport photos as fit on one 4x6 inch print, with even gaps and cut lines. Print it at any photo shop for a fraction of the studio price, then cut along the lines.
- **How to use:** 1. Drop a correctly cropped photo. 2. Pick 2x2 in or 35x45 mm. 3. Choose the sheet size. 4. Check the copy count and ruler. 5. Download and print at 100% scale.
- **FAQ:** How many 2x2 photos fit on a 4x6 print? What size is a Pakistani passport photo? Why are my printed photos too small? Can I print this on A4? Does the background need to be white?
- **Related:** Print photo border maker, Resize image to exact KB, Signature resizer for forms.

### Logo resizer for all platforms (`/logo-resizer-for-all-platforms/`)

- **Intent:** get a logo at every social and app size.
- **Keywords:** logo resizer, resize logo for social media, profile picture size for all platforms, app icon sizes, logo sizes for facebook instagram.
- **Title (56):** Logo Resizer for Every Platform in One ZIP | Image Tools
- **Meta (156):** Resize one logo for Facebook, Instagram, YouTube, WhatsApp Business, app stores and more, with circle crop previews and checked sizes. Free and private too.
- **H1:** Logo resizer for all platforms
- **Intro:** Drop your logo once and get it at the right size for every profile, store and app icon you need, each file named by platform. Circle previews show where a round crop will cut your logo.
- **How to use:** 1. Drop your logo, SVG if you have it. 2. Tick the platforms. 3. Set padding and background. 4. Check the circle previews. 5. Download the ZIP.
- **FAQ:** What size should a profile logo be? Why does my logo look cut off on Instagram? Should my logo have a transparent background? What size is an app store icon? How often do these sizes change?
- **Related:** Favicon and PWA icon generator, Color palette from image, Batch watermark tool.

### Color name finder (`/color-name-finder/`)

- **Intent:** find what a colour is called.
- **Keywords:** color name finder, hex to color name, what color is this hex, name that color, css color names.
- **Title (51):** Color Name Finder - Name Any Hex Code | Image Tools
- **Meta (151):** Type a hex, RGB or HSL value, or click a pixel in a photo, to get the closest colour name, CSS keyword and near matches with Delta E. Free and private.
- **H1:** Color name finder
- **Intro:** Paste any colour code or pick a pixel from an image and see its closest name, how close it is, and five near neighbours. Copy the value in hex, RGB, HSL or OKLCH.
- **How to use:** 1. Type or paste a colour, or pick from an image. 2. Read the nearest name and distance. 3. Compare neighbours. 4. Copy the format you need.
- **FAQ:** How are colour names chosen? What does Delta E mean? Is teal the same as turquoise? What are the CSS named colours? Can I convert hex to CMYK for printing?
- **Related:** Color palette from image, Image background color changer, Favicon and PWA icon generator.

### Image to sketch converter (`/image-to-sketch-converter/`)

- **Intent:** turn a photo into a pencil drawing.
- **Keywords:** image to sketch, photo to pencil sketch, convert picture to drawing, pencil sketch effect online.
- **Title (46):** Image to Pencil Sketch Converter | Image Tools
- **Meta (155):** Turn a photo into a pencil, charcoal or ink sketch with adjustable line strength, then print it on A4 or save a PNG. Free, private and runs on your device.
- **H1:** Image to sketch converter
- **Intro:** Turn a photo into a pencil sketch you can print, colour or use on a card. Adjust line strength and darkness, compare with the slider, and save at full size.
- **How to use:** 1. Drop a photo. 2. Choose pencil, charcoal or ink. 3. Adjust line strength and darkness. 4. Compare before and after. 5. Download or print.
- **FAQ:** Which photos make the best sketches? Can I print the sketch for colouring? Why is my sketch too light? Is the full resolution kept? Can I keep some colour?
- **Related:** Print photo border maker, Simple collage maker, Color palette from image.

### Resize image to exact KB (`/resize-image-to-exact-kb/`)

- **Intent:** get an image under a given KB size.
- **Keywords:** resize image to exact kb, resize image to 20kb, reduce photo to 50kb, image size reducer in kb, compress jpg to 100kb.
- **Title (55):** Resize Image to Exact KB - 20, 50, 100 KB | Image Tools
- **Meta (153):** Type a KB limit and get a JPG or WebP just under it, with a chart of quality against size and every attempt listed. Free, private, nothing gets uploaded.
- **H1:** Resize image to exact KB
- **Intro:** Type the KB limit your form or email allows and get the sharpest image that fits under it. A small chart and table show the sizes tried, so you can see why the tool chose that result.
- **How to use:** 1. Drop a photo. 2. Type the KB limit or tap a chip. 3. Choose under the limit or a min to max range. 4. Check the result tiles. 5. Download.
- **FAQ:** Why does the portal say my 50 KB file is too big? Is 1 KB 1000 or 1024 bytes? Why is my 20 KB photo blurry? Should I use JPG or PNG for forms? Can I set a minimum size too?
- **Related:** Signature resizer for forms, 4x6 passport photo sheet, Image to WebP/AVIF converter.

### Signature resizer for forms (`/signature-resizer-for-forms/`)

- **Intent:** make a scanned signature fit a portal rule.
- **Keywords:** signature resizer for online form, resize signature to 20kb, signature 300x80 pixels, signature size for application form, clean signature background.
- **Title (48):** Signature Resizer for Online Forms | Image Tools
- **Meta (156):** Clean a phone photo of your signature to white paper and dark ink, resize it to exact pixels and under 10 or 20 KB, and see each portal rule pass. Free too.
- **H1:** Signature resizer for forms
- **Intro:** Photograph your signature on white paper and get a clean, exact-size file for your application form. A checks table shows width, height, KB and background, so you know it will pass before you upload.
- **How to use:** 1. Sign on plain white paper and take a photo. 2. Drop it here. 3. Pick the pixel size and KB limit. 4. Adjust clean strength. 5. Download and upload to the portal.
- **FAQ:** What size should a signature be for an online form? Why is my signature background grey? Can I sign with a blue pen? How do I make a transparent signature? Why does the portal reject my JPG?
- **Related:** Resize image to exact KB, 4x6 passport photo sheet, Image background color changer.

### Image background color changer (`/image-background-color-changer/`)

- **Intent:** swap a plain background for another colour.
- **Keywords:** change image background color, white background for photo, change background to white, product photo white background, replace background color.
- **Title (52):** Change Image Background Color to White | Image Tools
- **Meta (154):** Swap a plain photo background for white, grey, any colour or transparency, with tolerance and soft edges you control. Free and private on your own device.
- **H1:** Image background color changer
- **Intro:** Change a plain background to white or any colour in a few clicks. The tool finds the background from the edges, keeps your subject safe, and shows a before and after.
- **How to use:** 1. Drop an image. 2. Check the detected background colour. 3. Pick the new colour. 4. Adjust tolerance and edge softness. 5. Download PNG or JPG.
- **FAQ:** Why does part of my subject change colour too? Can this remove a busy background? What colour background do online stores want? Can I make the background transparent? Does it work on ID photos?
- **Related:** Color palette from image, Batch watermark tool, Signature resizer for forms.

### Site pages

| Page | Title (chars) | Meta description (chars) |
|---|---|---|
| Home (`/`) | Same as the palette tool above (58) | Same as the palette tool above (156) |
| About | About Image Tools and Who Builds It (35) | Image Tools is built by Shoaib Arif in Pakistan. Why every tool runs in your browser, how numbers are checked, and how to reach the maker directly here. (152) |
| Contact | Contact Image Tools (19) | Email Shoaib Arif about Image Tools: bug reports, wrong sizes, portal rules that changed, tool ideas and sponsorship. No forms, just a direct email link. (153) |
| Privacy | Privacy Policy - Image Tools (28) | How Image Tools handles data: images stay on your device, analytics run only after consent, and settings saved in your browser can be cleared any time. (151) |
| Cookies | Cookie Policy - Image Tools (27) | Every cookie and localStorage key Image Tools uses, what each one does, how long it lasts, and how to clear it or change your analytics choice at any time. (155) |
| Sponsors | Sponsor Image Tools (19) | Place your brand beside free image tools for web makers, small shops and form fillers. See current sponsors, the five slots, and how to ask for one today. (154) |

### Blog post outlines

**Post 1: The favicon and app icon files a website actually needs**

- **Slug:** `favicon-and-pwa-icons-checklist`
- **Angle:** a hands-on checklist from building a real small site: which files are required, which are optional, and which old advice (dozens of Apple sizes, `msapplication` tiles) can be dropped. Show the head tags, the manifest and a Lighthouse installability check before and after.
- **Sections:** what browsers ask for today; favicon.ico versus PNG versus SVG; the 192 and 512 px icons and why maskable is separate; Apple touch icon; the manifest fields that matter; a walk-through with the tool; common mistakes (transparent maskable icon, short name over 12 characters, start_url outside scope); short FAQ.
- **Links to:** Favicon and PWA icon generator, Logo resizer for all platforms, Color palette from image; sister: Image Studio's BMP & ICO Icon Converter.
- **Verify first:** current Chrome installability criteria and Apple's touch icon guidance from their own documentation; the actual file sizes of a generated pack measured with the tool.

**Post 2: How I pulled exact brand colours from a shop sign photo**

- **Slug:** `brand-colours-from-a-photo`
- **Angle:** a small shop owner has only a phone photo of their painted sign and needs hex codes for a printer and a website. Show what lighting does to colour, why the palette tool's numbers differ from the eyedropper, and how to check text contrast before choosing a button colour.
- **Sections:** why photos shift colours; taking a usable photo (daylight, straight on); extracting a palette step by step; naming the colours; checking contrast against white and black; turning the palette into CSS variables; common mistakes (picking from a shadow, trusting a single pixel, using a light colour for text); short FAQ.
- **Links to:** Color palette from image, Color name finder, Image background color changer; sister: Photo Magic.
- **Verify first:** run the tool on a real photo and record the actual hex values and contrast ratios; do not invent them. Get permission for any shop sign shown, or use the author's own.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere: copy, config, JSON-LD, alt text, OG images, messages in every locale. `scripts/check-dashes.mjs` must pass.
- None of the banned phrases from `docs/PROJECT_RULES.md` (A5), such as "unlock", "seamless", "elevate", "delve", "robust", "game-changer", "look no further", "in today's fast-paced world".
- No fake testimonials, user counts, "trusted by" logos or invented statistics. Savings figures appear only as measured results of the user's own files.
- Plain, specific voice with real situations: a 3.2 MB phone photo for a 50 KB portal limit, a bakery logo for WhatsApp Business, a 4R print at a shop in Rawalpindi.
- Rewrite the current `site.config.ts` descriptions; they repeat "Free, private and works in your browser; nothing is uploaded" on every tool, which reads as template text.

**Design:**

- No gradient hero, no emoji icons, no stock illustrations, no lorem ipsum.
- No default component-library look: tiles, tables and chips are styled from the tokens with the 6 px radius and the inline-start teal strip.
- Spacing on a 4 px scale (4, 8, 12, 16, 24, 32, 48).
- Real empty states with example data, never a blank panel saying "No data".
- Numbers right-aligned with tabular figures; units in `--tk-muted` after the value.

**Code:**

- TypeScript strict, no `any` without a comment.
- Pure functions in `lib/`: palette clustering, colour conversion and CIEDE2000, KB solver steps, sheet packing, mm to px, placement maths, mask flood fill. Each has unit tests with real worked examples and edge cases (zero, one colour, impossible targets, odd sizes).
- Remove the unused modules in `lib/metadesk/` (`schema.ts`, `serp.ts` and anything else the favicon tool does not import). No commented-out blocks.
- `scripts/check-bundle.mjs` passes for every tool route.

**Accuracy:**

- Each formula has a test, with its source in a code comment (WCAG 2.x luminance, OKLab, CIEDE2000, CSS Color 4 named colours).
- Platform sizes, passport photo sizes and portal limits live in dated data files (`lib/platformSizes.ts`, `lib/photoSpecs.ts`) with a `lastChecked` date and source URL per row, and the date is shown on the page as "Sizes last checked: <date>".

## 10. Definition of done

- [ ] `site.config.ts` cleaned: accent `#14B8A6`, no dashes, real descriptions, `h1`, `intro`, `keywords`, `related` and `lastModified` for every tool.
- [ ] Favicon and PWA icon generator upgrades shipped, storage keys renamed with migration.
- [ ] All 12 coming-soon tools built to their spec in section 3 and set to `ready: true` one by one.
- [ ] Every tool has an example loaded on first visit, Worker progress with Cancel, human error messages and a next action on success.
- [ ] 11 locales live: `en` plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`, each with zero missing keys and a native review.
- [ ] RTL checked for `ar` and `ur`; charts, codes and previews stay LTR and unmirrored.
- [ ] hreflang for all 11 plus `x-default`, locale sitemaps, canonical URLs, noindex for unfinished tools.
- [ ] JSON-LD per page type validated; OG images generated per tool.
- [ ] `netlify.toml` cache and security headers in place; GA4 loads only after consent.
- [ ] Theme tokens in `app/theme.css`, Space Grotesk and Inter Tight only, contrast pairs re-measured after any change.
- [ ] Logo files in `public/brand/` and icons in `app/`, made from the prompt in section 5.
- [ ] Accessibility: keyboard pass on every tool, screen reader pass on one tool per group, axe with zero serious issues.
- [ ] `npm test`, typecheck and build pass; bundle check passes for every route.
- [ ] Lighthouse CI at 95 or above on all four scores for home and three tools.
- [ ] Legal pages (about, contact, privacy, cookies with every `pixelkit:` key, terms, disclaimer) and the sponsor list on every tool page.
- [ ] Both blog posts published with measured numbers.
- [ ] Deployed to https://toolvanta-pixelkit.netlify.app and checked by hand on a phone and a desktop.
