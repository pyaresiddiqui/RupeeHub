import {
  Code2,
  Workflow,
  LayoutDashboard,
  Globe,
  Smartphone,
  Bot,
  BarChart3,
  ArrowDown,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const capabilities = [
  { icon: Code2, label: "API integrations" },
  { icon: Workflow, label: "Payment workflows" },
  { icon: LayoutDashboard, label: "Dashboard experiences" },
  { icon: Globe, label: "Web applications" },
  { icon: Smartphone, label: "Mobile integrations" },
  { icon: Bot, label: "Automated processes" },
];

export function Technology() {
  return (
    <Section id="technology" tone="paper" spacing="lg" className="overflow-hidden">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left */}
        <div>
          <SectionHeading
            eyebrow="Technology & Integration"
            title="A technology foundation designed to connect"
            description="From APIs and automated workflows to dashboards and analytics, our focus is connecting payments cleanly into the products and systems businesses already rely on."
          />

          <Reveal className="mt-9 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 border-b border-line py-3.5 text-[0.95rem] text-ink"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-cobalt-600" strokeWidth={1.75} />
                {label}
              </div>
            ))}
          </Reveal>
        </div>

        {/* Right — light architecture diagram */}
        <Reveal delay={0.05}>
          <ArchitectureDiagram />
        </Reveal>
      </div>
    </Section>
  );
}

function ArchitectureDiagram() {
  const channels = ["Web", "Mobile", "POS"];
  const outcomes = [
    { icon: BarChart3, label: "Analytics" },
    { icon: LayoutDashboard, label: "Dashboards" },
    { icon: Workflow, label: "Settlement" },
  ];

  return (
    <div className="rounded-2xl border border-line bg-canvas p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
          Channels
        </span>
        <span className="text-[0.68rem] uppercase tracking-eyebrow text-muted">Illustrative</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {channels.map((c) => (
          <div
            key={c}
            className="rounded-lg border border-line bg-paper py-3 text-center text-sm font-medium text-ink shadow-xs"
          >
            {c}
          </div>
        ))}
      </div>

      <div className="flex justify-center py-2">
        <ArrowDown className="h-4 w-4 text-cobalt-400" />
      </div>

      {/* core */}
      <div className="rounded-xl border border-cobalt-200 bg-gradient-to-br from-cobalt-50 to-cobalt-100/60 p-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <Code2 className="h-4.5 w-4.5 text-cobalt-600" />
          <span className="text-sm font-semibold text-ink">PayConnect API Layer</span>
        </div>
        <p className="mt-1 text-[0.8rem] text-slate">Integration · Workflows · Automation</p>
      </div>

      <div className="flex justify-center py-2">
        <ArrowDown className="h-4 w-4 text-cobalt-400" />
      </div>

      <span className="text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
        Business outcomes
      </span>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {outcomes.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1.5 rounded-lg border border-line bg-paper py-3 shadow-xs"
          >
            <Icon className="h-4.5 w-4.5 text-cobalt-600" strokeWidth={1.75} />
            <span className="text-[0.8rem] text-slate">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
