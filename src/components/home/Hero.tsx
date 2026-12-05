"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "./HeroVisual";

const indicators = [
  "Business-focused technology",
  "Secure by design",
  "Built to scale",
];

export function Hero() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle scroll-based parallax — the visual and the oversized glyph drift
  // at different rates to create layered depth as the page scrolls.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -72]);
  const glyphY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 40]);

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const item: Variants = prefersReduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden hero-aurora text-white"
    >
      {/* Layered background — bespoke, not a flat gradient */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      {/* Oversized ghost rupee glyph for editorial depth */}
      <motion.span
        aria-hidden
        style={{ y: glyphY }}
        className="pointer-events-none absolute -left-10 top-1/2 -z-10 -translate-y-1/2 select-none font-display text-[26rem] font-bold leading-none text-white/[0.035] sm:text-[34rem] lg:-left-16 lg:text-[42rem]"
      >
        ₹
      </motion.span>

      <Container className="relative pt-32 pb-24 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Left — oversized editorial headline */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            style={{ y: copyY }}
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cobalt-300"
            >
              <span className="h-px w-8 bg-cobalt-400/60" />
              Financial Technology · Digital Payments
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-7 text-balance font-display font-semibold tracking-tightest text-white"
              style={{ lineHeight: 0.98 }}
            >
              <span className="block text-[3rem] sm:text-[4rem] lg:text-[5.1rem]">Powering</span>
              <span className="block text-[3rem] sm:text-[4rem] lg:text-[5.1rem]">the Future of</span>
              <span className="mt-1 block bg-gradient-to-r from-cobalt-300 via-cobalt-400 to-cobalt-600 bg-clip-text text-[3rem] text-transparent sm:text-[4rem] lg:text-[5.1rem]">
                Digital Payments.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-lg text-pretty text-lg leading-relaxed text-white/70"
            >
              Smarter financial technology designed to simplify payments, empower businesses and
              create seamless digital experiences.
            </motion.p>

            {/* Hairline metric strip — informational, not interactive */}
            <motion.ul
              variants={item}
              className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:gap-0"
            >
              {indicators.map((label, i) => (
                <li
                  key={label}
                  className={i > 0 ? "sm:ml-5 sm:border-l sm:border-white/12 sm:pl-5" : ""}
                >
                  <span className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-cobalt-400" />
                    {label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right — layered animated payment composition */}
          <motion.div style={{ y: visualY }} className="relative">
            <HeroVisual />
          </motion.div>
        </div>
      </Container>

      {/* Quiet scroll cue — a line, not a button */}
      <motion.div
        aria-hidden
        initial={prefersReduced ? undefined : { opacity: 0 }}
        animate={prefersReduced ? undefined : { opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-white/40">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-cobalt-400"
            animate={prefersReduced ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
