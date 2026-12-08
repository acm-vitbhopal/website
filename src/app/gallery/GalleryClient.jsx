"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotoArchiveGrid } from "@/components/common/PhotoArchiveGrid";

export function GalleryClient({ collections }) {
  const [selectedId, setSelectedId] = useState("all");

  const visibleImages =
    selectedId === "all"
      ? collections.flatMap((c) => c.images)
      : collections.find((c) => c.id === selectedId)?.images || [];

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy text-white">
      {/* Editorial Header */}
      <section className="pt-20 pb-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.22em] text-brand-light-blue mb-4">
            ACM VIT Bhopal · Visual Archive
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl sm:text-7xl font-black font-space-grotesk tracking-tighter leading-[0.9] mb-4">
                Event Gallery
              </h1>
              <p className="text-base md:text-lg font-inter text-brand-light-blue/80 max-w-2xl">
                Moments captured across our workshops, hackathons, and campus
                builds. Click any photograph to view it full-screen.
              </p>
            </div>

            <Link
              href="/events/beyond-the-prompt"
              className="inline-flex items-center gap-2 text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue border-b border-brand-blue pb-1.5 hover:text-white transition-colors self-start md:self-auto"
            >
              Read Beyond the Prompt Recap
              <ArrowRight className="w-4 h-4 text-brand-blue" />
            </Link>
          </div>

          {/* Collection Filter Pills */}
          <div className="flex flex-wrap items-center gap-3 mt-10">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                selectedId === "all"
                  ? "bg-brand-blue border-brand-blue text-white"
                  : "bg-white/5 border-white/15 text-white/75 hover:bg-white/10"
              }`}
            >
              All ({collections.reduce((sum, c) => sum + c.images.length, 0)})
            </button>

            {collections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedId(col.id)}
                className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedId === col.id
                    ? "bg-brand-blue border-brand-blue text-white"
                    : "bg-white/5 border-white/15 text-white/75 hover:bg-white/10"
                }`}
              >
                {col.title} ({col.images.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-16 flex-1">
        <div className="container mx-auto px-4 max-w-6xl">
          <PhotoArchiveGrid images={visibleImages} dark />
        </div>
      </section>
    </div>
  );
}
