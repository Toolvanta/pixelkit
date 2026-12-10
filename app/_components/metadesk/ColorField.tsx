"use client";

import { useId } from "react";
import { toHexColor } from "../../../lib/metadesk/manifest";

/** Text input for any CSS colour with a native colour picker alongside. */
export function ColorField({ label, value, onChange, fallback }: { label: string; value: string; onChange: (v: string) => void; fallback: string }) {
  const id = useId();
  const hex = toHexColor(value) ?? fallback;
  return (
    <div className="tk-field">
      <label htmlFor={id} className="tk-field-label">
        {label}
      </label>
      <span className="tk-field-control">
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} dir="ltr" autoComplete="off" spellCheck={false} aria-invalid={value.trim() !== "" && !toHexColor(value) ? true : undefined} />
        <input type="color" aria-label={`${label} picker`} value={hex} onChange={(e) => onChange(e.target.value)} />
      </span>
      <span className="tk-field-hint">Any CSS colour; the output uses hex ({toHexColor(value) ?? "not recognised"}).</span>
    </div>
  );
}
