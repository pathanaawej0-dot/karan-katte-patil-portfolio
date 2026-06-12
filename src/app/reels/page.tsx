"use client";

import { useState } from "react";
import Image from "next/image";

interface InstagramEmbedProps {
  url: string;
}

function InstagramEmbed({ url }: InstagramEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full">
      {!loaded && (
        <div className="aspect-[9/16] bg-surface-variant rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-maroon-500/20 flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5 text-maroon-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-xs text-foreground/50">Click to load reel</p>
          </div>
        </div>
      )}
      <div
        className={`transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0 absolute inset-0"}`}
      >
        <iframe
          src={url}
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowTransparency={true}
          className="rounded-xl"
          onLoad={() => setLoaded(true)}
          loading="lazy"
        />
      </div>
      {!loaded && (
        <div className="aspect-[9/16] bg-surface-variant rounded-xl flex items-center justify-center cursor-pointer hover:bg-surface-container transition-colors" onClick={() => setLoaded(true)}>
          <div className="text-center">
            <div className="w-10 h-10 rounded-full bg-maroon-500/20 flex items-center justify-center mx-auto mb-2 animate-pulse">
              <svg className="w-5 h-5 text-maroon-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-xs text-foreground/50">Tap to load reel</p>
          </div>
        </div>
      )}
    </div>
  );
}

const reels = [
  { id: 1, title: "चिकन मटण @hotel_kadam_wada", tag: "Top cha vishay", category: "Food & Hospitality", url: "https://www.instagram.com/reel/DWmGQoDs16s/embed/captioned/" },
  { id: 2, title: "साताऱ्यातचा सर्वोत्तम पनीर", tag: "Top cha vishay", category: "Food & Hospitality", url: "https://www.instagram.com/reel/DYtb3qDqxhR/embed/captioned/" },
  { id: 3, title: "अस्सल सातारकर मोड", tag: "सातारकर", category: "Local", url: "https://www.instagram.com/p/DYl8PM-tDzo/embed/captioned/" },
  { id: 4, title: "कदम वाड्याच पनीर ६५", tag: "Top cha vishay", category: "Food & Hospitality", url: "https://www.instagram.com/reel/DYtb3qDqxhR/embed/captioned/" },
  { id: 5, title: "चिकन थाळी @hotelmaharajapalace", tag: "Food", category: "Food & Hospitality", url: "https://www.instagram.com/p/DY2JxTEPtLV/embed/captioned/" },
  { id: 6, title: "Premium dry cleaning @kalyanis", tag: "Service", category: "Clinics & Services", url: "https://www.instagram.com/reel/DY82TiqMfmb/embed/captioned/" },
];

const filters = ["All", "Top cha vishay", "Food & Hospitality", "Clinics & Services", "Local"];

export default function ReelsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? reels
      : activeFilter === "Top cha vishay"
        ? reels.filter((r) => r.tag === "Top cha vishay")
        : reels.filter((r) => r.category === activeFilter);

  return (
    <div className="flex flex-col">
      {/* PAGE HERO */}
      <section className="pt-10 md:pt-16 pb-8 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-saffron-500 font-semibold marathi mb-3">
              रील्स आणि काम
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground leading-tight">
              Reels that <span className="text-saffron-500">move people</span>
            </h1>
            <p className="mt-4 text-foreground/60 leading-relaxed max-w-xl">
              Scroll through the best of Top cha vishay. Click any reel to watch — embedded directly from Instagram.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="pb-8 sticky top-16 md:top-18 z-40 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === f
                    ? "bg-maroon-500 text-white shadow-[var(--shadow-2)]"
                    : "bg-surface-variant text-foreground/70 hover:bg-surface-container border border-outline"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* REELS GRID */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((reel, i) => (
              <div
                key={reel.id}
                className={`grain-overlay bg-surface rounded-2xl p-3 shadow-[var(--shadow-1)] border border-outline/40 hover:shadow-[var(--shadow-3)] hover:-translate-y-1 transition-all animate-fade-in-up delay-${Math.min((i + 1) * 100, 500)}`}
              >
                <div className="relative z-10">
                  <div className="rounded-xl overflow-hidden bg-surface-variant aspect-[9/16] mb-3">
                    <InstagramEmbed url={reel.url} />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground leading-tight line-clamp-2">
                      {reel.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium text-maroon-500 bg-maroon-50 px-2 py-0.5 rounded-full">
                        {reel.tag}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-sm text-foreground/50">
              Showing {filtered.length} of {reels.length} reels
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
