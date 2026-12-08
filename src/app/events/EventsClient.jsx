"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EVENTS_DATA } from "@/constants/events";
import { ArrowRight, Calendar, MapPin, Clock, Images } from "lucide-react";
import PastEventsSection from "./PastEventsSection";

export function EventsClient({ heroImages = [] }) {
  const upcomingEvents = EVENTS_DATA.filter((event) => event.type === "Upcoming");
  const pastEvents = EVENTS_DATA.filter((event) => event.type === "Past");

  const stripImages = heroImages.length > 0 ? heroImages : [];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
      {/* Compact Editorial Hero with Auto-Scrolling Event Photography Backdrop */}
      <section className="relative bg-brand-navy text-white py-14 md:py-20 overflow-hidden rounded-b-[2.5rem] border-b-[3px] border-brand-navy">
        {/* Auto-scrolling horizontal photo strip behind text */}
        {stripImages.length > 0 && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center opacity-55">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 38, repeat: Infinity }}
              className="flex gap-4 w-max"
            >
              {[...stripImages, ...stripImages].map((img, idx) => (
                <div
                  key={`${img.id || idx}-${idx}`}
                  className="w-64 sm:w-80 aspect-[3/2] shrink-0 overflow-hidden rounded-xl border border-white/10"
                >
                  <img
                    src={img.thumbUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Dark Navy Vignette Overlay for crisp text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-navy/75 via-brand-navy/55 to-brand-navy/90 pointer-events-none" />

        <div className="container mx-auto px-4 text-center relative z-10 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-space-grotesk font-bold uppercase tracking-[0.24em] text-brand-light-blue mb-3"
          >
            ACM Student Chapter · VIT Bhopal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="text-5xl sm:text-6xl md:text-7xl font-black font-space-grotesk text-white mb-4 tracking-tighter leading-[0.92]"
          >
            Our <span className="text-brand-blue">Events</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl font-medium font-inter text-brand-light-blue/90 max-w-2xl mx-auto mb-7"
          >
            Workshops, hackathons, and seminars. Come build with us.
          </motion.p>

          {/* Compact Quick-Jump Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#recent"
              className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-blue hover:border-brand-blue transition-colors"
            >
              Recent Event
            </a>
            <a
              href="#past"
              className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-blue hover:border-brand-blue transition-colors"
            >
              Past Events
            </a>
            <a
              href="#upcoming"
              className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-blue hover:border-brand-blue transition-colors"
            >
              Upcoming
            </a>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-light-blue text-brand-navy text-xs font-space-grotesk font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              <Images className="w-3.5 h-3.5" />
              Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 md:py-16 bg-bg-light flex-1">
        <div className="container mx-auto px-4">
          {/* Recent Event */}
          <div id="recent" className="mb-20 scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy">
                Recent Event
              </h2>
              <div className="flex-1 h-[2px] bg-brand-navy/10 mt-2"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-brand-navy text-white rounded-3xl border-[3px] border-brand-navy p-8 md:p-12 shadow-brand relative overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-7">
                  <span className="inline-block text-xs font-space-grotesk font-bold uppercase tracking-[0.2em] text-brand-light-blue mb-3">
                    Flagship Event Recap · 10 &amp; 12 Sep 2026
                  </span>
                  <h3 className="text-4xl sm:text-5xl md:text-6xl font-black font-space-grotesk tracking-tighter mb-4">
                    Beyond <span className="text-brand-blue">the Prompt</span>
                  </h3>
                  <p className="text-base md:text-lg font-inter text-brand-light-blue/85 leading-relaxed mb-6 max-w-2xl">
                    A two-day MCP workshop and offline Agentic AI hackathon by ACM VIT
                    Bhopal × EVAM Labs. 105 Day 1 learners, 82 builders across 37 teams,
                    and an open-ended 137-corridor NYC &amp; DFW challenge.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href="/events/beyond-the-prompt"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-space-grotesk font-bold uppercase tracking-wider text-white hover:bg-brand-light-blue hover:text-brand-navy transition-colors"
                    >
                      Explore Event Recap
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/gallery"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-space-grotesk font-bold uppercase tracking-wider text-brand-light-blue hover:bg-white/10 transition-colors"
                    >
                      <Images className="w-4 h-4" />
                      Photo Gallery
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                    <div className="text-3xl font-black font-space-grotesk">105</div>
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-wider text-brand-light-blue mt-1">
                      Day 1 Learners
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                    <div className="text-3xl font-black font-space-grotesk">82</div>
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-wider text-brand-light-blue mt-1">
                      Hackers · 37 Teams
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                    <div className="text-3xl font-black font-space-grotesk">137</div>
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-wider text-brand-light-blue mt-1">
                      US Corridors
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                    <div className="text-3xl font-black font-space-grotesk">Top 3</div>
                    <div className="text-xs font-space-grotesk font-bold uppercase tracking-wider text-brand-light-blue mt-1">
                      EVAM Internships
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Past Events */}
          <div id="past" className="mb-20 scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy">
                Past Events
              </h2>
              <div className="flex-1 h-[2px] bg-brand-navy/10 mt-2"></div>
            </motion.div>

            <PastEventsSection pastEvents={pastEvents} />
          </div>

          {/* Upcoming Events */}
          <div id="upcoming" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-8"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy">
                Upcoming
              </h2>
              <div className="flex-1 h-[2px] bg-brand-navy/10 mt-2"></div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex flex-col bg-white rounded-3xl overflow-hidden shadow-brand border-[2px] border-brand-navy group hover:-translate-y-1 transition-transform"
                >
                  <div className="p-8 md:p-10 flex-1 flex flex-col">
                    <div className="self-start inline-block bg-brand-light-blue text-brand-navy px-3 py-1 font-bold border-[2px] border-brand-navy rounded-full text-sm mb-6">
                      {event.category}
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-black mb-6 leading-tight text-brand-navy group-hover:text-brand-blue transition-colors">
                      {event.title}
                    </h3>

                    <p className="font-medium text-brand-navy/70 leading-relaxed mb-8 flex-1">
                      {event.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 font-bold font-inter text-brand-navy/80 mb-8 bg-brand-off-white p-4 rounded-xl border border-brand-navy/10">
                      <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                        <Calendar className="w-5 h-5 text-brand-blue shrink-0" />
                        <span className="text-sm">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                        <Clock className="w-5 h-5 text-brand-blue shrink-0" />
                        <span className="text-sm">{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 col-span-2">
                        <MapPin className="w-5 h-5 text-brand-blue shrink-0" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    </div>

                    <div className="w-full py-3.5 px-6 rounded-full bg-brand-light-blue/60 border-[2px] border-dashed border-brand-navy/30 text-center font-space-grotesk font-bold text-sm uppercase tracking-widest text-brand-navy">
                      Announcement &amp; Registrations Dropping Soon
                    </div>
                  </div>
                </motion.div>
              ))}

              {upcomingEvents.length === 0 && (
                <div className="col-span-2 p-12 text-center bg-white rounded-3xl border-[2px] border-dashed border-brand-navy/20">
                  <p className="font-bold text-xl text-brand-navy/60">
                    No upcoming events currently scheduled. Check back soon!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
