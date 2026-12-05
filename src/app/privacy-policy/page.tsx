import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PayConnect collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy-policy" },
};

const sections: LegalSection[] = [
  {
    heading: "Introduction",
    body: [
      `This Privacy Policy explains how ${site.name} ("PayConnect", "we", "us" or "our") handles information collected through this website. We are committed to respecting your privacy and handling your information responsibly.`,
      "By using this website or submitting information through our forms, you agree to the practices described in this policy.",
    ],
  },
  {
    heading: "Information we collect",
    body: [
      "We collect information that you choose to provide and limited technical information that helps the website function.",
      {
        list: [
          "Contact details you submit through our forms, such as your name, business email, phone number and company name.",
          "The content of any message or enquiry you send to us.",
          "Partnership details you provide, such as business type and partnership interest.",
          "Basic technical information (such as browser type and general usage) that may be collected to keep the website secure and working well.",
        ],
      },
    ],
  },
  {
    heading: "How we use your information",
    body: [
      "We use the information you provide for clear, limited purposes:",
      {
        list: [
          "To respond to your enquiries and communicate with you about your request.",
          "To explore and manage potential business or partnership opportunities.",
          "To improve our website, services and the experience we offer.",
          "To comply with applicable legal and regulatory obligations.",
        ],
      },
      "We do not sell your personal information.",
    ],
  },
  {
    heading: "How we share information",
    body: [
      "We treat your information as confidential. We may share it only in limited circumstances:",
      {
        list: [
          "With service providers who help us operate the website or communicate with you, under appropriate confidentiality arrangements.",
          "Where required by law, regulation or a valid legal request.",
          "To protect the rights, safety or property of PayConnect, our users or others.",
        ],
      },
    ],
  },
  {
    heading: "Data retention",
    body: [
      "We retain the information you provide only for as long as necessary to fulfil the purposes described in this policy, or as required by applicable law. When information is no longer needed, we take reasonable steps to remove or anonymise it.",
    ],
  },
  {
    heading: "Security",
    body: [
      "We take reasonable technical and organisational measures to protect the information you share with us. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Your choices and rights",
    body: [
      "You may contact us to ask about the information you have shared, request corrections, or ask that we remove it, subject to any legal obligations we may have to retain it.",
      `To make such a request, contact us at ${site.contact.email}.`,
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of those third parties, and we encourage you to review their policies.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.",
    ],
  },
  {
    heading: "Contact us",
    body: [
      `If you have questions about this Privacy Policy or how your information is handled, contact ${site.name} at ${site.contact.email} or ${site.contact.phone}. Our registered business address is ${site.address.full}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy matters to us. This policy explains what information we collect through this website and how we use and protect it."
      lastUpdated="4 December 2026"
      crumbLabel="Privacy Policy"
      crumbHref="/privacy-policy"
      sections={sections}
    />
  );
}
