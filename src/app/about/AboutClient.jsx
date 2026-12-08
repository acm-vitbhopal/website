"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Globe2, GraduationCap, Microscope } from "lucide-react";
import {
  CHAPTER_MILESTONES,
  CHAPTER_TRACKS,
  GLOBAL_ACM_PILLARS,
  VITB_PRINCIPLES,
} from "@/constants/aboutData";

export function AboutClient({ photos = [] }) {
  const [activePillar, setActivePillar] = useState(GLOBAL_ACM_PILLARS[0].id);
  const [activeTrack, setActiveTrack] = useState(CHAPTER_TRACKS[0].id);

  const photoSectionRef = useRef(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const scaleX = useSpring(pageProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const { scrollYProgress: photoScroll } = useScroll({
    target: photoSectionRef,
    offset: ["start end", "end start"],
  });
  const photoLeftY = useTransform(photoScroll, [0, 1], [28, -28]);
  const photoRightY = useTransform(photoScroll, [0, 1], [-24, 24]);

  const currentPillar =
    GLOBAL_ACM_PILLARS.find((p) => p.id === activePillar) || GLOBAL_ACM_PILLARS[0];
  const currentTrack =
    CHAPTER_TRACKS.find((t) => t.id === activeTrack) || CHAPTER_TRACKS[0];

  const photo1 = photos[0]?.thumbUrl || "/events/btp-1.jpg";
  const photo2 = photos[1]?.thumbUrl || "/events/btp-2.jpg";

  return (
    <div className="flex flex-col min-h-screen bg-bg-light relative">
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-20 left-0 right-0 h-[3px] bg-brand-blue origin-left z-40 pointer-events-none"
      />

      {/* =========================================
          ACT 1: DARK-NAVY EDITORIAL HERO
         ========================================= */}
      <section className="relative bg-brand-navy text-white pt-16 pb-24 md:pt-24 md:pb-32 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xs font-space-grotesk font-bold uppercase tracking-[0.22em] text-brand-light-blue mb-4"
              >
                About · Association for Computing Machinery
              </motion.p>

              <h1 className="text-5xl sm:text-7xl md:text-[5.5rem] font-black font-space-grotesk leading-[0.88] tracking-tighter mb-6">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    GLOBAL ROOTS.
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-1">
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-brand-blue"
                  >
                    LOCAL BUILDERS.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-base sm:text-lg md:text-xl font-inter text-brand-light-blue/85 max-w-xl leading-relaxed mb-8"
              >
                Before we talk about our campus events, it helps to know what{" "}
                <strong className="text-white">ACM</strong> actually stands for
                globally — and how our student chapter brings that legacy to life
                at VIT Bhopal.
              </motion.p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { href: "#global", label: "01 Global ACM" },
                  { href: "#vitb", label: "02 VITB Chapter" },
                  { href: "#tracks", label: "03 Research & Tracks" },
                  { href: "#milestones", label: "04 Milestones" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-blue hover:border-brand-blue transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Interactive Global -> Campus Bridge Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-white/[0.04] border border-white/15 rounded-3xl p-7 md:p-8 backdrop-blur-sm space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                  <div className="w-11 h-11 rounded-2xl bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5 text-brand-light-blue" />
                  </div>
                  <div>
                    <div className="text-[11px] font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue">
                      Since 1947 · Worldwide
                    </div>
                    <div className="text-xl font-black font-space-grotesk text-white mt-0.5">
                      ACM Global
                    </div>
                    <p className="text-xs font-inter text-white/70 mt-1 leading-relaxed">
                      100,000+ computing professionals, Turing Award stewards, and
                      the ACM Digital Library.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-brand-light-blue text-brand-navy flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue">
                      On Campus · VIT Bhopal
                    </div>
                    <div className="text-xl font-black font-space-grotesk text-white mt-0.5">
                      ACM Student Chapter
                    </div>
                    <p className="text-xs font-inter text-white/70 mt-1 leading-relaxed">
                      Student-run hackathons, technical workshops, industry collabs,
                      and our new Research Team.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 2: WHAT IS ACM GLOBALLY? (INTERACTIVE)
         ========================================= */}
      <section
        id="global"
        className="bg-brand-light-blue pt-36 pb-28 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-30 relative scroll-mt-10"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
                01 / The Global Organization
              </p>
              <h2 className="text-4xl md:text-6xl font-black font-space-grotesk text-brand-navy tracking-tighter">
                What Actually Is ACM?
              </h2>
            </div>
            <p className="text-base md:text-lg font-inter font-medium text-brand-navy/80 max-w-md">
              Most students hear the name without knowing what ACM does worldwide.
              Explore the four pillars behind the organization.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {GLOBAL_ACM_PILLARS.map((pillar) => {
                const selected = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={`w-full text-left p-5 rounded-2xl border-[2px] transition-all cursor-pointer ${
                      selected
                        ? "bg-brand-navy text-white border-brand-navy shadow-brand"
                        : "bg-white/80 text-brand-navy border-brand-navy/15 hover:border-brand-navy/40"
                    }`}
                  >
                    <div
                      className={`text-[11px] font-space-grotesk font-bold uppercase tracking-[0.2em] mb-1 ${
                        selected ? "text-brand-light-blue" : "text-brand-blue"
                      }`}
                    >
                      {pillar.badge}
                    </div>
                    <div className="text-xl font-black font-space-grotesk">
                      {pillar.tab}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Spotlight Card */}
            <div className="lg:col-span-7 bg-white border-[2px] border-brand-navy rounded-3xl p-8 md:p-10 shadow-brand flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="inline-block bg-brand-light-blue text-brand-navy border border-brand-navy/20 px-3 py-1 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-widest mb-5">
                      {currentPillar.badge}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-black font-space-grotesk text-brand-navy mb-4 leading-tight">
                      {currentPillar.title}
                    </h3>
                    <p className="text-base md:text-lg font-inter text-brand-navy/75 leading-relaxed mb-8">
                      {currentPillar.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-navy/10">
                    {currentPillar.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-bg-light border border-brand-navy/15 text-xs font-space-grotesk font-bold text-brand-navy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 3: WHO WE ARE AT VIT BHOPAL + REAL PHOTOS
         ========================================= */}
      <section
        id="vitb"
        ref={photoSectionRef}
        className="bg-bg-light pt-36 pb-28 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-20 relative scroll-mt-10"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
                02 / On Campus
              </p>
              <h2 className="text-4xl md:text-6xl font-black font-space-grotesk text-brand-navy tracking-tighter mb-6">
                How That Translates to VIT Bhopal
              </h2>
              <p className="text-base md:text-lg font-inter text-brand-navy/80 leading-relaxed mb-8">
                At VIT Bhopal, ACM isn&apos;t a lecture-only club. We exist to turn
                theory into hands-on engineering — building a community where
                freshers and seniors collaborate across AI, web systems, design,
                and research.
              </p>

              <div className="space-y-4">
                {VITB_PRINCIPLES.map((item) => (
                  <div
                    key={item.num}
                    className="bg-white border-[2px] border-brand-navy rounded-2xl p-5 flex items-start gap-4 shadow-sm"
                  >
                    <span className="font-space-grotesk font-black text-2xl text-brand-blue shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-black font-space-grotesk text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="text-sm font-inter text-brand-navy/75 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Asymmetric Parallax Photo Pair */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6 items-center">
              <motion.div
                style={{ y: photoLeftY }}
                className="aspect-[3/4] rounded-2xl overflow-hidden border-[2px] border-brand-navy shadow-brand bg-brand-navy"
              >
                <img
                  src={photo1}
                  alt="Students building at ACM VIT Bhopal"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                style={{ y: photoRightY }}
                className="aspect-[3/4] rounded-2xl overflow-hidden border-[2px] border-brand-navy shadow-brand bg-brand-navy mt-10"
              >
                <img
                  src={photo2}
                  alt="Team collaboration during Beyond the Prompt"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 4: RESEARCH TEAM & CHAPTER TRACKS
         ========================================= */}
      <section
        id="tracks"
        className="bg-brand-navy text-white pt-36 pb-28 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-10 relative scroll-mt-10"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue mb-3">
                03 / How We Operate
              </p>
              <h2 className="text-4xl md:text-6xl font-black font-space-grotesk tracking-tighter">
                Research &amp; Builder Tracks
              </h2>
            </div>
            <p className="text-sm md:text-base font-inter text-brand-light-blue/80 max-w-md">
              Instead of rigid silos, we run focused hackathons, hands-on
              workshops, and a dedicated <strong className="text-white">Research Team</strong>{" "}
              for students exploring deeper technical problems.
            </p>
          </div>

          {/* Interactive Track Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {CHAPTER_TRACKS.map((track) => {
              const active = track.id === activeTrack;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrack(track.id)}
                  className={`relative px-5 py-3 rounded-full text-xs md:text-sm font-space-grotesk font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? "border-brand-blue text-white"
                      : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-track-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-brand-blue -z-0"
                    />
                  )}
                  <span className="relative z-10">{track.title}</span>
                </button>
              );
            })}
          </div>

          {/* Track Detail Panel */}
          <div className="bg-white/[0.04] border border-white/15 rounded-3xl p-8 md:p-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue mb-3">
                    {currentTrack.id === "research" && (
                      <Microscope className="w-4 h-4 text-brand-blue" />
                    )}
                    {currentTrack.code}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black font-space-grotesk mb-3">
                    {currentTrack.title}
                  </h3>
                  <p className="text-base font-inter font-semibold text-brand-light-blue mb-4">
                    {currentTrack.tagline}
                  </p>
                  <p className="text-sm md:text-base font-inter text-white/75 leading-relaxed">
                    {currentTrack.description}
                  </p>
                </div>

                <div className="lg:col-span-5 bg-brand-navy/80 border border-white/10 rounded-2xl p-6 space-y-3">
                  <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue mb-2">
                    What This Focuses On
                  </div>
                  {currentTrack.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-start gap-3 text-sm font-inter text-white/85"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 5: REAL MILESTONES TIMELINE + CTA
         ========================================= */}
      <section
        id="milestones"
        className="bg-brand-light-blue pt-36 pb-24 z-0 relative scroll-mt-10"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12">
            <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
              04 / Chapter Journey
            </p>
            <h2 className="text-4xl md:text-6xl font-black font-space-grotesk text-brand-navy tracking-tighter">
              Milestones So Far
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {CHAPTER_MILESTONES.map((m, idx) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white border-[2px] border-brand-navy rounded-2xl p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="inline-block text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-2">
                    {m.date}
                  </span>
                  <h3 className="text-xl font-black font-space-grotesk text-brand-navy mb-2">
                    {m.title}
                  </h3>
                  <p className="text-xs font-space-grotesk font-bold text-brand-navy/60 mb-3">
                    {m.meta}
                  </p>
                  <p className="text-sm font-inter text-brand-navy/75 leading-relaxed">
                    {m.detail}
                  </p>
                </div>

                {m.href && (
                  <Link
                    href={m.href}
                    className="inline-flex items-center gap-1.5 text-xs font-space-grotesk font-bold uppercase tracking-wider text-brand-blue hover:text-brand-navy mt-5 pt-4 border-t border-brand-navy/10"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          {/* Closing CTA */}
          <div className="bg-brand-navy text-white rounded-3xl border-[3px] border-brand-navy p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-brand">
            <div>
              <h3 className="text-3xl md:text-5xl font-black font-space-grotesk tracking-tighter mb-3">
                Want to build with us?
              </h3>
              <p className="text-base md:text-lg font-inter text-brand-light-blue/85 max-w-xl">
                Explore our recent hackathon recap, see upcoming events, or meet
                the student team behind ACM VIT Bhopal.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/events/beyond-the-prompt"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-light-blue hover:text-brand-navy transition-colors"
              >
                Beyond the Prompt
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-white/15 transition-colors"
              >
                Meet the Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
