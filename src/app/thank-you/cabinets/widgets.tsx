"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type ReactNode } from "react";

const COLORS = [
  { key: "before", label: "Before", small: "BEFORE", name: "Original cream", swatch: "#e8dfc6" },
  { key: "white", label: "White", small: "SHERWIN-WILLIAMS", name: "Pure White", swatch: "#f4f2ec" },
  { key: "greige", label: "Greige", small: "SHERWIN-WILLIAMS", name: "Agreeable Gray", swatch: "#cfc8bc" },
  { key: "sage", label: "Sage", small: "SHERWIN-WILLIAMS", name: "Clary Sage", swatch: "#a8b199" },
  { key: "navy", label: "Navy", small: "SHERWIN-WILLIAMS", name: "Naval", swatch: "#2c3a4d" },
  { key: "black", label: "Black", small: "THE HOMEOWNER'S PICK", name: "Tricorn Black", swatch: "#1c1c1e" },
];

export function ColorPicker() {
  const [picked, setPicked] = useState(COLORS[0]);
  return (
    <>
      <div className="viz">
        {COLORS.map((c) => (
          <img
            key={c.key}
            src={`/images/thank-you-cabinets/${c.key}.jpg`}
            alt={c.key === picked.key ? `Kitchen cabinets: ${c.name}` : ""}
            style={{ opacity: c.key === picked.key ? 1 : 0 }}
          />
        ))}
        <div className="tag">
          <small>{picked.small}</small>
          <b>{picked.name}</b>
        </div>
      </div>
      <div className="sw">
        {COLORS.map((c) => (
          <button
            key={c.key}
            type="button"
            className={c.key === picked.key ? "on" : ""}
            aria-pressed={c.key === picked.key}
            onClick={() => setPicked(c)}
          >
            <i style={{ background: c.swatch }} />
            {c.label}
          </button>
        ))}
      </div>
    </>
  );
}

export function StickyBar({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className={`sticky${show ? " show" : ""}`}>{children}</div>;
}
