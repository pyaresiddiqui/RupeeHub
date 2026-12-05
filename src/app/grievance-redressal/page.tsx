import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Grievance Redressal & Support",
  description:
    "How to raise a concern or grievance with PayConnect and how we aim to address it.",
  alternates: { canonical: "/grievance-redressal" },
};

const sections: LegalSection[] = [
  {
    heading: "Our commitment",
    body: [
      `${site.name} is committed to addressing concerns and grievances fairly, promptly and transparently. If something hasn't met your expectations, we want to hear about it and put it right wherever we can.`,
    ],
  },
  {
    heading: "How to raise a concern",
    body: [
      "You can raise a grievance or concern through any of the following channels:",
      {
        list: [
          `Email: ${site.contact.email}`,
          `Phone: ${site.contact.phone}`,
          `Post: ${site.name}, ${site.address.full}`,
        ],
      },
      "To help us respond effectively, please include your name, contact details and a clear description of your concern, along with any relevant information or reference details.",
    ],
  },
  {
    heading: "What happens next",
    body: [
      "When we receive your concern, we aim to:",
      {
        list: [
          "Acknowledge your communication within a reasonable timeframe.",
          "Review the details carefully and, where needed, request any additional information.",
          "Work towards a fair resolution and keep you informed of progress.",
        ],
      },
      "We try to resolve concerns as quickly as practical, recognising that some matters may take longer to investigate thoroughly.",
    ],
  },
  {
    heading: "Grievance contact",
    body: [
      `For grievances and support, the primary point of contact is the PayConnect team, reachable at ${site.contact.email} and ${site.contact.phone}. The business is operated by its proprietor, ${site.proprietor}.`,
    ],
  },
  {
    heading: "Escalation",
    body: [
      "If you feel your concern has not been addressed satisfactorily, you may request that it be escalated for further review. We will consider escalated matters carefully and respond as appropriate.",
    ],
  },
  {
    heading: "A note on scope",
    body: [
      "This page describes PayConnect's general approach to handling concerns relating to this website and our communications. Where a specific engagement or agreement includes its own support or grievance process, the terms of that agreement will apply.",
    ],
  },
];

export default function GrievancePage() {
  return (
    <LegalPage
      title="Grievance Redressal & Support"
      intro="We take concerns seriously. This page explains how to reach us with a grievance and how we aim to address it."
      lastUpdated="4 December 2026"
      crumbLabel="Grievance / Support"
      crumbHref="/grievance-redressal"
      sections={sections}
    />
  );
}
