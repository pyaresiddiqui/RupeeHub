"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Wallet, Check, ArrowUpRight, QrCode, Smartphone, CreditCard } from "lucide-react";

/**
 * Hero visual — a layered, clearly-illustrative RupeeHub payment composition.
 * Floating payment cards, a glass analytics panel with an animated volume chart,
 * and live-looking payment activity chips. All sample data is demonstrative.
 *
 * Each element nests two motion layers: an OUTER layer that handles the staggered
 * entrance (driven by the parent's variants) and an INNER layer that runs a gentle
 * perpetual float — keeping the two animations from clobbering each other.
 */
export function HeroVisual() {
  const prefersReduced = useReducedMotion();

  const rise: Variants = prefersReduced
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      };

  const floatTransition = (amp: number) =>
    prefersReduced ? undefined : { y: [0, -amp, 0] as number[] };

  const floatSpring = (dur: number, delay: number) =>
    prefersReduced
      ? undefined
      : { duration: dur, delay, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.14, delayChildren: 0.1 }}
      className="relative mx-auto aspect-[5/6] w-full max-w-[460px] select-none sm:aspect-[6/6] lg:max-w-[540px]"
      aria-hidden
    >
      {/* Soft vermilion bloom + concentric rings for depth */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt-500/25 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

      {/* ── Analytics glass panel (back layer) ── */}
      <motion.div variants={rise} className="absolute right-0 top-[4%] w-[66%]">
        <motion.div
          animate={floatTransition(10)}
          transition={floatSpring(7, 0)}
          className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md"
          style={{ boxShadow: "0 30px 70px -30px rgba(0,0,0,0.6)" }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[0.62rem] font-medium uppercase tracking-wider text-white/55">
              Payment volume
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-cobalt-500/20 px-1.5 py-0.5 text-[0.6rem] font-semibold text-cobalt-300">
              <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
              18.2%
            </span>
          </div>
          <div className="mt-1 text-[1.45rem] font-semibold tracking-tight text-white">₹ 18.4L</div>

          <svg viewBox="0 0 300 96" className="mt-2 h-20 w-full overflow-visible" role="img">
            <defs>
              <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EC4A12" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#EC4A12" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFA573" />
                <stop offset="100%" stopColor="#EC4A12" />
              </linearGradient>
            </defs>
            <path
              d="M0,74 C34,58 56,66 86,46 C116,27 142,52 172,34 C204,15 232,40 270,14 L300,8 L300,96 L0,96 Z"
              fill="url(#heroArea)"
            />
            <path
              d="M0,74 C34,58 56,66 86,46 C116,27 142,52 172,34 C204,15 232,40 270,14 L300,8"
              fill="none"
              stroke="url(#heroLine)"
              strokeWidth={2.5}
              strokeLinecap="round"
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: prefersReduced ? 0 : 1,
                animation: prefersReduced ? undefined : "hero-draw 1.5s ease-in-out 0.5s forwards",
              }}
            />
            <circle cx={300} cy={8} r={3.5} fill="#fff" />
          </svg>

          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            {[
              { k: "Success", v: "98.6%" },
              { k: "Settled", v: "24×7" },
              { k: "Methods", v: "20+" },
            ].map((s) => (
              <div key={s.k}>
                <div className="text-[0.78rem] font-semibold text-white">{s.v}</div>
                <div className="text-[0.56rem] uppercase tracking-wide text-white/45">{s.k}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── Ghost card (depth behind primary) ── */}
      <motion.div
        variants={rise}
        className="absolute bottom-[20%] left-[2%] h-[32%] w-[58%]"
      >
        <motion.div
          animate={floatTransition(8)}
          transition={floatSpring(8, 0.4)}
          className="h-full w-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
          style={{ rotate: -9 }}
        />
      </motion.div>

      {/* ── Primary payment card ── */}
      <motion.div variants={rise} className="absolute bottom-[14%] left-0 w-[70%]">
        <motion.div
          animate={floatTransition(14)}
          transition={floatSpring(6.5, 0.2)}
          className="relative overflow-hidden rounded-2xl p-[18px] text-white"
          style={{
            rotate: -4,
            backgroundImage: "linear-gradient(135deg, #FB5E1C 0%, #EC4A12 46%, #7a1405 100%)",
            boxShadow: "0 40px 80px -28px rgba(236,74,18,0.55)",
          }}
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/15 blur-md" />
          <div className="flex items-center justify-between">
            <span className="text-[0.62rem] font-semibold uppercase tracking-wider text-white/85">
              RupeeHub
            </span>
            <Wallet className="h-4 w-4 text-white/85" strokeWidth={1.75} />
          </div>
          <div className="mt-5 h-6 w-9 rounded-md bg-gradient-to-br from-amber-200/90 to-amber-400/80" />
          <div className="mt-4 font-mono text-[0.8rem] tracking-[0.18em] text-white/90">
            5241 •••• •••• 8862
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <div className="text-[0.52rem] uppercase tracking-wide text-white/60">Balance</div>
              <div className="text-[1.15rem] font-semibold tracking-tight">₹ 2,48,500</div>
            </div>
            <CreditCard className="h-5 w-5 text-white/70" strokeWidth={1.5} />
          </div>
        </motion.div>
      </motion.div>

      {/* ── Floating "payment received" toast ── */}
      <motion.div variants={rise} className="absolute left-[4%] top-[1%]">
        <motion.div
          animate={floatTransition(9)}
          transition={floatSpring(5.5, 0.6)}
          className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#1b1510]/80 px-3 py-2 backdrop-blur-md"
          style={{ boxShadow: "0 20px 44px -20px rgba(0,0,0,0.6)" }}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt-500/20 text-cobalt-300">
            <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.58rem] uppercase tracking-wide text-white/50">
              Payment received
            </span>
            <span className="block text-[0.82rem] font-semibold text-white">+ ₹ 1,250.00</span>
          </span>
        </motion.div>
      </motion.div>

      {/* ── Method chips ── */}
      <motion.div variants={rise} className="absolute bottom-[3%] right-[4%]">
        <motion.div
          animate={floatTransition(11)}
          transition={floatSpring(7.5, 0.8)}
          className="flex items-center gap-2"
        >
          {[
            { Icon: Smartphone, label: "UPI" },
            { Icon: QrCode, label: "QR" },
          ].map(({ Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.07] px-2.5 py-1.5 text-[0.68rem] font-semibold text-white/85 backdrop-blur-md"
            >
              <Icon className="h-3.5 w-3.5 text-cobalt-300" strokeWidth={2} />
              {label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
