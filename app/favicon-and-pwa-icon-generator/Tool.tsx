"use client";

import { useEffect, useMemo, useState } from "react";
import { Tabs } from "#shared/ui";
import { downloadBlob, formatBytes } from "#shared/core";
import {
  buildManifest,
  buildManifestTags,
  DEFAULT_MANIFEST,
  DISPLAY_MODES,
  encodeIco,
  fitRect,
  ICO_SIZES,
  ICON_SPECS,
  maskablePadding,
  ORIENTATIONS,
  svgWithDimensions,
  toHexColor,
  validateManifest,
  type ManifestFields,
} from "../../lib/metadesk/manifest";
import { jsonErrorLocation } from "../../lib/metadesk/schema";
import type { Issue } from "../../lib/metadesk/util";
import { useToolState } from "../_components/metadesk/hooks";
import { ColorField } from "../_components/metadesk/ColorField";
import { Check, Group, Issues, OutputBlock, RepeatList, SelectInput, Segment, ShareStateButton, TextInput } from "../_components/metadesk/Ui";

interface Source {
  url: string;
  w: number;
  h: number;
  name: string;
  bytes: number;
  transparent: boolean;
}

interface GenIcon {
  file: string;
  size: number;
  label: string;
  purpose: string;
  blob: Blob;
  url: string;
}

interface Generated {
  icons: GenIcon[];
  ico: Blob | null;
}

const MAX_BYTES = 10 * 1024 * 1024;

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("The browser could not read that image."));
    img.src = url;
  });
}

function canvasBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not encode PNG."))), "image/png"));
}

async function renderIcon(
  img: HTMLImageElement,
  src: Source,
  size: number,
  o: { mode: "contain" | "cover"; padPct: number; bg: string | null },
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser.");
  if (o.bg) {
    ctx.fillStyle = o.bg;
    ctx.fillRect(0, 0, size, size);
  }
  const { padding, inner } = maskablePadding(size, o.padPct);
  const r = fitRect(src.w, src.h, size, o.mode, o.padPct);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.save();
  ctx.beginPath();
  ctx.rect(padding, padding, inner, inner);
  ctx.clip();
  ctx.drawImage(img, r.dx, r.dy, r.dw, r.dh);
  ctx.restore();
  return canvasBlob(canvas);
}

function hasTransparency(img: HTMLImageElement): boolean {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return false;
  ctx.drawImage(img, 0, 0, 32, 32);
  const d = ctx.getImageData(0, 0, 32, 32).data;
  for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true;
  return false;
}

function IconStudio({ f }: { f: ManifestFields }) {
  const [source, setSource] = useState<Source | null>(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"contain" | "cover">("contain");
  const [anyPad, setAnyPad] = useState(0);
  const [maskPad, setMaskPad] = useState(10);
  const [gen, setGen] = useState<Generated>({ icons: [], ico: null });
  const [busy, setBusy] = useState(false);

  const bgHex = toHexColor(f.backgroundColor) ?? "#ffffff";

  useEffect(
    () => () => {
      if (source) URL.revokeObjectURL(source.url);
    },
    [source],
  );

  useEffect(() => {
    if (!source) return;
    let live = true;
    const urls: string[] = [];
    (async () => {
      setBusy(true);
      const img = await loadImage(source.url);
      const icons: GenIcon[] = [];
      for (const spec of ICON_SPECS) {
        const maskable = spec.purpose === "maskable";
        const opaque = maskable || spec.file.startsWith("apple");
        const blob = await renderIcon(img, source, spec.size, { mode, padPct: maskable ? maskPad : anyPad, bg: opaque ? bgHex : null });
        const url = URL.createObjectURL(blob);
        urls.push(url);
        icons.push({ file: spec.file, size: spec.size, label: spec.label, purpose: spec.purpose, blob, url });
      }
      const icoParts: { size: number; data: Uint8Array }[] = [];
      for (const s of ICO_SIZES) {
        const b = await renderIcon(img, source, s, { mode, padPct: anyPad, bg: null });
        icoParts.push({ size: s, data: new Uint8Array(await b.arrayBuffer()) });
      }
      const ico = new Blob([encodeIco(icoParts) as BlobPart], { type: "image/x-icon" });
      return { icons, ico };
    })()
      .then((g) => {
        if (!live) return;
        setGen(g);
        setBusy(false);
      })
      .catch((e: unknown) => {
        if (!live) return;
        setError(e instanceof Error ? e.message : "Could not generate icons.");
        setBusy(false);
      });
    return () => {
      live = false;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
     
  }, [source, mode, anyPad, maskPad, bgHex]);

  const onFile = async (file: File | undefined) => {
    setError("");
    if (!file) return;
    if (!/^image\/(png|jpeg|svg\+xml|webp|gif)$/.test(file.type) && !/\.(png|jpe?g|svg|webp|gif)$/i.test(file.name)) {
      setError("Choose a PNG, SVG, JPG, WebP or GIF image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`That file is ${formatBytes(file.size)}. Use an image under ${formatBytes(MAX_BYTES)}.`);
      return;
    }
    try {
      let blob: Blob = file;
      let w = 0;
      let h = 0;
      if (/svg/i.test(file.type) || /\.svg$/i.test(file.name)) {
        const fixed = svgWithDimensions(await file.text());
        blob = new Blob([fixed.text], { type: "image/svg+xml" });
        w = fixed.w;
        h = fixed.h;
      }
      const url = URL.createObjectURL(blob);
      const img = await loadImage(url);
      if (!w) {
        w = img.naturalWidth;
        h = img.naturalHeight;
      }
      if (w < 512 || h < 512) setError(`The image is ${w}x${h}px. Use at least 512x512 (or an SVG) for sharp icons.`);
      setSource({ url, w, h, name: file.name, bytes: file.size, transparent: hasTransparency(img) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read that image.");
    }
  };

  const nonSquare = source && Math.abs(source.w - source.h) > 1;
  const maskIcon = gen.icons.find((i) => i.purpose === "maskable");
  const anyIcon = gen.icons.find((i) => i.file === "icon-512.png");
  const shown = source ? gen : { icons: [], ico: null };

  return (
    <section className="st-col" aria-labelledby="st-icons-h">
      <h2 id="st-icons-h" className="st-h">Icon generator</h2>
      <div className="st-row">
        <label className="tk-btn">
          Choose a square image
          <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp,image/gif,.svg" className="tk-sr-only" onChange={(e) => void onFile(e.target.files?.[0])} />
        </label>
        {source && (
          <span className="st-note" role="status">
            {source.name}: {source.w} × {source.h}px, {formatBytes(source.bytes)}
          </span>
        )}
        {source && (
          <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => { setSource(null); setGen({ icons: [], ico: null }); }}>
            Remove image
          </button>
        )}
      </div>
      <p className="st-note">Your image never leaves this page. Icons are resized with your browser&apos;s canvas.</p>
      {error && <p className="tk-error" role="alert">{error}</p>}
      {source && (
        <>
          <div className="st-row">
            {nonSquare && (
              <div>
                <p className="st-pickers-label">Non-square image</p>
                <Segment label="Fit mode" value={mode} options={[{ value: "contain", label: "Pad (fit inside)" }, { value: "cover", label: "Crop (fill)" }]} onChange={setMode} />
              </div>
            )}
          </div>
          <div className="st-group-body is-2" style={{ padding: 0 }}>
            <label className="tk-field">
              <span className="tk-field-label">Padding for standard icons: {anyPad}%</span>
              <span className="tk-field-control">
                <input type="range" min={0} max={30} value={anyPad} onChange={(e) => setAnyPad(Number(e.target.value))} />
              </span>
            </label>
            <label className="tk-field">
              <span className="tk-field-label">Maskable padding: {maskPad}%</span>
              <span className="tk-field-control">
                <input type="range" min={0} max={40} value={maskPad} onChange={(e) => setMaskPad(Number(e.target.value))} />
              </span>
              <span className="tk-field-hint">10% keeps your artwork inside the safe circle Android may crop to.</span>
            </label>
          </div>
          {source.transparent && <p className="st-note">The image has a transparent background. Maskable and iOS icons are filled with your background colour ({bgHex}) because they cannot be transparent.</p>}
          {busy && <p className="st-note" role="status">Generating icons…</p>}
          <div className="st-icon-grid">
            {shown.icons.map((i) => (
              <div className="st-icon-cell" key={i.file}>
                { }
                <img src={i.url} alt={`${i.label} icon preview`} width={Math.min(i.size, 96)} height={Math.min(i.size, 96)} />
                <span>{i.file}</span>
                <span>{i.size}×{i.size} · {formatBytes(i.blob.size)}</span>
                <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => downloadBlob(i.blob, i.file)}>Download</button>
              </div>
            ))}
            {shown.ico && (
              <div className="st-icon-cell">
                <span>favicon.ico</span>
                <span>{ICO_SIZES.join(", ")} px · {formatBytes(shown.ico.size)}</span>
                <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => shown.ico && downloadBlob(shown.ico, "favicon.ico")}>Download</button>
              </div>
            )}
          </div>

          <h3 className="st-h">Install card preview</h3>
          <div className="st-mask-row">
            {maskIcon && (
              <figure style={{ margin: 0 }}>
                <div className="st-maskable-frame">
                  { }
                  <img src={maskIcon.url} alt="Maskable icon with safe zone circle" />
                </div>
                <figcaption className="st-note">Maskable safe zone (dashed)</figcaption>
              </figure>
            )}
            {(["circle", "squircle", "rounded"] as const).map((shape) => (
              <figure key={shape} style={{ margin: 0 }}>
                <div className={`st-mask is-${shape}`}>
                  { }
                  {maskIcon && <img src={maskIcon.url} alt={`Home screen icon, ${shape} mask`} />}
                </div>
                <figcaption className="st-note">{shape}</figcaption>
              </figure>
            ))}
            {anyIcon && (
              <figure style={{ margin: 0 }}>
                <div className="st-splash" style={{ background: toHexColor(f.backgroundColor) ?? undefined, color: undefined }}>
                  { }
                  <img src={anyIcon.url} alt="Splash screen icon" />
                  <span>{f.name || "App name"}</span>
                </div>
                <figcaption className="st-note">Android splash screen</figcaption>
              </figure>
            )}
          </div>
        </>
      )}
      <ZipButton f={f} gen={shown} />
    </section>
  );
}

function ZipButton({ f, gen }: { f: ManifestFields; gen: Generated }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const onZip = async () => {
    setBusy(true);
    setMsg("");
    try {
      const { zipBlobs } = await import("#shared/core");
      const folder = f.iconPath.trim().replace(/^\/+|\/+$/g, "");
      const files: { name: string; blob: Blob }[] = [
        { name: "manifest.webmanifest", blob: new Blob([JSON.stringify(buildManifest(f), null, 2) + "\n"], { type: "application/manifest+json" }) },
        { name: "head-tags.html", blob: new Blob([buildManifestTags(f) + "\n"], { type: "text/html" }) },
        ...gen.icons.map((i) => ({ name: folder ? `${folder}/${i.file}` : i.file, blob: i.blob })),
      ];
      if (gen.ico) files.push({ name: "favicon.ico", blob: gen.ico });
      downloadBlob(await zipBlobs(files, 0), "pwa-manifest-pack.zip");
      setMsg(gen.icons.length ? "ZIP downloaded." : "ZIP downloaded without icons. Add an image above to include them.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not build the ZIP.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="st-row">
      <button type="button" className="tk-btn" onClick={() => void onZip()} disabled={busy}>
        {busy ? "Building ZIP…" : "Download everything (ZIP)"}
      </button>
      {msg && <span className="st-note" role="status">{msg}</span>}
    </div>
  );
}

function Generator() {
  const [f, patch, reset] = useToolState<ManifestFields>("seo-tags:manifest", DEFAULT_MANIFEST);
  const set = <K extends keyof ManifestFields>(k: K, v: ManifestFields[K]) => patch({ [k]: v } as Partial<ManifestFields>);
  const manifest = useMemo(() => buildManifest(f), [f]);
  const json = JSON.stringify(manifest, null, 2);
  const tags = buildManifestTags(f);
  const issues = useMemo(() => validateManifest(manifest), [manifest]);
  const shortLen = Array.from(f.shortName).length;

  return (
    <div className="st-col">
      <div className="st-split">
        <div className="st-col">
          <Group title="Identity" open>
            <TextInput label="Name" value={f.name} onChange={(v) => set("name", v)} />
            <TextInput label="Short name" value={f.shortName} onChange={(v) => set("shortName", v)} hint={`${shortLen} characters. Keep to 12 or fewer so it fits under the icon.`} invalid={shortLen > 12} />
            <div className="st-span">
              <TextInput label="Description" value={f.description} onChange={(v) => set("description", v)} multiline rows={2} />
            </div>
            <TextInput label="Start URL" value={f.startUrl} onChange={(v) => set("startUrl", v)} dir="ltr" placeholder="/" />
            <TextInput label="Scope" value={f.scope} onChange={(v) => set("scope", v)} dir="ltr" placeholder="/" />
            <TextInput label="id" value={f.id} onChange={(v) => set("id", v)} dir="ltr" placeholder="/" hint="Stable identity of the app." />
            <TextInput label="Categories" value={f.categories} onChange={(v) => set("categories", v)} placeholder="productivity, utilities" />
          </Group>
          <Group title="Display and colours" open>
            <SelectInput label="Display" value={f.display} onChange={(v) => set("display", v)} options={DISPLAY_MODES.map((d) => ({ value: d, label: d }))} />
            <SelectInput label="Orientation" value={f.orientation} onChange={(v) => set("orientation", v)} options={[{ value: "", label: "Not set" }, ...ORIENTATIONS.map((o) => ({ value: o, label: o }))]} />
            <div className="st-span">
              <TextInput label="display_override (comma separated, in priority order)" value={f.displayOverride} onChange={(v) => set("displayOverride", v)} dir="ltr" placeholder="window-controls-overlay, standalone" />
            </div>
            <ColorField label="Theme colour" value={f.themeColor} onChange={(v) => set("themeColor", v)} fallback="#0b5fff" />
            <ColorField label="Background colour" value={f.backgroundColor} onChange={(v) => set("backgroundColor", v)} fallback="#ffffff" />
            <TextInput label="Language" value={f.lang} onChange={(v) => set("lang", v)} dir="ltr" placeholder="en" />
            <SelectInput label="Text direction" value={f.dir} onChange={(v) => set("dir", v)} options={[{ value: "", label: "Not set" }, { value: "ltr", label: "ltr" }, { value: "rtl", label: "rtl (Urdu, Arabic)" }, { value: "auto", label: "auto" }]} />
            <TextInput label="Icon folder (where you will host the icons)" value={f.iconPath} onChange={(v) => set("iconPath", v)} dir="ltr" placeholder="/icons/" />
            <Check label="List the generated icons in the manifest" checked={f.includeIcons} onChange={(v) => set("includeIcons", v)} />
          </Group>
          <Group title="Shortcuts, screenshots, share target, protocol handlers" cols2={false}>
            <RepeatList
              label="Shortcuts (long-press menu)"
              itemLabel="Shortcut"
              items={f.shortcuts}
              onChange={(v) => set("shortcuts", v)}
              fields={[
                { key: "name", label: "Name" },
                { key: "short_name", label: "Short name (optional)" },
                { key: "url", label: "URL", placeholder: "/new" },
                { key: "description", label: "Description (optional)" },
              ]}
            />
            <RepeatList
              label="Screenshots"
              itemLabel="Screenshot"
              items={f.screenshots}
              onChange={(v) => set("screenshots", v)}
              fields={[
                { key: "src", label: "Image URL", placeholder: "/screenshots/wide.png" },
                { key: "sizes", label: "Size", placeholder: "1280x720" },
                { key: "type", label: "MIME type", placeholder: "image/png" },
                { key: "form_factor", label: "Form factor", options: [{ value: "", label: "Not set" }, { value: "wide", label: "wide (desktop)" }, { value: "narrow", label: "narrow (mobile)" }] },
                { key: "label", label: "Label (optional)" },
              ]}
            />
            <Check label="Enable share target (receive shares from other apps)" checked={f.shareEnabled} onChange={(v) => set("shareEnabled", v)} />
            {f.shareEnabled && (
              <div className="st-group-body is-2" style={{ padding: 0 }}>
                <TextInput label="Share action URL" value={f.shareAction} onChange={(v) => set("shareAction", v)} dir="ltr" />
                <SelectInput label="Method" value={f.shareMethod} onChange={(v) => set("shareMethod", v)} options={[{ value: "GET", label: "GET" }, { value: "POST", label: "POST" }]} />
                <TextInput label="Title parameter" value={f.shareTitle} onChange={(v) => set("shareTitle", v)} dir="ltr" />
                <TextInput label="Text parameter" value={f.shareText} onChange={(v) => set("shareText", v)} dir="ltr" />
                <TextInput label="URL parameter" value={f.shareUrl} onChange={(v) => set("shareUrl", v)} dir="ltr" />
              </div>
            )}
            <RepeatList
              label="Protocol handlers"
              itemLabel="Handler"
              items={f.handlers}
              onChange={(v) => set("handlers", v)}
              fields={[
                { key: "protocol", label: "Protocol", placeholder: "web+myapp" },
                { key: "url", label: "URL template (must contain %s)", placeholder: "/open?link=%s" },
              ]}
            />
          </Group>
          <div className="st-btn-row">
            <ShareStateButton state={f} />
            <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={reset}>Reset</button>
          </div>
        </div>
        <div className="st-col st-sticky">
          <Tabs
            label="Output"
            items={[
              { id: "json", label: "manifest.webmanifest", content: <OutputBlock code={json} language="JSON" fileName="manifest.webmanifest" mime="application/manifest+json" /> },
              { id: "tags", label: "HTML tags", content: <OutputBlock code={tags} language="HTML (head)" fileName="head-tags.html" mime="text/html" /> },
            ]}
          />
          <h3 className="st-h">Installability checks</h3>
          <Issues issues={issues} empty="Meets the installability criteria." />
        </div>
      </div>
      <IconStudio f={f} />
    </div>
  );
}

function ValidateExisting() {
  const [f, patch] = useToolState("seo-tags:manifest-paste", { text: "" });
  const result = useMemo((): { issues: Issue[]; parsed?: unknown } => {
    const t = f.text.trim();
    if (!t) return { issues: [] };
    try {
      const parsed: unknown = JSON.parse(t);
      return { issues: validateManifest(parsed), parsed };
    } catch (e) {
      const message = e instanceof Error ? e.message : "Invalid JSON";
      const loc = jsonErrorLocation(t, message);
      return { issues: [{ level: "error", message: `Invalid JSON at line ${loc.line}, column ${loc.column}: ${message}` }] };
    }
  }, [f.text]);
  return (
    <div className="st-col">
      <TextInput label="Paste an existing manifest.webmanifest" value={f.text} onChange={(v) => patch({ text: v })} multiline rows={14} mono dir="ltr" placeholder={'{ "name": "My App", "start_url": "/", "display": "standalone", "icons": [] }'} hint="Checked in your browser against Chrome's installability criteria." />
      {f.text.trim() ? <Issues issues={result.issues} empty="Meets the installability criteria." /> : <p className="st-note">Paste a manifest to validate it.</p>}
    </div>
  );
}

export function Tool() {
  return (
    <div className="st-tool">
      <Tabs
        label="Mode"
        items={[
          { id: "gen", label: "Generator and icons", content: <Generator /> },
          { id: "validate", label: "Validate existing manifest", content: <ValidateExisting /> },
        ]}
      />
    </div>
  );
}
