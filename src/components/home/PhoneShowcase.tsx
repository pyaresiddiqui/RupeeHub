"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  QrCode,
  Send,
  Landmark,
  Wallet,
  Plus,
  ArrowUpRight,
} from "lucide-react";

/**
 * Hero visual: a premium, clearly-illustrative PayConnect app mockup.
 *
 * This is a design mockup — every figure shown is placeholder/demo data and the
 * frame is labelled "Illustrative product UI". No real balances, customers or
 * transaction volumes are represented.
 */

const actions = [
  { icon: Send, label: "Pay" },
  { icon: QrCode, label: "Collect" },
  { icon: Wallet, label: "UPI" },
  { icon: Plus, label: "More" },
];

const activity = [
  { name: "Order #4821", method: "UPI · Collected", amount: "+ ₹ 1,250" },
  { name: "Payout — Vendor", method: "Bank transfer", amount: "− ₹ 3,400" },
  { name: "Order #4820", method: "Card · Captured", amount: "+ ₹ 899" },
];

export function PhoneShowcase() {
  const reduced = useReducedMotion();

  const floatProps = reduced
    ? {}
    : {
        animate: { y: [0, -10, 0] },
        transition: { duration: 6.5, repeat: Infinity, ease: "easeInOut" as const },
      };

  const chipIn = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12, scale: 0.96 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        };

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* glow behind the device */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt-500/25 blur-[90px]"
      />

      <motion.div
        {...floatProps}
        className="relative mx-auto w-[278px] rounded-[2.6rem] border border-white/15 bg-[#0b1024] p-[10px] shadow-[0_44px_90px_-28px_rgba(2,6,23,0.75)] sm:w-[300px]"
      >
        {/* side buttons */}
        <span aria-hidden className="absolute -left-[3px] top-28 h-14 w-[3px] rounded-l bg-white/10" />
        <span aria-hidden className="absolute -right-[3px] top-24 h-10 w-[3px] rounded-r bg-white/10" />

        {/* screen */}
        <div className="relative overflow-hidden rounded-[2.05rem] bg-[#F4F5FA]">
          {/* dynamic island */}
          <div className="absolute left-1/2 top-2.5 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />

          <div className="px-5 pb-6 pt-9">
            {/* status bar */}
            <div className="flex items-center justify-between text-[0.6rem] font-semibold text-ink/70">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2.5 rounded-sm bg-ink/50" />
                <span className="h-2 w-2.5 rounded-sm bg-ink/50" />
                <span className="h-2 w-3.5 rounded-[3px] border border-ink/40" />
              </span>
            </div>

            {/* header */}
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cobalt-600 text-[0.72rem] font-bold text-white">
                  PC
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.6rem] uppercase tracking-wide text-muted">
                    PayConnect
                  </span>
                  <span className="block text-[0.82rem] font-semibold text-ink">Merchant</span>
                </span>
              </div>
              <span className="rounded-full border border-line-strong/70 bg-white px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wide text-muted">
                Demo
              </span>
            </div>

            {/* balance card */}
            <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-cobalt-600 via-cobalt-700 to-[#3a1f8f] p-4 text-white shadow-md">
              <div
                aria-hidden
                className="absolute -right-6 -top-10 h-28 w-28 rounded-full bg-white/10 blur-md"
              />
              <span className="text-[0.6rem] uppercase tracking-wide text-white/70">
                Available balance
              </span>
              <div className="mt-1 flex items-end justify-between">
                <span className="text-2xl font-semibold tracking-tight">₹ 2,48,500</span>
                <Wallet className="h-5 w-5 text-white/70" strokeWidth={1.75} />
              </div>
              <div className="mt-4 flex items-center justify-between text-[0.62rem] text-white/80">
                <span className="font-mono tracking-widest">•••• •••• 8862</span>
                <span className="font-medium">PayConnect</span>
              </div>
            </div>

            {/* quick actions */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {actions.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <span className="flex h-11 w-full items-center justify-center rounded-xl border border-line bg-white text-cobalt-600">
                    <Icon className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <span className="text-[0.58rem] font-medium text-slate">{label}</span>
                </div>
              ))}
            </div>

            {/* activity */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[0.68rem] font-semibold text-ink">Recent activity</span>
              <span className="text-[0.58rem] font-medium text-cobalt-600">View all</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {activity.map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-xl border border-line bg-white px-2.5 py-2"
                >
                  <span className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-canvas text-slate-light">
                      <Landmark className="h-3 w-3" strokeWidth={1.9} />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[0.62rem] font-semibold text-ink">{row.name}</span>
                      <span className="block text-[0.52rem] text-muted">{row.method}</span>
                    </span>
                  </span>
                  <span
                    className={
                      "text-[0.62rem] font-semibold " +
                      (row.amount.startsWith("+") ? "text-emerald-600" : "text-ink")
                    }
                  >
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating accent chips — sm+ only to keep mobile clean */}
      <motion.div
        {...chipIn(0.5)}
        className="absolute -left-4 top-24 z-20 hidden items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 shadow-lg sm:flex"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.6rem] text-muted">Payment received</span>
          <span className="block text-[0.72rem] font-semibold text-ink">+ ₹ 1,250.00</span>
        </span>
      </motion.div>

      <motion.div
        {...chipIn(0.72)}
        className="absolute -right-5 bottom-20 z-20 hidden items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 shadow-lg sm:flex"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt-50 text-cobalt-600">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.6rem] text-muted">Settled to bank</span>
          <span className="block text-[0.72rem] font-semibold text-ink">Instant · 24×7</span>
        </span>
      </motion.div>

      {/* illustrative label */}
      <p className="mt-6 text-center text-[0.7rem] font-medium uppercase tracking-eyebrow text-white/45">
        Illustrative product UI
      </p>
    </div>
  );
}
