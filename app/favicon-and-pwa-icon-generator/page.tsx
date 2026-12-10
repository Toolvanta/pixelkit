import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "favicon-and-pwa-icon-generator";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Describe your app",
    text: "Enter the name, short name, start URL, scope, display mode and colours. The manifest and the validation update as you type.",
  },
  {
    title: "Upload one square image",
    text: "Choose a PNG, SVG or JPG of at least 512 pixels. The tool resizes it into 192, 512, maskable 512, 180 Apple touch and favicon sizes, plus a multi-size favicon.ico.",
  },
  {
    title: "Check the maskable safe zone",
    text: "Adjust the padding slider and compare the circle, squircle and rounded-square previews and the splash screen so nothing important is cropped.",
  },
  {
    title: "Download the pack",
    text: "Copy manifest.webmanifest and the head tags, or download everything as one ZIP. Paste an existing manifest in the second tab to validate installability.",
  },
];

const FAQS: Faq[] = [
  {
    q: "What icon sizes does a PWA need?",
    a: "Chrome requires a 192x192 and a 512x512 PNG icon in the manifest to offer installation. Add a maskable 512x512 icon for Android, a 180x180 apple-touch-icon for iOS, and 32x32 and 16x16 favicons or a favicon.ico for browser tabs. This generator creates all of them from one image.",
  },
  {
    q: "What is a maskable icon?",
    a: "A maskable icon is designed to be cropped into different shapes by the operating system, such as a circle or a rounded square. The artwork must sit inside the central safe zone, a circle covering about 80% of the image, and the background must fill the whole canvas. Mark it with purpose \"maskable\" and keep it separate from your regular icons.",
  },
  {
    q: "Is manifest.json or manifest.webmanifest correct?",
    a: "Both work, because browsers read whatever file the link rel=\"manifest\" tag points to. The recommended name is manifest.webmanifest, and servers should send it as application/manifest+json. If your host does not know that extension, add the MIME type or use manifest.json.",
  },
  {
    q: "Why is my PWA not installable?",
    a: "The usual causes are a missing 192 or 512 pixel icon, no name, a start_url outside the scope, a display mode of browser, a page not served over HTTPS, or no registered service worker on browsers that still need one. Paste your manifest in the validator tab to find manifest problems quickly.",
  },
  {
    q: "Do iOS devices use the web manifest?",
    a: "Safari reads some manifest fields such as the name and display mode when adding a site to the home screen, but it still relies on apple-touch-icon links for the icon and on apple-mobile-web-app meta tags for some behaviour. Provide both the manifest and the Apple tags, which this tool generates together.",
  },
];

const ABOUT = (
  <>
    <h2>Installability criteria</h2>
    <p>
      A web app manifest is a JSON file that tells the browser how your site should look and behave when installed on a phone or
      desktop. To be offered for installation, Chromium-based browsers need a name, a start URL inside the scope, a display mode other
      than browser, and PNG icons of 192 and 512 pixels, and the site must be served over HTTPS. The validator checks these rules and
      the format of every field, and it also reports recommendations such as an id, description, screenshots and a maskable icon.
    </p>
    <h3>Maskable icons and the safe zone</h3>
    <p>
      Android adapts icons to each device&apos;s shape. A maskable icon provides a full-bleed square that the system crops with a
      circle, squircle or rounded square. Keep logos and text inside the central circle, which is about 80% of the width, and fill the
      background to the edges. The padding slider adds that margin for you and the preview shows the safe zone and the common mask
      shapes. Transparent artwork is filled with your background colour because maskable icons cannot be transparent.
    </p>
    <h3>iOS specifics</h3>
    <p>
      iOS uses a 180 by 180 pixel <code>apple-touch-icon</code> link and ignores transparency by filling it with black, so the
      generated Apple icon uses your background colour. The generated head tags include the manifest link, theme colour, favicons and
      Apple title and capability meta tags, so one paste covers every platform.
    </p>
    <h3>Everything in one ZIP, nothing uploaded</h3>
    <p>
      Images are resized with the canvas in your browser, the favicon.ico is assembled locally from PNG data, and the ZIP is built on
      your device. Optional sections let you add shortcuts, screenshots for the richer install dialog, a share target and protocol
      handlers. Pair the result with the meta tag generator to finish the head of your page.
    </p>
  </>
);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG} steps={STEPS} faqs={FAQS} about={ABOUT}>
      <Tool />
    </ToolPage>
  );
}
