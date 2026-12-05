"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PhoneShowcase } from "./PhoneShowcase";

const indicators = [
  "Business-focused technology",
  "Secure-by-design approach",
  "Scalable solutions",
];

export function Hero() {
  const prefersReduced = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item: Variants = prefersReduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
      };

  return (
    <section className="relative isolate overflow-hidden hero-aurora text-white">
      {/* faint engineering grid + soft glow, contained to the hero */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] -top-24 -z-10 h-[38rem] w-[38rem] rounded-full bg-violet-500/20 blur-[130px]"
      />

      <Container className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          {/* Left — headline */}
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-white/70"
            >
              <span className="h-px w-7 bg-white/40" />
              Powering Payments · Connecting Businesses
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-7 text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-tightest text-white sm:text-[3.5rem] lg:text-[4.1rem]"
            >
              Financial Technology
              <br />
              Built for Business.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/75"
            >
              Smarter digital payment experiences and connected financial technology to help
              businesses move forward.
            </motion.p>

            {/* Single, quiet action — no stacked CTA buttons in the hero */}
            <motion.div variants={item} className="mt-9">
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-2 text-[0.95rem] font-semibold text-white"
              >
                <span className="border-b border-white/35 pb-0.5 transition-colors group-hover:border-white">
                  Explore our solutions
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Trust strip — hairline separated, on gradient */}
            <motion.ul
              variants={item}
              className="mt-9 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/70 sm:mt-12 sm:flex-row sm:items-center sm:gap-0"
            >
              {indicators.map((label, i) => (
                <li key={label} className={i > 0 ? "sm:ml-5 sm:border-l sm:border-white/15 sm:pl-5" : ""}>
                  <span className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-white/50" />
                    {label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right — illustrative app mockup */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
            animate={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.15 }}
            className="relative"
          >
            <PhoneShowcase />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
