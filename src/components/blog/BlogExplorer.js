"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

// Search box for the guide list. Every card is in the page HTML (good for
// search engines); searching only hides cards in the browser. The header
// search box sends readers here as /blog?q=...
export default function BlogExplorer({ children, index }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) {
      setQ(fromUrl.slice(0, 100));
      document.getElementById("guides")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return index.map((text) => words.every((w) => text.includes(w)));
  }, [index, q]);
  const count = shown.filter(Boolean).length;
  const cards = Array.isArray(children) ? children : [children];

  return (
    <div>
      <label className="relative block w-full sm:max-w-md">
        <span className="sr-only">Search guides</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search guides"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-heading outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-slate-100">
            <X className="h-4 w-4" />
          </button>
        )}
      </label>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {count} {count === 1 ? "guide" : "guides"}
        {q && <> for “{q}”</>}
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => (
          <div key={i} className={shown[i] ? "h-full" : "hidden"}>{card}</div>
        ))}
      </div>

      {count === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
          <p className="font-semibold text-heading">No guides match your search.</p>
          <button type="button" onClick={() => setQ("")} className="mt-3 text-sm font-bold text-primary hover:underline">Show all guides</button>
        </div>
      )}
    </div>
  );
}
