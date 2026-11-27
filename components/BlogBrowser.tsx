"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { PostCard } from "./PostCard";
import { categories, posts } from "@/lib/posts";

export function BlogBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p) => {
      const inCat = cat === "All" || p.category === cat;
      const hay = [p.title, p.excerpt, p.category, ...p.content.map((b) => (b.type === "ul" ? b.items.join(" ") : b.text))]
        .join(" ")
        .toLowerCase();
      return inCat && (!term || hay.includes(term));
    });
  }, [q, cat]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                cat === c ? "bg-ink text-white" : "border border-line bg-white text-ink-2 hover:border-ink/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <input
            id="blog-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles…"
            className="field !rounded-full !pl-11 !pr-10"
          />
          {q && (
            <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink" aria-label="Clear search">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mb-6 text-sm text-muted" aria-live="polite">
        {results.length} article{results.length === 1 ? "" : "s"}
        {cat !== "All" ? ` in ${cat}` : ""}
        {q ? ` matching “${q}”` : ""}
      </p>

      {results.length ? (
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((p) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }}>
                <PostCard post={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="rounded-3xl border border-dashed border-line p-12 text-center">
          <p className="font-display text-lg font-bold">No articles found</p>
          <p className="mt-2 text-ink-2">Try a different search term or category.</p>
          <button onClick={() => { setQ(""); setCat("All"); }} className="btn-outline mt-5">Reset filters</button>
        </div>
      )}
    </div>
  );
}
