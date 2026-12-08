"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Images,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { PhotoArchiveGrid } from "@/components/common/PhotoArchiveGrid";
import {
  BTP_BLUEPRINTS,
  BTP_CORRIDOR_DEMOS,
  BTP_DATASET_LENSES,
  BTP_RUBRIC,
  BTP_SCHEDULE,
  BTP_TELEMETRY,
  BTP_WINNERS,
} from "@/constants/beyondThePrompt";

export function BeyondThePromptClient({ images }) {
  const [activeLens, setActiveLens] = useState(BTP_DATASET_LENSES[0].id);
  const [activeCorridor, setActiveCorridor] = useState(BTP_CORRIDOR_DEMOS[0].id);
  const [activeDay, setActiveDay] = useState("day2");
  const [galleryMode, setGalleryMode] = useState("filmstrip");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const currentLens =
    BTP_DATASET_LENSES.find((l) => l.id === activeLens) || BTP_DATASET_LENSES[0];
  const currentCorridor =
    BTP_CORRIDOR_DEMOS.find((c) => c.id === activeCorridor) ||
    BTP_CORRIDOR_DEMOS[0];
  const currentDay = BTP_SCHEDULE[activeDay];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light relative">
      {/* Scroll-linked reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-20 left-0 right-0 h-[3px] bg-brand-blue origin-left z-40 pointer-events-none"
      />

      {/* =========================================
          ACT 1: DARK-NAVY EDITORIAL HERO + TELEMETRY
         ========================================= */}
      <section className="relative bg-brand-navy text-white pt-16 pb-24 md:pt-24 md:pb-32 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-30 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Events
            </Link>
            <span className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-white/60">
              10 &amp; 12 September 2026 · VIT Bhopal
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs md:text-sm font-space-grotesk font-bold uppercase tracking-[0.22em] text-brand-light-blue mb-4">
              ACM Student Chapter VIT Bhopal × EVAM Labs
            </p>
            <h1 className="text-5xl sm:text-7xl md:text-[6.5rem] font-black font-space-grotesk leading-[0.88] tracking-tighter mb-6">
              BEYOND <span className="text-brand-blue">THE PROMPT</span>
            </h1>
            <p className="text-lg md:text-2xl font-inter font-medium text-brand-light-blue/85 max-w-3xl leading-relaxed mb-12">
              Learn. Build. Launch. A two-day MCP workshop and offline Agentic AI
              hackathon built around one premise: most students stop at writing
              prompts — the real skill is connecting language models to live data.
            </p>
          </motion.div>

          {/* Architectural Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-8 border-t border-white/15">
            {BTP_TELEMETRY.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="bg-white/[0.04] border border-white/10 rounded-xl p-4 transition-colors hover:border-brand-blue/50"
              >
                <div className="text-3xl md:text-4xl font-black font-space-grotesk text-white tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.14em] text-brand-light-blue mt-1">
                  {item.label}
                </div>
                <div className="text-xs font-inter text-white/55 mt-0.5">
                  {item.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 2: INTERACTIVE CORRIDOR SANDBOX & STARTER KIT
         ========================================= */}
      <section className="bg-brand-light-blue pt-36 pb-28 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-20 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
                02 / Interactive Challenge Explorer
              </p>
              <h2 className="text-4xl md:text-6xl font-black font-space-grotesk text-brand-navy tracking-tighter">
                Inside the Starter Kit
              </h2>
            </div>
            <p className="text-base md:text-lg font-inter font-medium text-brand-navy/80 max-w-md">
              Teams weren&apos;t handed fixed problem statements. Explore the{" "}
              <strong className="text-brand-navy">
                137-corridor NYC &amp; DFW model
              </strong>{" "}
              the way builders did at 10:00 AM.
            </p>
          </div>

          {/* Interactive Corridor DNA Sandbox */}
          <div className="bg-brand-navy text-white rounded-3xl border-[3px] border-brand-navy p-6 md:p-10 shadow-brand mb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue">
                  Live Corridor DNA Preview (Illustrative Archetypes)
                </span>
                <h3 className="text-2xl md:text-3xl font-black font-space-grotesk mt-1">
                  Pick a Corridor to Inspect Its Signals
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {BTP_CORRIDOR_DEMOS.map((c) => {
                  const active = c.id === activeCorridor;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCorridor(c.id)}
                      className={`px-4 py-2 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        active
                          ? "bg-brand-blue text-white"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCorridor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Summary + Audiences */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue">
                      {currentCorridor.metro}
                    </span>
                    <h4 className="text-3xl font-black font-space-grotesk mt-1 mb-2">
                      {currentCorridor.name}
                    </h4>
                    <p className="text-sm font-inter text-white/75 leading-relaxed">
                      {currentCorridor.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue">
                      Top Audience Signals
                    </div>
                    {currentCorridor.audiences.map((aud) => (
                      <div key={aud.name}>
                        <div className="flex justify-between text-xs font-inter font-semibold mb-1">
                          <span>{aud.name}</span>
                          <span className="text-brand-light-blue">{aud.score}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${aud.score}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="h-full rounded-full bg-brand-blue"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Daypart Activity Chart + Places + Business Fit */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue mb-4">
                      Relative Daypart Activity
                    </div>
                    <div className="grid grid-cols-5 gap-2.5 items-end">
                      {currentCorridor.activity.map((bar) => (
                        <div
                          key={bar.period}
                          className="min-w-0 flex flex-col items-center gap-2"
                        >
                          <div className="w-full h-28 bg-white/10 rounded-t-md flex items-end overflow-hidden">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${bar.val}%` }}
                              transition={{ duration: 0.55, ease: "easeOut" }}
                              className="w-full bg-brand-blue rounded-t-md"
                            />
                          </div>
                          <span className="text-[10px] font-space-grotesk font-bold uppercase tracking-wider text-white/70 text-center truncate w-full">
                            {bar.period
                              .replace("Late Night", "Night")
                              .replace("Weekend", "Wknd")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex-1">
                      <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue mb-3">
                        Nearby Places &amp; Anchors
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {currentCorridor.places.map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1 rounded-full bg-white/10 text-xs font-inter font-semibold text-white"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex-1">
                      <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue mb-3">
                        Business Fit Signals
                      </div>
                      <ul className="space-y-1.5 text-sm font-inter text-white/85">
                        {currentCorridor.fit.map((f) => (
                          <li key={f}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive 4-Lens Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {BTP_DATASET_LENSES.map((lens) => {
                const selected = lens.id === activeLens;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setActiveLens(lens.id)}
                    className={`w-full text-left p-5 rounded-2xl border-[2px] transition-all cursor-pointer ${
                      selected
                        ? "bg-brand-navy text-white border-brand-navy shadow-brand"
                        : "bg-white/80 text-brand-navy border-brand-navy/15 hover:border-brand-navy/40"
                    }`}
                  >
                    <div
                      className={`text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] mb-1 ${
                        selected ? "text-brand-light-blue" : "text-brand-blue"
                      }`}
                    >
                      {lens.code}
                    </div>
                    <div className="text-xl font-black font-space-grotesk">
                      {lens.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border-[2px] border-brand-navy rounded-3xl p-8 md:p-10 shadow-brand flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentLens.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="inline-block bg-brand-light-blue text-brand-navy border border-brand-navy/20 px-3 py-1 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-widest mb-5">
                      {currentLens.code}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-black font-space-grotesk text-brand-navy mb-4">
                      “{currentLens.question}”
                    </h3>
                    <p className="text-base md:text-lg font-inter text-brand-navy/75 leading-relaxed mb-8">
                      {currentLens.detail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-navy/10">
                    {currentLens.tags.map((tag) => (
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

          {/* 4 Inspiration Blueprints */}
          <div>
            <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-navy/70 mb-5">
              Four Example Blueprints Given to Teams
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {BTP_BLUEPRINTS.map((bp) => (
                <motion.div
                  key={bp.id}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="bg-brand-off-white border-[2px] border-brand-navy rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-brand"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-space-grotesk font-black text-2xl text-brand-blue">
                        {bp.num}
                      </span>
                      <span className="text-[11px] font-space-grotesk font-bold uppercase tracking-wider text-brand-navy/60">
                        {bp.level}
                      </span>
                    </div>
                    <h4 className="text-xl font-black font-space-grotesk text-brand-navy mb-2">
                      {bp.title}
                    </h4>
                    <p className="text-xs font-inter font-semibold text-brand-blue mb-3">
                      {bp.question}
                    </p>
                    <p className="text-sm font-inter text-brand-navy/75 leading-relaxed">
                      {bp.summary}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 3: SCHEDULE + 100-PT JUDGING RUBRIC
         ========================================= */}
      <section className="bg-bg-light pt-36 pb-28 rounded-b-[3rem] border-b-[3px] border-brand-navy -mb-[3rem] z-10 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Interactive Day 1 / Day 2 Schedule */}
            <div className="lg:col-span-7">
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
                03 / Two-Day Arc
              </p>
              <h2 className="text-4xl md:text-5xl font-black font-space-grotesk text-brand-navy tracking-tighter mb-6">
                How It Unfolded
              </h2>

              <div className="inline-flex p-1.5 rounded-full bg-brand-light-blue border-[2px] border-brand-navy mb-8">
                {["day1", "day2"].map((key) => {
                  const active = activeDay === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveDay(key)}
                      className={`relative px-5 py-2 rounded-full text-xs md:text-sm font-space-grotesk font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        active ? "text-white" : "text-brand-navy hover:text-brand-blue"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="btp-day-pill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-brand-navy -z-0"
                        />
                      )}
                      <span className="relative z-10">{BTP_SCHEDULE[key].label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border-[2px] border-brand-navy rounded-3xl p-7 md:p-9 shadow-brand overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDay}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-[0.16em] text-brand-blue mb-2">
                      {currentDay.mode}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black font-space-grotesk text-brand-navy mb-3">
                      {currentDay.title}
                    </h3>
                    <p className="text-sm md:text-base font-inter text-brand-navy/75 leading-relaxed mb-8">
                      {currentDay.description}
                    </p>

                    <div className="space-y-5 border-l-2 border-brand-blue/30 pl-5">
                      {currentDay.steps.map((step) => (
                        <div key={step.time} className="relative">
                          <span className="inline-block text-xs font-space-grotesk font-bold uppercase tracking-widest text-brand-blue mb-1">
                            {step.time}
                          </span>
                          <h4 className="text-lg font-black font-space-grotesk text-brand-navy">
                            {step.title}
                          </h4>
                          <p className="text-sm font-inter text-brand-navy/70 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right: 100-Point Judging Lens & Outcome */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-brand-navy text-white rounded-3xl p-7 md:p-8 border-[2px] border-brand-navy shadow-brand">
                <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue mb-2">
                  04 / Judging Rubric (100 Marks)
                </p>
                <h3 className="text-2xl md:text-3xl font-black font-space-grotesk mb-3">
                  Question → Data → Solution → Impact
                </h3>
                <p className="text-sm font-inter text-brand-light-blue/80 mb-7 leading-relaxed">
                  Judges rewarded clarity, evidence, and usefulness over forced AI
                  buzzwords: a polished simple build with sharp insight beat ornate
                  complexity.
                </p>

                <div className="space-y-4">
                  {BTP_RUBRIC.map((item, i) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs font-space-grotesk font-bold mb-1.5">
                        <span className="text-white/90">{item.label}</span>
                        <span className="text-brand-light-blue">{item.marks} pts</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.marks * 4}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                          className="h-full rounded-full bg-brand-blue"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-off-white border-[2px] border-brand-navy rounded-3xl p-7">
                <div className="flex items-center gap-2 text-brand-blue font-space-grotesk font-bold text-xs uppercase tracking-[0.18em] mb-2">
                  <Sparkles className="w-4 h-4" />
                  Finalists → Top 3 Winners
                </div>
                <h4 className="text-xl font-black font-space-grotesk text-brand-navy mb-4">
                  Winning Teams (EVAM Labs Track)
                </h4>
                <div className="space-y-3">
                  {BTP_WINNERS.map((w) => (
                    <div
                      key={w.team}
                      className="rounded-2xl bg-white border border-brand-navy/15 p-4 flex items-start gap-3"
                    >
                      <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                        {w.medal}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-space-grotesk font-bold uppercase tracking-[0.16em] text-brand-blue">
                          {w.place}
                        </div>
                        <div className="text-lg font-black font-space-grotesk text-brand-navy leading-tight">
                          {w.team}
                        </div>
                        <p className="text-xs font-inter text-brand-navy/75 mt-1 leading-relaxed">
                          {w.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          ACT 4: KINETIC VISUAL ARCHIVE (FILMSTRIP / GRID)
         ========================================= */}
      <section className="bg-brand-navy text-white pt-36 pb-28 z-0 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue mb-3">
                05 / Visual Archive · {images.length} Curated Frames
              </p>
              <h2 className="text-4xl md:text-6xl font-black font-space-grotesk tracking-tighter">
                Captured Moments
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filmstrip / Grid Mode Switch */}
              <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/15">
                <button
                  type="button"
                  onClick={() => setGalleryMode("filmstrip")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    galleryMode === "filmstrip"
                      ? "bg-brand-blue text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  Filmstrip
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryMode("grid")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-space-grotesk font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    galleryMode === "grid"
                      ? "bg-brand-blue text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Grid
                </button>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-space-grotesk font-bold uppercase tracking-[0.18em] text-brand-light-blue hover:bg-white/10 transition-colors"
              >
                <Images className="w-4 h-4" />
                Full Gallery
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {galleryMode === "filmstrip" && images.length > 0 ? (
            <KineticFilmstrip images={images} onSwitchToGrid={() => setGalleryMode("grid")} />
          ) : (
            <PhotoArchiveGrid images={images} dark />
          )}
        </div>
      </section>
    </div>
  );
}

function KineticFilmstrip({ images, onSwitchToGrid }) {
  const half = Math.ceil(images.length / 2);
  const rowOne = images.slice(0, half);
  const rowTwo = images.slice(half);

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden py-2">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 42, repeat: Infinity }}
          className="flex gap-5 w-max hover:[animation-play-state:paused]"
        >
          {[...rowOne, ...rowOne].map((img, i) => (
            <button
              key={`r1-${img.id}-${i}`}
              type="button"
              onClick={onSwitchToGrid}
              className="group relative w-[72vw] sm:w-[320px] md:w-[380px] aspect-[3/2] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0A1128] cursor-pointer"
            >
              <img
                src={img.thumbUrl}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </motion.div>
      </div>

      {rowTwo.length > 0 && (
        <div className="relative overflow-hidden py-2">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ ease: "linear", duration: 46, repeat: Infinity }}
            className="flex gap-5 w-max"
          >
            {[...rowTwo, ...rowTwo].map((img, i) => (
              <button
                key={`r2-${img.id}-${i}`}
                type="button"
                onClick={onSwitchToGrid}
                className="group relative w-[72vw] sm:w-[320px] md:w-[380px] aspect-[3/2] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0A1128] cursor-pointer"
              >
                <img
                  src={img.thumbUrl}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </motion.div>
        </div>
      )}

      <p className="text-center text-xs font-inter text-white/50 pt-2">
        Click any frame or switch to <button type="button" onClick={onSwitchToGrid} className="underline text-brand-light-blue hover:text-white cursor-pointer">Grid view</button> to inspect photos full-screen.
      </p>
    </div>
  );
}
