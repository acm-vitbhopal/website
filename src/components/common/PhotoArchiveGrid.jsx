"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";

export function PhotoArchiveGrid({ images = [], dark = true }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const isOpen = activeIndex !== null && images[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, images.length]);

  if (!images.length) {
    return (
      <div
        className={`rounded-2xl border border-dashed p-12 text-center ${
          dark
            ? "border-white/20 text-white/60"
            : "border-brand-navy/20 text-brand-navy/60"
        }`}
      >
        No event photographs found yet.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {images.map((img, idx) => (
          <motion.button
            key={img.id || idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: Math.min((idx % 6) * 0.05, 0.25) }}
            className={`group relative aspect-[3/2] w-full overflow-hidden rounded-xl border text-left cursor-pointer ${
              dark
                ? "border-white/10 bg-[#0A1128]"
                : "border-brand-navy/15 bg-white shadow-sm"
            }`}
          >
            <img
              src={img.thumbUrl}
              alt={img.alt || `Event photo ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-4">
              <span className="font-space-grotesk text-xs font-bold tracking-[0.2em] text-brand-light-blue">
                {String(idx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white">
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Cinema Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#060d18]/95 backdrop-blur-md p-4 md:p-10"
            onClick={() => setActiveIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="absolute top-5 left-6 right-6 flex items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-space-grotesk text-xs md:text-sm font-bold tracking-[0.22em] text-brand-light-blue">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Prev Button */}
            {images.length > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
                }}
                className="absolute left-3 md:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Main Image */}
            <motion.div
              key={images[activeIndex].id || activeIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[82vh] max-w-6xl w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[activeIndex].fullUrl}
                alt={images[activeIndex].alt}
                className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain shadow-2xl border border-white/10"
              />
            </motion.div>

            {/* Next Button */}
            {images.length > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev + 1) % images.length);
                }}
                className="absolute right-3 md:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
