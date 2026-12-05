"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Smartphone, CreditCard, QrCode, Building2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const rails = [
  { icon: Smartphone, label: "UPI & mobile" },
  { icon: CreditCard, label: "Cards" },
  { icon: QrCode, label: "QR & links" },
  { icon: Building2, label: "Bank transfers" },
];

// Node coordinates (% of the frame) for the connected-network overlay.
const nodes = [
  { x: 18, y: 26 },
  { x: 48, y: 16 },
  { x: 82, y: 30 },
  { x: 30, y: 70 },
  { x: 66, y: 76 },
  { x: 88, y: 60 },
];
const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [1, 4],
  [2, 5],
];

export function GlobalPayments() {
  const reduced = useReducedMotion();

  return (
    <Section tone="dark" spacing="lg" className="overflow-hidden">
      <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        {/* Left — copy */}
        <div>
          <span className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-300">
            <span className="h-px w-6 bg-cobalt-300/50" />
            Connected Payments
          </span>
          <Reveal>
            <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.1] tracking-tightest text-white sm:text-[2.6rem]">
              Connecting businesses to a world of digital payments.
            </h2>
          </Reveal>
          <Reveal className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/70">
            <p>
              Payments today flow across many rails, channels and systems. PayConnect&apos;s focus is
              bringing them together into connected experiences — so money, data and businesses stay
              in sync.
            </p>
          </Reveal>

          <Reveal className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md">
            {rails.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/85"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-cobalt-300" strokeWidth={1.75} />
                {label}
              </div>
            ))}
          </Reveal>

          <p className="mt-6 text-[0.75rem] uppercase tracking-eyebrow text-white/40">
            Illustrative technology concept
          </p>
        </div>

        {/* Right — connected-network visual over a skyline */}
        <Reveal delay={0.05} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-lg">
            <Image
              src="/images/global-network.jpg"
              alt="A connected business cityscape at night"
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/55 to-[#0B1120]/25" />

            {/* node + link overlay */}
            <svg viewBox="0 0 100 75" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
              {links.map(([a, b], i) => {
                const na = nodes[a];
                const nb = nodes[b];
                return (
                  <line
                    key={i}
                    x1={na.x}
                    y1={na.y * 0.75}
                    x2={nb.x}
                    y2={nb.y * 0.75}
                    stroke="rgba(147,170,255,0.5)"
                    strokeWidth={0.3}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
              {nodes.map((n, i) => (
                <g key={i}>
                  {!reduced && (
                    <motion.circle
                      cx={n.x}
                      cy={n.y * 0.75}
                      r={1.4}
                      fill="rgba(129,160,255,0.9)"
                      vectorEffect="non-scaling-stroke"
                      initial={{ opacity: 0.3, scale: 1 }}
                      animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] }}
                      transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
                      style={{ transformOrigin: `${n.x}px ${n.y * 0.75}px` }}
                    />
                  )}
                  <circle cx={n.x} cy={n.y * 0.75} r={0.7} fill="#fff" vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </svg>

            {/* floating caption chip */}
            <div className="absolute bottom-4 left-4 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-[0.7rem] font-medium text-white backdrop-blur-sm">
              One connected payment layer
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
