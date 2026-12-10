import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildManifest,
  buildManifestTags,
  DEFAULT_MANIFEST,
  encodeIco,
  fitRect,
  maskablePadding,
  svgWithDimensions,
  toHexColor,
  validateManifest,
} from "./manifest.ts";

const msgs = (m: unknown) => validateManifest(m).map((i) => `${i.level}:${i.message}`).join("\n");

test("toHexColor", () => {
  assert.equal(toHexColor("#FFF"), "#ffffff");
  assert.equal(toHexColor("#0B5FFF"), "#0b5fff");
  assert.equal(toHexColor("#0b5fff80"), "#0b5fff");
  assert.equal(toHexColor("rgb(11, 95, 255)"), "#0b5fff");
  assert.equal(toHexColor("rgba(255,0,0,0.5)"), "#ff0000");
  assert.equal(toHexColor("hsl(0, 100%, 50%)"), "#ff0000");
  assert.equal(toHexColor("navy"), "#000080");
  assert.equal(toHexColor("not-a-colour"), null);
  assert.equal(toHexColor(""), null);
});

test("buildManifest omits empty fields and outputs hex", () => {
  const m = buildManifest({ ...DEFAULT_MANIFEST, themeColor: "rgb(11,95,255)", categories: "Productivity, Tools", displayOverride: "window-controls-overlay, standalone" });
  assert.equal(m.theme_color, "#0b5fff");
  assert.deepEqual(m.categories, ["productivity", "tools"]);
  assert.deepEqual(m.display_override, ["window-controls-overlay", "standalone"]);
  assert.equal(m.description, undefined);
  assert.equal(m.orientation, undefined);
  assert.equal(m.share_target, undefined);
  const icons = m.icons as { src: string; purpose: string; sizes: string }[];
  assert.equal(icons.length, 3);
  assert.equal(icons[2].purpose, "maskable");
  assert.equal(icons[0].src, "/icons/icon-192.png");
});

test("buildManifest shortcuts, screenshots, share target, handlers", () => {
  const m = buildManifest({
    ...DEFAULT_MANIFEST,
    includeIcons: false,
    shortcuts: [{ name: "New", url: "/new", short_name: "", description: "" }, { name: "", url: "" }],
    screenshots: [{ src: "/s.png", sizes: "1280x720", type: "image/png", form_factor: "wide", label: "" }],
    shareEnabled: true,
    shareMethod: "POST",
    handlers: [{ protocol: "web+app", url: "/open?u=%s" }],
  });
  assert.equal(m.icons, undefined);
  assert.deepEqual(m.shortcuts, [{ name: "New", url: "/new" }]);
  assert.deepEqual(m.screenshots, [{ src: "/s.png", sizes: "1280x720", type: "image/png", form_factor: "wide" }]);
  assert.equal((m.share_target as Record<string, unknown>).enctype, "application/x-www-form-urlencoded");
  assert.deepEqual(m.protocol_handlers, [{ protocol: "web+app", url: "/open?u=%s" }]);
});

test("buildManifestTags", () => {
  const t = buildManifestTags({ ...DEFAULT_MANIFEST, name: 'A "B"', shortName: "" });
  assert.ok(t.includes('<link rel="manifest" href="/manifest.webmanifest" />'));
  assert.ok(t.includes('<meta name="theme-color" content="#0b5fff" />'));
  assert.ok(t.includes('href="/icons/apple-touch-icon.png"'));
  assert.ok(t.includes("A &quot;B&quot;"));
});

test("validateManifest on the generated manifest has no errors", () => {
  const issues = validateManifest(buildManifest(DEFAULT_MANIFEST));
  assert.deepEqual(issues.filter((i) => i.level === "error"), []);
});

test("validateManifest installability rules", () => {
  const out = msgs({ short_name: "ThisNameIsTooLong", display: "browser", start_url: "/other/", scope: "/app/", icons: [{ src: "a.png", sizes: "192x192", purpose: "any maskable" }], orientation: "diagonal", dir: "up" });
  assert.match(out, /error:Display "browser" is not installable/);
  assert.match(out, /error:start_url is outside the scope/);
  assert.match(out, /error:Missing a 512x512 icon/);
  assert.match(out, /warn:short_name is longer than 12/);
  assert.match(out, /warn:Icon 1 combines "any maskable"/);
  assert.match(out, /error:Unknown orientation/);
  assert.match(out, /error:dir must be/);
  assert.match(msgs({}), /error:Add a name/);
  assert.match(msgs({ name: "x" }), /error:No icons/);
  assert.match(msgs([]), /must be a JSON object/);
  assert.match(msgs({ name: "x", start_url: "/", display: "standalone", icons: [{ src: "a", sizes: "192x192 512x512" }], protocol_handlers: [{ protocol: "web+x", url: "/x" }] }), /must contain %s/);
});

test("validateManifest start_url inside scope passes", () => {
  const out = msgs({ name: "x", start_url: "/app/home", scope: "/app/", display: "standalone", icons: [{ src: "a", sizes: "192x192" }, { src: "b", sizes: "512x512", purpose: "maskable" }] });
  assert.ok(!/outside the scope/.test(out));
});

test("encodeIco writes a valid container", () => {
  const a = new Uint8Array([1, 2, 3]);
  const b = new Uint8Array([4, 5, 6, 7]);
  const ico = encodeIco([{ size: 32, data: b }, { size: 16, data: a }]);
  assert.deepEqual([...ico.slice(0, 6)], [0, 0, 1, 0, 2, 0]);
  assert.equal(ico[6], 16);
  assert.equal(ico[22], 32);
  const dv = new DataView(ico.buffer);
  assert.equal(dv.getUint32(6 + 8, true), 3);
  assert.equal(dv.getUint32(6 + 12, true), 38);
  assert.equal(dv.getUint32(22 + 12, true), 41);
  assert.equal(ico.length, 38 + 3 + 4);
  assert.deepEqual([...ico.slice(38)], [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(encodeIco([{ size: 256, data: a }])[6], 0);
});

test("maskablePadding and fitRect", () => {
  assert.deepEqual(maskablePadding(512, 10), { padding: 51, inner: 410 });
  assert.deepEqual(maskablePadding(512, 99), { padding: 205, inner: 102 });
  assert.deepEqual(maskablePadding(100, -5), { padding: 0, inner: 100 });
  assert.deepEqual(fitRect(200, 100, 100, "contain"), { dx: 0, dy: 25, dw: 100, dh: 50 });
  assert.deepEqual(fitRect(200, 100, 100, "cover"), { dx: -50, dy: 0, dw: 200, dh: 100 });
  assert.deepEqual(fitRect(100, 100, 100, "contain", 10), { dx: 10, dy: 10, dw: 80, dh: 80 });
});

test("svgWithDimensions uses viewBox when size is missing", () => {
  const a = svgWithDimensions('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 12"><path d="M0 0"/></svg>');
  assert.equal(a.w, 24);
  assert.equal(a.h, 12);
  assert.ok(/<svg width="24" height="12"/.test(a.text));
  const b = svgWithDimensions('<svg width="100%" height="100%" viewBox="0 0 10 10"></svg>');
  assert.equal(b.w, 10);
  assert.ok(!/100%/.test(b.text));
  const c = svgWithDimensions('<svg width="64px" viewBox="0 0 10 20"></svg>');
  assert.equal(c.w, 64);
  assert.equal(c.h, 128);
  assert.equal(svgWithDimensions("<div></div>").w, 512);
  assert.equal(svgWithDimensions("<svg></svg>").h, 512);
});
