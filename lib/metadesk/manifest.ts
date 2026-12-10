import { LIMITS } from "./limits.ts";
import { escapeAttr, splitList, type Issue } from "./util.ts";

export type Item = Record<string, string>;

export interface ManifestFields {
  name: string;
  shortName: string;
  description: string;
  startUrl: string;
  scope: string;
  display: string;
  displayOverride: string;
  orientation: string;
  themeColor: string;
  backgroundColor: string;
  lang: string;
  dir: string;
  id: string;
  categories: string;
  iconPath: string;
  includeIcons: boolean;
  shortcuts: Item[];
  screenshots: Item[];
  shareEnabled: boolean;
  shareAction: string;
  shareMethod: string;
  shareTitle: string;
  shareText: string;
  shareUrl: string;
  handlers: Item[];
}

export const DEFAULT_MANIFEST: ManifestFields = {
  name: "My App",
  shortName: "MyApp",
  description: "",
  startUrl: "/",
  scope: "/",
  display: "standalone",
  displayOverride: "",
  orientation: "",
  themeColor: "#0b5fff",
  backgroundColor: "#ffffff",
  lang: "en",
  dir: "",
  id: "/",
  categories: "",
  iconPath: "/icons/",
  includeIcons: true,
  shortcuts: [],
  screenshots: [],
  shareEnabled: false,
  shareAction: "/share",
  shareMethod: "GET",
  shareTitle: "title",
  shareText: "text",
  shareUrl: "url",
  handlers: [],
};

export const DISPLAY_MODES = ["standalone", "fullscreen", "minimal-ui", "browser"];
export const DISPLAY_OVERRIDES = ["window-controls-overlay", "tabbed", "standalone", "minimal-ui", "fullscreen", "browser"];
export const ORIENTATIONS = ["any", "natural", "landscape", "portrait", "portrait-primary", "portrait-secondary", "landscape-primary", "landscape-secondary"];

const NAMED_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  orange: "#ffa500",
  purple: "#800080",
  gray: "#808080",
  grey: "#808080",
  teal: "#008080",
  navy: "#000080",
  pink: "#ffc0cb",
  silver: "#c0c0c0",
  maroon: "#800000",
  lime: "#00ff00",
  aqua: "#00ffff",
  fuchsia: "#ff00ff",
  olive: "#808000",
  transparent: "#000000",
};

const hex2 = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");

/** Converts hex, rgb(), hsl() or a basic colour name to #rrggbb. Returns null when it cannot be parsed. */
export function toHexColor(input: string): string | null {
  const v = input.trim().toLowerCase();
  if (!v) return null;
  let m = /^#([0-9a-f]{3,4})$/.exec(v);
  if (m) return `#${m[1].slice(0, 3).split("").map((c) => c + c).join("")}`;
  m = /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/.exec(v);
  if (m) return `#${m[1]}`;
  m = /^rgba?\(\s*([\d.]+)(%?)[\s,]+([\d.]+)(%?)[\s,]+([\d.]+)(%?)/.exec(v);
  if (m) {
    const ch = (n: string, pct: string) => (pct ? (Number(n) / 100) * 255 : Number(n));
    return `#${hex2(ch(m[1], m[2]))}${hex2(ch(m[3], m[4]))}${hex2(ch(m[5], m[6]))}`;
  }
  m = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(v);
  if (m) {
    const h = ((Number(m[1]) % 360) + 360) % 360;
    const s = Number(m[2]) / 100;
    const l = Number(m[3]) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return `#${hex2(f(0) * 255)}${hex2(f(8) * 255)}${hex2(f(4) * 255)}`;
  }
  return NAMED_COLORS[v] ?? null;
}

export interface IconSpec {
  file: string;
  size: number;
  purpose: "any" | "maskable";
  /** Listed in the manifest icons array. */
  inManifest: boolean;
  label: string;
}

export const ICON_SPECS: IconSpec[] = [
  { file: "icon-192.png", size: 192, purpose: "any", inManifest: true, label: "192 (Android)" },
  { file: "icon-512.png", size: 512, purpose: "any", inManifest: true, label: "512 (splash, store)" },
  { file: "icon-maskable-512.png", size: 512, purpose: "maskable", inManifest: true, label: "512 maskable" },
  { file: "apple-touch-icon.png", size: 180, purpose: "any", inManifest: false, label: "180 (iOS)" },
  { file: "favicon-32.png", size: 32, purpose: "any", inManifest: false, label: "32 favicon" },
  { file: "favicon-16.png", size: 16, purpose: "any", inManifest: false, label: "16 favicon" },
];

export const ICO_SIZES = [16, 32, 48];

const dirPath = (p: string) => {
  const t = p.trim() || "/";
  return t.endsWith("/") ? t : `${t}/`;
};

/** The manifest object. Empty fields are omitted; colours are output as hex. */
export function buildManifest(f: ManifestFields): Record<string, unknown> {
  const m: Record<string, unknown> = {};
  const put = (k: string, v: unknown) => {
    if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) return;
    m[k] = v;
  };
  put("id", f.id.trim());
  put("name", f.name.trim());
  put("short_name", f.shortName.trim());
  put("description", f.description.trim());
  put("start_url", f.startUrl.trim());
  put("scope", f.scope.trim());
  put("display", f.display);
  put("display_override", splitList(f.displayOverride));
  put("orientation", f.orientation);
  put("theme_color", toHexColor(f.themeColor) ?? "");
  put("background_color", toHexColor(f.backgroundColor) ?? "");
  put("lang", f.lang.trim());
  put("dir", f.dir);
  put("categories", splitList(f.categories).map((c) => c.toLowerCase()));
  if (f.includeIcons) {
    const base = dirPath(f.iconPath);
    put(
      "icons",
      ICON_SPECS.filter((s) => s.inManifest).map((s) => ({ src: `${base}${s.file}`, sizes: `${s.size}x${s.size}`, type: "image/png", purpose: s.purpose })),
    );
  }
  put(
    "shortcuts",
    f.shortcuts
      .filter((s) => s.name?.trim() && s.url?.trim())
      .map((s) => ({ name: s.name.trim(), ...(s.short_name?.trim() ? { short_name: s.short_name.trim() } : {}), ...(s.description?.trim() ? { description: s.description.trim() } : {}), url: s.url.trim() })),
  );
  put(
    "screenshots",
    f.screenshots
      .filter((s) => s.src?.trim())
      .map((s) => ({
        src: s.src.trim(),
        ...(s.sizes?.trim() ? { sizes: s.sizes.trim() } : {}),
        ...(s.type?.trim() ? { type: s.type.trim() } : {}),
        ...(s.form_factor ? { form_factor: s.form_factor } : {}),
        ...(s.label?.trim() ? { label: s.label.trim() } : {}),
      })),
  );
  if (f.shareEnabled && f.shareAction.trim()) {
    const params: Record<string, string> = {};
    if (f.shareTitle.trim()) params.title = f.shareTitle.trim();
    if (f.shareText.trim()) params.text = f.shareText.trim();
    if (f.shareUrl.trim()) params.url = f.shareUrl.trim();
    m.share_target = { action: f.shareAction.trim(), method: f.shareMethod, ...(f.shareMethod === "POST" ? { enctype: "application/x-www-form-urlencoded" } : {}), params };
  }
  put(
    "protocol_handlers",
    f.handlers.filter((h) => h.protocol?.trim() && h.url?.trim()).map((h) => ({ protocol: h.protocol.trim(), url: h.url.trim() })),
  );
  return m;
}

/** Link and meta tags that connect the manifest and icons to a page. */
export function buildManifestTags(f: ManifestFields, file = "manifest.webmanifest"): string {
  const base = dirPath(f.iconPath);
  const lines = [`<link rel="manifest" href="/${escapeAttr(file)}" />`];
  const theme = toHexColor(f.themeColor);
  if (theme) lines.push(`<meta name="theme-color" content="${theme}" />`);
  lines.push(
    `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${escapeAttr(base)}favicon-32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="${escapeAttr(base)}favicon-16.png" />`,
    `<link rel="apple-touch-icon" href="${escapeAttr(base)}apple-touch-icon.png" />`,
  );
  const title = f.shortName.trim() || f.name.trim();
  if (title) lines.push(`<meta name="apple-mobile-web-app-title" content="${escapeAttr(title)}" />`);
  lines.push(`<meta name="mobile-web-app-capable" content="yes" />`);
  return lines.join("\n");
}

function pathMatch(startUrl: string, scope: string): boolean {
  try {
    const base = "https://app.invalid/manifest.webmanifest";
    const s = new URL(scope, base);
    const u = new URL(startUrl, base);
    const prefix = s.pathname.endsWith("/") ? s.pathname : `${s.pathname}/`;
    return u.origin === s.origin && (u.pathname.startsWith(prefix) || u.pathname === s.pathname);
  } catch {
    return false;
  }
}

type Json = Record<string, unknown>;

/** Checks a manifest object against installability criteria and field rules. */
export function validateManifest(input: unknown): Issue[] {
  const out: Issue[] = [];
  const add = (level: Issue["level"], path: string, message: string) => out.push({ level, path, message });
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return [{ level: "error", message: "A manifest must be a JSON object." }];
  }
  const m = input as Json;
  const s = (k: string) => (typeof m[k] === "string" ? (m[k] as string) : "");
  if (!s("name") && !s("short_name")) add("error", "name", "Add a name or short_name: browsers need one to offer installation.");
  else if (!s("name")) add("warn", "name", "Add a full name as well as short_name.");
  if (s("short_name") && Array.from(s("short_name")).length > LIMITS.manifest.shortNameMax) add("warn", "short_name", `short_name is longer than ${LIMITS.manifest.shortNameMax} characters and may be truncated under the home-screen icon.`);
  if (!s("start_url")) add("error", "start_url", "Add a start_url so the installed app knows what to open.");
  else if (s("scope") && !pathMatch(s("start_url"), s("scope"))) add("error", "start_url", "start_url is outside the scope. It must be inside scope for the app to be installable.");
  const display = s("display");
  if (!display) add("warn", "display", 'No display mode: the default is "browser", which is not installable. Use "standalone".');
  else if (!DISPLAY_MODES.includes(display)) add("error", "display", `Unknown display mode "${display}".`);
  else if (display === "browser") add("error", "display", 'Display "browser" is not installable; use "standalone", "fullscreen" or "minimal-ui".');
  if (Array.isArray(m.display_override)) for (const d of m.display_override) if (typeof d !== "string" || !DISPLAY_OVERRIDES.includes(d)) add("error", "display_override", `Unknown display_override value "${String(d)}".`);
  if (m.orientation !== undefined && !ORIENTATIONS.includes(String(m.orientation))) add("error", "orientation", `Unknown orientation "${String(m.orientation)}".`);
  if (m.dir !== undefined && !["ltr", "rtl", "auto"].includes(String(m.dir))) add("error", "dir", 'dir must be "ltr", "rtl" or "auto".');
  for (const k of ["theme_color", "background_color"]) {
    if (m[k] !== undefined && !toHexColor(String(m[k]))) add("warn", k, `${k} "${String(m[k])}" is not a recognisable colour.`);
    else if (m[k] !== undefined && !/^#[0-9a-f]{6}$/i.test(String(m[k]))) add("info", k, `${k} works best as a 6-digit hex value such as #0b5fff.`);
  }
  if (!m.theme_color) add("info", "theme_color", "Add theme_color to tint the browser UI.");
  if (!m.background_color) add("info", "background_color", "Add background_color to avoid a white flash on the splash screen.");
  const icons = Array.isArray(m.icons) ? (m.icons as Json[]) : [];
  if (!icons.length) add("error", "icons", "No icons. Chrome needs a 192x192 and a 512x512 icon to offer installation.");
  else {
    const sizes = icons.flatMap((i) => String(i?.sizes ?? "").split(/\s+/));
    const has = (n: number) => sizes.includes(`${n}x${n}`) || sizes.includes("any");
    if (!has(192)) add("error", "icons", "Missing a 192x192 icon.");
    if (!has(512)) add("error", "icons", "Missing a 512x512 icon.");
    if (!icons.some((i) => String(i?.purpose ?? "").split(/\s+/).includes("maskable"))) add("warn", "icons", "No maskable icon. Android will place a regular icon on a white circle or square.");
    icons.forEach((i, n) => {
      if (!i?.src) add("error", `icons[${n}].src`, `Icon ${n + 1} has no src.`);
      if (!i?.sizes && !String(i?.src ?? "").endsWith(".svg")) add("warn", `icons[${n}].sizes`, `Icon ${n + 1} has no sizes.`);
      if (i?.purpose && /any\s+maskable|maskable\s+any/.test(String(i.purpose))) add("warn", `icons[${n}].purpose`, `Icon ${n + 1} combines "any maskable". Use separate icons for each purpose.`);
    });
  }
  if (!s("id")) add("info", "id", 'Add an "id" so the app identity stays stable if start_url changes.');
  if (!s("description")) add("info", "description", "Add a description; it is shown in the install dialog.");
  if (m.prefer_related_applications === true) add("warn", "prefer_related_applications", "prefer_related_applications is true: browsers will suggest the native app instead of installing the PWA.");
  const shots = Array.isArray(m.screenshots) ? (m.screenshots as Json[]) : [];
  if (!shots.length) add("info", "screenshots", "Add screenshots to get the richer install dialog on Chrome for Android and desktop.");
  else if (!shots.some((x) => x?.form_factor === "wide") || !shots.some((x) => x?.form_factor === "narrow")) add("info", "screenshots", "Add both a wide and a narrow screenshot for desktop and mobile install dialogs.");
  if (Array.isArray(m.shortcuts)) (m.shortcuts as Json[]).forEach((sc, i) => { if (!sc?.name || !sc?.url) add("error", `shortcuts[${i}]`, `Shortcut ${i + 1} needs a name and a url.`); });
  if (Array.isArray(m.protocol_handlers)) (m.protocol_handlers as Json[]).forEach((p, i) => { if (!String(p?.url ?? "").includes("%s")) add("error", `protocol_handlers[${i}].url`, `Protocol handler ${i + 1} url must contain %s.`); });
  if (m.share_target && typeof m.share_target === "object" && !(m.share_target as Json).action) add("error", "share_target.action", "share_target needs an action URL.");
  return out;
}

/** Builds a multi-size .ico file from PNG data (PNG-in-ICO, supported by all current browsers). */
export function encodeIco(images: { size: number; data: Uint8Array }[]): Uint8Array {
  const sorted = [...images].sort((a, b) => a.size - b.size);
  const headerSize = 6 + 16 * sorted.length;
  const total = headerSize + sorted.reduce((n, i) => n + i.data.length, 0);
  const out = new Uint8Array(total);
  const dv = new DataView(out.buffer);
  dv.setUint16(0, 0, true);
  dv.setUint16(2, 1, true);
  dv.setUint16(4, sorted.length, true);
  let offset = headerSize;
  sorted.forEach((img, i) => {
    const at = 6 + i * 16;
    out[at] = img.size >= 256 ? 0 : img.size;
    out[at + 1] = img.size >= 256 ? 0 : img.size;
    out[at + 2] = 0;
    out[at + 3] = 0;
    dv.setUint16(at + 4, 1, true);
    dv.setUint16(at + 6, 32, true);
    dv.setUint32(at + 8, img.data.length, true);
    dv.setUint32(at + 12, offset, true);
    out.set(img.data, offset);
    offset += img.data.length;
  });
  return out;
}

/** Content box for a maskable icon: `pct` percent of padding on each side (10% keeps content inside the 80% safe circle). */
export function maskablePadding(size: number, pct: number): { padding: number; inner: number } {
  const p = Math.max(0, Math.min(40, pct));
  const padding = Math.round((size * p) / 100);
  return { padding, inner: size - padding * 2 };
}

export interface DrawRect {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

/** Where to draw a source image inside a square icon: contain (pad) or cover (crop), inside `padPct` padding. */
export function fitRect(srcW: number, srcH: number, size: number, mode: "contain" | "cover", padPct = 0): DrawRect {
  const { padding, inner } = maskablePadding(size, padPct);
  const scale = mode === "contain" ? Math.min(inner / srcW, inner / srcH) : Math.max(inner / srcW, inner / srcH);
  const dw = srcW * scale;
  const dh = srcH * scale;
  return { dx: padding + (inner - dw) / 2, dy: padding + (inner - dh) / 2, dw, dh };
}

/** Makes sure an SVG has numeric width and height (from viewBox if needed) so browsers can rasterise it. */
export function svgWithDimensions(svg: string, fallback = 512): { text: string; w: number; h: number } {
  const open = /<svg\b[^>]*>/i.exec(svg);
  if (!open) return { text: svg, w: fallback, h: fallback };
  const tag = open[0];
  const attr = (name: string) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i").exec(tag);
  const numeric = (m: RegExpExecArray | null) => {
    const v = m ? (m[1] ?? m[2]) : "";
    return /^\s*[\d.]+(px)?\s*$/.test(v) ? parseFloat(v) : 0;
  };
  let w = numeric(attr("width"));
  let h = numeric(attr("height"));
  const vb = attr("viewBox");
  const box = vb ? (vb[1] ?? vb[2]).trim().split(/[\s,]+/).map(Number) : [];
  const vw = box.length === 4 && box[2] > 0 ? box[2] : 0;
  const vh = box.length === 4 && box[3] > 0 ? box[3] : 0;
  if (!w && !h) {
    w = vw || fallback;
    h = vh || fallback;
  } else if (!w) w = vh && vw ? (h * vw) / vh : h;
  else if (!h) h = vh && vw ? (w * vh) / vw : w;
  let next = tag.replace(/\s(width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, "");
  next = next.replace(/<svg\b/i, `<svg width="${w}" height="${h}"`);
  return { text: svg.replace(tag, next), w, h };
}
