"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const EVENT_IMAGES = [
  { src: "/events/btp-1.jpg", alt: "Beyond the Prompt hackathon arena", index: "01" },
  { src: "/events/btp-2.jpg", alt: "Participants collaborating during Beyond the Prompt", index: "02" },
  { src: "/events/btp-3.jpg", alt: "Teams building prototypes at VIT Bhopal", index: "03" },
];

export function FeaturedEvent() {
  return (
    <section className="bg-brand-navy relative z-20 border-b-[3px] border-brand-navy rounded-b-[3rem] -mb-[3rem]">
      {/* 
        DESKTOP: Bookend Split -> Measured Horizontal Gallery Track -> Re-combine & CTA.
        No overflow-hidden on <section> so position: sticky works reliably.
      */}
      <div className="hidden md:block">
        <DesktopGalleryTrack images={EVENT_IMAGES} />
      </div>

      {/* 
        MOBILE: Clean, unpinned editorial vertical flow.
      */}
      <div className="block md:hidden">
        <MobileEditorial images={EVENT_IMAGES} />
      </div>
    </section>
  );
}

// ==========================================
// DESKTOP EXPERIENCE: BOOKEND GALLERY TRACK
// ==========================================
function DesktopGalleryTrack({ images }) {
  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);

  const [stops, setStops] = useState({ x1: 0, x2: 0, x3: 0, xEnd: 0 });
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    const measure = () => {
      const s0 = slideRefs.current[0];
      const s1 = slideRefs.current[1];
      const s2 = slideRefs.current[2];
      if (!viewportRef.current || !s0 || !s1 || !s2) return;

      const viewportW = viewportRef.current.clientWidth;
      const x1 = (viewportW - s0.offsetWidth) / 2 - s0.offsetLeft;
      const x2 = (viewportW - s1.offsetWidth) / 2 - s1.offsetLeft;
      const x3 = (viewportW - s2.offsetWidth) / 2 - s2.offsetLeft;
      const xEnd = -(s2.offsetLeft + s2.offsetWidth + viewportW * 0.12);

      setStops({ x1, x2, x3, xEnd });
    };

    measure();

    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress: rawProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring damping removes abrupt mouse-wheel jumps across the entire sequence
  const p = useSpring(rawProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.0005,
  });

  useEffect(() => {
    return p.on("change", (val) => {
      if (val < 0.25) setActiveSlide(1);
      else if (val < 0.48) setActiveSlide(2);
      else if (val < 0.70) setActiveSlide(3);
      else setActiveSlide(4);
    });
  }, [p]);

  // --- ACT I & ACT III: BOOKEND SPLIT TYPOGRAPHY ---
  // Splits apart (0 -> 0.10), holds Photo 1, fades out (0.14 -> 0.18),
  // fades back in (0.69 -> 0.75), and re-combines slowly in the center (0.70 -> 0.83).
  const textTopY = useTransform(p, [0, 0.10, 0.18, 0.70, 0.83], ["0vh", "-26vh", "-26vh", "-26vh", "0vh"]);
  const textBottomY = useTransform(p, [0, 0.10, 0.18, 0.70, 0.83], ["0vh", "26vh", "26vh", "26vh", "0vh"]);
  const titleGroupY = useTransform(p, [0, 0.70, 0.83], ["8vh", "8vh", "0vh"]);
  const titleOpacity = useTransform(p, [0, 0.14, 0.18, 0.69, 0.75], [1, 1, 0, 0, 1]);

  // --- ACT I: PHOTO 1 CURTAIN REVEAL (Zero spoilers at p=0) ---
  const img1Clip = useTransform(
    p,
    [0, 0.10],
    ["inset(50% 0% 50% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const slide1IndexOpacity = useTransform(p, [0.05, 0.10], [0, 1]);

  // --- ACT II: HORIZONTAL TRACK WITH CENTER DWELL PLATEAUS ---
  // Each photo glides into dead-center and pauses for ~90vh of scroll before moving on.
  const trackX = useTransform(
    p,
    [0.16, 0.28, 0.38, 0.50, 0.60, 0.70],
    [stops.x1, stops.x2, stops.x2, stops.x3, stops.x3, stops.xEnd]
  );

  // --- ACT III: EXPLORE CTA BELOW RE-COMBINED TITLE (0.81 -> 0.88, holds solid to 1.0) ---
  const ctaOpacity = useTransform(p, [0.81, 0.88], [0, 1]);
  const ctaY = useTransform(p, [0.81, 0.88], ["16px", "0px"]);

  // --- PROGRESS RAIL (fades out once gallery finishes) ---
  const railProgress = useTransform(p, [0.16, 0.70], [0, 1]);
  const footerOpacity = useTransform(p, [0.66, 0.72], [1, 0]);

  return (
    <div ref={containerRef} className="h-[900vh] w-full relative">
      <div
        ref={viewportRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-brand-navy pt-24 pb-8"
      >
        {/* Top Editorial Bar (safely below sticky navbar) */}
        <header className="relative z-40 w-full px-10 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-blue" />
            <p className="text-brand-light-blue uppercase tracking-[0.2em] font-bold text-xs md:text-sm">
              01 / Recent Event
            </p>
          </div>
          <p className="text-white/60 font-space-grotesk uppercase tracking-[0.18em] font-bold text-xs md:text-sm">
            Beyond the Prompt · 2026
          </p>
        </header>

        {/* Main Center Stage */}
        <div className="relative flex-1 flex items-center w-full">
          {/* Bookend Split Typography + Closing CTA in single non-overlapping flex column */}
          <motion.div
            style={{ opacity: titleOpacity, y: titleGroupY }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none select-none px-6"
          >
            <motion.div style={{ y: textTopY }} className="overflow-hidden">
              <h2 className="text-[8.5vw] lg:text-[8vw] font-black font-space-grotesk leading-[0.88] tracking-tighter text-white">
                BEYOND
              </h2>
            </motion.div>
            <motion.div style={{ y: textBottomY }} className="overflow-hidden">
              <h2 className="text-[8.5vw] lg:text-[8vw] font-black font-space-grotesk leading-[0.88] tracking-tighter text-white">
                THE PROMPT
              </h2>
            </motion.div>

            {/* Act III Explore CTA: in normal flex flow below THE PROMPT so it can never overlap */}
            <motion.div
              style={{ opacity: ctaOpacity, y: ctaY }}
              className={`mt-10 flex flex-col items-center text-center ${
                activeSlide === 4 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <p className="text-brand-light-blue/75 font-inter text-xs md:text-sm uppercase tracking-[0.24em] font-semibold mb-5">
                ACM VIT Bhopal × EVAM Labs · 10 &amp; 12 Sep 2026
              </p>
              <Link
                href="/events/beyond-the-prompt"
                className="group inline-flex flex-col items-center justify-center"
              >
                <div className="flex items-center gap-4 border-b-2 border-brand-blue pb-2.5 mb-2.5">
                  <span className="text-2xl lg:text-3xl font-space-grotesk font-black text-white uppercase tracking-tighter group-hover:text-brand-light-blue transition-colors duration-300">
                    Explore More
                  </span>
                  <ArrowRight className="text-brand-blue w-7 h-7 transform group-hover:translate-x-2 transition-transform duration-300" />
                </div>
                <span className="text-brand-light-blue/70 font-inter text-xs font-semibold uppercase tracking-[0.2em] group-hover:text-brand-light-blue transition-colors duration-300">
                  Event recap &amp; full gallery
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Act II Measured Horizontal Gallery Track */}
          {/* Wide gap-[32vw] ensures Slide 2 is 100% off-screen at p=0 with zero opacity fades */}
          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="relative z-30 flex items-center gap-[32vw] w-max will-change-transform"
          >
            {images.map((item, i) => {
              const isFirst = i === 0;
              return (
                <div
                  key={item.src}
                  ref={(el) => {
                    slideRefs.current[i] = el;
                  }}
                  className="shrink-0 w-[44vw] max-w-[640px] flex flex-col gap-3"
                >
                  <motion.div
                    style={isFirst ? { clipPath: img1Clip } : undefined}
                    className="w-full max-h-[50vh] aspect-[16/10] shadow-2xl"
                  >
                    <EventImage src={item.src} alt={item.alt} />
                  </motion.div>

                  {/* Minimal index only */}
                  <motion.div
                    style={isFirst ? { opacity: slide1IndexOpacity } : undefined}
                    className="flex items-center justify-between px-1"
                  >
                    <span className="font-space-grotesk font-bold text-xs tracking-[0.2em] text-brand-light-blue/80">
                      {item.index} / 03
                    </span>
                    <span className="h-px w-12 bg-white/15" />
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Architectural Progress Rail (fades out once gallery concludes) */}
        <motion.footer
          style={{ opacity: footerOpacity }}
          className="relative z-40 w-full px-10 flex items-center gap-6 pointer-events-none"
        >
          <span className="font-space-grotesk font-bold text-xs tracking-[0.2em] text-white/70 shrink-0 w-20">
            {`0${Math.min(activeSlide, 3)} — 03`}
          </span>

          <div className="relative flex-1 h-[2px] bg-white/15 overflow-hidden rounded-full">
            <motion.div
              style={{ scaleX: railProgress }}
              className="absolute inset-0 bg-brand-blue origin-left"
            />
          </div>

          <span className="font-inter font-semibold text-xs tracking-[0.18em] uppercase text-white/50 shrink-0">
            Scroll to explore →
          </span>
        </motion.footer>
      </div>
    </div>
  );
}

// ==========================================
// MOBILE EXPERIENCE
// ==========================================
function MobileEditorial({ images }) {
  return (
    <div className="w-full px-6 py-24 flex flex-col gap-12 bg-brand-navy">
      {/* Intro */}
      <div className="flex flex-col gap-4">
        <p className="text-brand-light-blue uppercase tracking-[0.2em] font-bold text-xs">
          01 / Recent Event
        </p>
        <h2 className="text-6xl font-black font-space-grotesk leading-[0.82] tracking-tighter text-white">
          BEYOND
          <br />
          THE PROMPT
        </h2>
      </div>

      {images.map((item) => (
        <motion.div
          key={item.src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col gap-2"
        >
          <div className="aspect-[16/10] w-full shadow-xl">
            <EventImage src={item.src} alt={item.alt} />
          </div>
          <span className="font-space-grotesk font-bold text-xs tracking-[0.2em] text-brand-light-blue/80">
            {item.index} / 03
          </span>
        </motion.div>
      ))}

      {/* CTA */}
      <div className="pt-4 flex flex-col items-start gap-4">
        <p className="text-white/65 font-inter text-xs uppercase tracking-[0.2em] font-semibold">
          ACM VIT Bhopal × EVAM Labs · 10 &amp; 12 Sep 2026
        </p>
        <Link
          href="/events/beyond-the-prompt"
          className="group flex items-center gap-4 border-b-2 border-brand-blue pb-2"
        >
          <span className="text-3xl font-space-grotesk font-black text-white uppercase tracking-tighter">
            Explore More
          </span>
          <ArrowRight className="text-brand-blue w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
}

// ==========================================
// SHARED ASSET COMPONENT
// ==========================================
function EventImage({ src, alt }) {
  const [error, setError] = useState(false);

  return (
    <div className="w-full h-full relative bg-[#0A1128] border border-white/10 rounded-sm overflow-hidden flex items-center justify-center">
      {!error ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-6 z-20">
          <span className="text-white/20 font-space-grotesk font-bold text-sm uppercase tracking-widest mb-2">
            Missing Asset
          </span>
          <span className="text-brand-blue/50 font-inter text-xs">
            Add <strong className="text-white/60">{src.split("/").pop()}</strong> to /public/events/
          </span>
        </div>
      )}
    </div>
  );
}
