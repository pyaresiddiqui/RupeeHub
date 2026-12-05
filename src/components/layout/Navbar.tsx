"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { mainNav, site, type NavItem } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]) && href !== "/";

  const solid = scrolled || mobileOpen;
  // Only the homepage has a dark gradient hero behind the fixed navbar.
  const onDark = pathname === "/" && !solid;

  const handleEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-line bg-canvas/85 backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/70"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-6 lg:px-8">
        {/* Brand — full lockup on light, white badge + wordmark on the dark hero */}
        {onDark ? (
          <Link href="/" aria-label={`${site.name} — home`} className="inline-flex items-center gap-2.5">
            <Image
              src={site.logo.symbol}
              alt=""
              width={512}
              height={512}
              priority
              className="h-8 w-8 rounded-lg"
            />
            <span className="font-display text-[1.15rem] font-semibold tracking-tight text-white">
              PayConnect
            </span>
          </Link>
        ) : (
          <Logo priority href="/" />
        )}

        {/* Desktop nav */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => (
            <NavDesktopItem
              key={item.label}
              item={item}
              active={isActive(item.href)}
              open={openDropdown === item.label}
              onDark={onDark}
              onEnter={handleEnter}
              onLeave={handleLeave}
            />
          ))}
        </ul>

        {/* Desktop CTA — single compact action */}
        <div className="hidden lg:flex">
          {onDark ? (
            <Button
              href="/contact"
              size="sm"
              variant="secondary"
              className="border-white/30 bg-white/10 text-white backdrop-blur hover:border-white/55 hover:bg-white/20"
            >
              Get in Touch
            </Button>
          ) : (
            <Button href="/contact" size="sm">
              Get in Touch
            </Button>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden",
            onDark
              ? "border-white/25 bg-white/10 text-white backdrop-blur"
              : "border-line bg-paper text-ink"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            animate={prefersReduced ? undefined : { opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line bg-canvas lg:hidden"
          >
            <div className="max-h-[calc(100dvh-68px)] overflow-y-auto px-6 pb-8 pt-2">
              <ul className="flex flex-col">
                {mainNav.map((item) => (
                  <MobileNavItem key={item.label} item={item} onNavigate={() => setMobileOpen(false)} />
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-2.5">
                <Button href="/partners" variant="secondary" size="md">
                  Partner With Us
                </Button>
                <Button href="/contact" size="md">
                  Get in Touch
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavDesktopItem({
  item,
  active,
  open,
  onDark,
  onEnter,
  onLeave,
}: {
  item: NavItem;
  active: boolean;
  open: boolean;
  onDark: boolean;
  onEnter: (label: string) => void;
  onLeave: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const hasChildren = !!item.children?.length;

  const linkColor = (isOn: boolean) =>
    onDark
      ? isOn
        ? "text-white"
        : "text-white/75 hover:text-white"
      : isOn
        ? "text-ink"
        : "text-ink/70 hover:text-ink";

  if (!hasChildren) {
    return (
      <li>
        <Link
          href={item.href}
          className={cn("rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors", linkColor(active))}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="relative" onMouseEnter={() => onEnter(item.label)} onMouseLeave={onLeave}>
      <Link
        href={item.href}
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
          linkColor(active || open)
        )}
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            onDark ? "text-white/60" : "text-muted",
            open && "rotate-180"
          )}
          aria-hidden
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 6 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 top-full pt-3"
          >
            <div className="w-[300px] overflow-hidden rounded-xl border border-line bg-paper p-1.5 shadow-md">
              {item.children!.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-canvas"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong transition-colors group-hover:bg-cobalt-600"
                    aria-hidden
                  />
                  <span className="flex flex-col">
                    <span className="text-[0.9rem] font-medium text-ink">{child.label}</span>
                    {child.description && (
                      <span className="text-xs text-muted">{child.description}</span>
                    )}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileNavItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const hasChildren = !!item.children?.length;

  if (!hasChildren) {
    return (
      <li className="border-b border-line">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="flex items-center justify-between py-3.5 text-[1.05rem] font-medium text-ink"
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3.5 text-[1.05rem] font-medium text-ink"
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown className={cn("h-5 w-5 text-muted transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {item.children!.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onNavigate}
                  className="block py-2.5 pl-4 text-[0.95rem] text-slate hover:text-cobalt-600"
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
