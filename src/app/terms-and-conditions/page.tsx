import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing your use of the PayConnect website and the information presented on it.",
  alternates: { canonical: "/terms-and-conditions" },
};

const sections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: [
      `These Terms & Conditions ("Terms") govern your access to and use of the ${site.name} website. By accessing or using this website, you agree to be bound by these Terms. If you do not agree, please do not use the website.`,
    ],
  },
  {
    heading: "About PayConnect",
    body: [
      `${site.name} is a financial technology-focused business (Proprietor: ${site.proprietor}). References on this website to solutions and capabilities describe PayConnect's areas of focus and the direction of its offering. The availability and exact scope of any specific service are confirmed directly with each business.`,
    ],
  },
  {
    heading: "Use of the website",
    body: [
      "You agree to use this website lawfully and responsibly. In particular, you agree not to:",
      {
        list: [
          "Use the website in any way that breaches applicable laws or regulations.",
          "Attempt to gain unauthorised access to the website, its systems or networks.",
          "Interfere with or disrupt the website's operation or security.",
          "Submit false, misleading or unlawful information through our forms.",
        ],
      },
    ],
  },
  {
    heading: "Information on this website",
    body: [
      "The content on this website is provided for general information purposes. While we aim to keep it accurate and up to date, we make no warranties that the content is complete, current or error-free.",
      "Nothing on this website constitutes financial, legal or professional advice, and it should not be relied upon as such.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      `The content, branding, logos, design and materials on this website are the property of ${site.name} or its licensors and are protected by applicable intellectual property laws. You may not reproduce, distribute or use them without prior written permission, except as permitted by law.`,
    ],
  },
  {
    heading: "Enquiries and communications",
    body: [
      "Submitting an enquiry or form does not create any contract or obligation on either party. Any engagement between you and PayConnect is subject to a separate, mutually agreed arrangement.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the maximum extent permitted by law, PayConnect shall not be liable for any indirect, incidental or consequential loss arising from your use of, or inability to use, this website or any content on it.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This website may link to third-party websites. We are not responsible for the content, products or practices of those websites, and such links do not imply endorsement.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these Terms from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These Terms are governed by the laws of India. Any disputes arising in connection with these Terms or the website shall be subject to the jurisdiction of the appropriate courts in India.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `For questions about these Terms, contact ${site.name} at ${site.contact.email} or ${site.contact.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms govern your use of the PayConnect website. Please read them carefully before using the site."
      lastUpdated="4 December 2026"
      crumbLabel="Terms & Conditions"
      crumbHref="/terms-and-conditions"
      sections={sections}
    />
  );
}
