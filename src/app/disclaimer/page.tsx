import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important information about the content presented on the PayConnect website and its limitations.",
  alternates: { canonical: "/disclaimer" },
};

const sections: LegalSection[] = [
  {
    heading: "General information only",
    body: [
      `The information provided on the ${site.name} website is for general informational purposes only. While we endeavour to keep the information accurate and current, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability or availability of the website or its content.`,
    ],
  },
  {
    heading: "No professional advice",
    body: [
      "Nothing on this website constitutes financial, investment, legal, tax or other professional advice. You should not act, or refrain from acting, on the basis of content on this website without seeking appropriate professional guidance relevant to your circumstances.",
    ],
  },
  {
    heading: "Description of services",
    body: [
      "References to solutions, services and capabilities describe PayConnect's areas of focus and the intended direction of its offering. They are not a confirmation that every service described is currently available.",
      "The availability, features and scope of any specific service are confirmed directly with each business, subject to applicable agreements and permissions.",
    ],
  },
  {
    heading: "No regulatory or banking claims",
    body: [
      "Unless explicitly and verifiably stated, nothing on this website should be interpreted as a claim of regulatory authorisation, banking licence, or formal partnership with any bank, payment network or regulatory authority.",
      "Any such status, where it exists, will be stated clearly and supported by verifiable information.",
    ],
  },
  {
    heading: "Illustrative content",
    body: [
      "Any dashboards, figures, charts or interface visuals shown on this website are illustrative and for demonstration purposes only. They do not represent actual transactions, customers, performance or results.",
    ],
  },
  {
    heading: "External links",
    body: [
      "This website may contain links to external websites that are not provided or maintained by PayConnect. We do not guarantee the accuracy, relevance or completeness of any information on external websites.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "PayConnect will not be liable for any loss or damage, including without limitation indirect or consequential loss, arising from the use of, or reliance on, information presented on this website.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `If you have any questions regarding this Disclaimer, please contact ${site.name} at ${site.contact.email} or ${site.contact.phone}.`,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="Please read this disclaimer carefully. It explains the nature and limitations of the content presented on this website."
      lastUpdated="4 December 2026"
      crumbLabel="Disclaimer"
      crumbHref="/disclaimer"
      sections={sections}
    />
  );
}
