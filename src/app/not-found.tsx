import type { Metadata } from "next";
import { Home, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center border-b border-line bg-canvas">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      <Container className="relative text-center">
        <p className="font-display text-7xl font-semibold tracking-tightest text-ink sm:text-8xl">404</p>
        <h1 className="mt-5 text-2xl font-semibold text-ink sm:text-3xl">
          This page couldn&apos;t be found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate">
          The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" icon={Home} iconPosition="left">
            Back to home
          </Button>
          <Button href="/solutions" variant="secondary" size="lg" icon={ArrowRight}>
            Explore solutions
          </Button>
        </div>
      </Container>
    </section>
  );
}
