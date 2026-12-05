/**
 * Solution catalogue.
 *
 * NOTE FOR THE OWNER: These are proposed service categories that shape the
 * brand's offering. They are not a confirmation that every service is live
 * today. Set `available: true` only for services PayConnect actually offers
 * and is permitted to offer. Cards and pages render for every entry, but you
 * can filter by `available` wherever you want to publish only verified ones.
 */

import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  Smartphone,
  Wallet,
  Plug,
  Store,
  Building2,
  Code2,
  Workflow,
  Lightbulb,
  Layers,
} from "lucide-react";

export type SolutionCapability = {
  title: string;
  description: string;
};

export type SolutionStep = {
  title: string;
  description: string;
};

export type SolutionFaq = {
  question: string;
  answer: string;
};

export type Solution = {
  slug: string;
  /** Short title for cards and nav. */
  title: string;
  /** Longer title for the detail page hero. */
  headline: string;
  icon: LucideIcon;
  /** One-line summary for cards. */
  summary: string;
  /** Intro paragraph for the detail page. */
  overview: string;
  capabilities: SolutionCapability[];
  benefits: string[];
  howItWorks: SolutionStep[];
  integrations: string[];
  faqs: SolutionFaq[];
  /** Whether a dedicated route exists for this solution. */
  hasPage: boolean;
  /** Set true only for services actually offered & permitted. */
  available: boolean;
};

export const solutions: Solution[] = [
  {
    slug: "payment-gateway",
    title: "Payment Gateway Solutions",
    headline: "A modern payment gateway for growing businesses",
    icon: CreditCard,
    summary:
      "Accept payments across cards, UPI, net banking and wallets through a clean, reliable checkout experience.",
    overview:
      "PayConnect's payment gateway approach is built to help businesses accept online payments across popular methods with a smooth, dependable checkout. The focus is on a clean customer experience, straightforward integration and clear visibility into every transaction.",
    capabilities: [
      {
        title: "Multiple payment methods",
        description:
          "Support for common payment methods such as cards, UPI, net banking and wallets through a unified flow.",
      },
      {
        title: "Clean checkout experience",
        description:
          "A modern, mobile-first checkout designed to reduce friction and keep customers moving to completion.",
      },
      {
        title: "Transaction visibility",
        description:
          "Clear, organised views of payment activity so finance teams can track and reconcile with confidence.",
      },
      {
        title: "Developer-friendly setup",
        description:
          "Well-structured integration options for web and mobile so engineering teams can go live efficiently.",
      },
    ],
    benefits: [
      "Give customers a familiar, trustworthy way to pay",
      "Reduce checkout drop-off with a streamlined flow",
      "Keep payment activity organised and easy to review",
      "Integrate once and extend as your business grows",
    ],
    howItWorks: [
      { title: "Share your requirements", description: "We understand your business model, volumes and payment preferences." },
      { title: "Plan the integration", description: "We map the right methods and checkout flow for your customers." },
      { title: "Integrate & test", description: "Connect the gateway on web or mobile and validate in a test environment." },
      { title: "Go live & support", description: "Launch to customers with ongoing technical support from our team." },
    ],
    integrations: ["Web checkout", "Mobile apps", "Custom storefronts", "API-based flows"],
    faqs: [
      {
        question: "Which payment methods can a gateway support?",
        answer:
          "A modern gateway is designed to support common methods such as cards, UPI, net banking and wallets. The exact methods enabled for your business are confirmed during onboarding.",
      },
      {
        question: "Can the checkout work on both web and mobile?",
        answer:
          "Yes. Integration options are structured so the payment experience can be embedded in websites and mobile applications.",
      },
      {
        question: "How do I get started?",
        answer:
          "Reach out through our contact form and our team will discuss your requirements and the right way to integrate.",
      },
    ],
    hasPage: true,
    available: false,
  },
  {
    slug: "upi-payments",
    title: "UPI Payment Solutions",
    headline: "Collect instantly with UPI-first payment flows",
    icon: Smartphone,
    summary:
      "Enable fast, familiar UPI collections with QR codes, intents and collect requests tailored to your business.",
    overview:
      "UPI is central to how India pays. PayConnect's UPI-focused approach helps businesses collect payments quickly through familiar flows — from QR codes to collect requests — designed around real customer behaviour.",
    capabilities: [
      { title: "QR & intent flows", description: "Support for QR-based and app intent payment experiences customers already know." },
      { title: "Collect requests", description: "Request payments from customers with clear, trackable collection flows." },
      { title: "Instant confirmation", description: "Designed around fast payment confirmation to keep operations moving." },
      { title: "Reconciliation-ready", description: "Structured records that make matching payments to orders simpler." },
    ],
    benefits: [
      "Meet customers on the payment method they use daily",
      "Speed up collections with instant, familiar flows",
      "Reduce manual follow-up on pending payments",
      "Keep UPI activity organised for reconciliation",
    ],
    howItWorks: [
      { title: "Understand your flow", description: "We review how and where you collect payments today." },
      { title: "Design the UPI experience", description: "We select the right mix of QR, intent and collect flows." },
      { title: "Integrate & validate", description: "Connect the flows and confirm behaviour in testing." },
      { title: "Launch & assist", description: "Go live with support as volumes grow." },
    ],
    integrations: ["QR at point of sale", "In-app UPI", "Payment links", "Collect requests"],
    faqs: [
      { question: "What UPI flows are supported?", answer: "The approach is designed around common flows such as QR codes, app intents and collect requests. The right combination for you is confirmed during onboarding." },
      { question: "Is UPI suitable for small businesses?", answer: "UPI works well across business sizes because the flows are familiar to customers and quick to use." },
      { question: "How do I enable UPI collections?", answer: "Contact our team through the website and we will discuss the best setup for your business." },
    ],
    hasPage: true,
    available: false,
  },
  {
    slug: "payment-collection",
    title: "Payment Collection",
    headline: "Collect faster with links, reminders and reconciliation",
    icon: Wallet,
    summary:
      "Send payment links, automate reminders and keep collections organised — ideal for invoices and recurring billing.",
    overview:
      "PayConnect's payment collection approach helps businesses get paid faster without heavy manual effort. Share payment links, keep track of what's pending and bring structure to how collections are recorded and reconciled.",
    capabilities: [
      { title: "Shareable payment links", description: "Create and send links so customers can pay from anywhere, on any device." },
      { title: "Automated reminders", description: "Reduce chasing with structured reminder workflows for pending payments." },
      { title: "Status tracking", description: "See what's paid and what's pending in clear, organised views." },
      { title: "Reconciliation support", description: "Records designed to make matching payments to invoices simpler." },
    ],
    benefits: [
      "Shorten the time it takes to get paid",
      "Spend less effort on manual follow-ups",
      "Give customers an easy way to settle dues",
      "Keep collection records clean and reconcilable",
    ],
    howItWorks: [
      { title: "Map your collections", description: "We understand your invoicing and billing patterns." },
      { title: "Set up the flow", description: "We configure payment links and reminder logic to fit." },
      { title: "Integrate & test", description: "Connect collection flows and validate end to end." },
      { title: "Operate & support", description: "Run collections with ongoing help from our team." },
    ],
    integrations: ["Payment links", "Invoicing tools", "Recurring billing", "Spreadsheets & exports"],
    faqs: [
      { question: "Can I send payment links to customers?", answer: "Yes. The collection approach is built around shareable links that customers can use to pay conveniently." },
      { question: "Can reminders be automated?", answer: "Reminder workflows can be structured to reduce the manual effort of chasing pending payments." },
      { question: "Does this help with reconciliation?", answer: "Records are organised to make matching payments to invoices simpler for your finance team." },
    ],
    hasPage: true,
    available: false,
  },
  {
    slug: "api-integration",
    title: "API Integration Services",
    headline: "Developer-friendly payment building blocks",
    icon: Plug,
    summary:
      "Clean, well-structured integration options so engineering teams can embed payments into any product.",
    overview:
      "PayConnect's API integration approach is built for engineering teams. The goal is clear building blocks, sensible defaults and dependable behaviour so payments can be embedded into web apps, mobile apps and internal systems without friction.",
    capabilities: [
      { title: "Structured endpoints", description: "Well-organised integration points designed to be predictable and easy to work with." },
      { title: "Web & mobile ready", description: "Integration patterns suited to both web and mobile product surfaces." },
      { title: "Testing environments", description: "Validate integrations safely before going live." },
      { title: "Technical guidance", description: "Hands-on support from our team through integration and launch." },
    ],
    benefits: [
      "Embed payments directly into your product",
      "Reduce integration guesswork with clear patterns",
      "Validate thoroughly before customers see it",
      "Get engineering support when you need it",
    ],
    howItWorks: [
      { title: "Review your stack", description: "We understand your platform, languages and constraints." },
      { title: "Plan the integration", description: "We define the endpoints and flows your product needs." },
      { title: "Build & test", description: "Integrate against test environments and verify behaviour." },
      { title: "Launch & maintain", description: "Go live with ongoing technical support." },
    ],
    integrations: ["REST-style APIs", "Webhooks", "Web SDKs", "Mobile SDKs"],
    faqs: [
      { question: "What can I build with the APIs?", answer: "The integration building blocks are intended to let you embed payment and collection flows into web and mobile products. Specific capabilities are confirmed during onboarding." },
      { question: "Is there a way to test before going live?", answer: "Yes. Integrations can be validated in a test environment before launch." },
      { question: "Do you provide integration support?", answer: "Our team provides technical guidance through the integration and launch process." },
    ],
    hasPage: true,
    available: false,
  },
  {
    slug: "digital-payment-integration",
    title: "Digital Payment Integration",
    headline: "Bring payments into your existing digital tools",
    icon: Layers,
    summary:
      "Connect payments to your website, app and back-office systems for a joined-up digital experience.",
    overview:
      "Digital payment integration focuses on connecting payment experiences to the tools you already use, so money movement fits naturally into your digital workflows.",
    capabilities: [
      { title: "Website & app integration", description: "Embed payments where your customers already interact with you." },
      { title: "Back-office connectivity", description: "Connect payment data to the systems your teams use." },
      { title: "Unified experience", description: "Keep the payment experience consistent across touchpoints." },
      { title: "Guided rollout", description: "A structured approach to integrating without disruption." },
    ],
    benefits: [
      "Join payments up with your existing tools",
      "Give customers a consistent experience",
      "Reduce manual data movement",
      "Roll out changes in a controlled way",
    ],
    howItWorks: [
      { title: "Audit your tools", description: "We map the systems payments should connect to." },
      { title: "Design the integration", description: "We plan how data and flows will connect." },
      { title: "Integrate & test", description: "Connect the pieces and validate the experience." },
      { title: "Support & iterate", description: "Refine and extend as needs evolve." },
    ],
    integrations: ["Websites", "Mobile apps", "ERP & back-office", "Internal dashboards"],
    faqs: [
      { question: "What does digital payment integration involve?", answer: "It focuses on connecting payment experiences to your existing digital tools and workflows. The exact scope depends on your systems." },
      { question: "Can it connect to back-office systems?", answer: "Integration can be planned to connect payment data with the systems your teams already use." },
      { question: "How do we begin?", answer: "Get in touch and we will review your tools and recommend an approach." },
    ],
    hasPage: false,
    available: false,
  },
  {
    slug: "merchant-payment-solutions",
    title: "Merchant Payment Solutions",
    headline: "Payment technology tailored for merchants",
    icon: Store,
    summary:
      "Practical payment acceptance and collection tools shaped around how merchants actually operate.",
    overview:
      "Merchant-focused payment solutions bring together acceptance, collection and visibility in a way that fits everyday merchant operations, from a single storefront to multiple outlets.",
    capabilities: [
      { title: "Flexible acceptance", description: "Support for the payment methods your customers prefer." },
      { title: "Simple collections", description: "Links and flows that make getting paid straightforward." },
      { title: "Clear visibility", description: "Organised views of payment activity across your business." },
      { title: "Scalable setup", description: "An approach that grows from one outlet to many." },
    ],
    benefits: [
      "Accept payments the way customers want to pay",
      "Simplify day-to-day collections",
      "Keep an organised view of your takings",
      "Scale as you add outlets or channels",
    ],
    howItWorks: [
      { title: "Understand operations", description: "We learn how your merchant business runs." },
      { title: "Shape the solution", description: "We select acceptance and collection flows that fit." },
      { title: "Set up & test", description: "Configure and validate before going live." },
      { title: "Support growth", description: "Help you scale across channels and outlets." },
    ],
    integrations: ["In-store", "Online", "Multi-outlet", "Mobile"],
    faqs: [
      { question: "Is this suitable for a single shop?", answer: "Yes. The approach is designed to work from a single outlet and scale upward as needed." },
      { question: "Can I accept multiple payment methods?", answer: "The solution is shaped around supporting the payment methods your customers prefer." },
      { question: "How do I start?", answer: "Contact our team and we will tailor an approach to your merchant business." },
    ],
    hasPage: false,
    available: false,
  },
  {
    slug: "business-payment-technology",
    title: "Business Payment Technology",
    headline: "Technology that moves money through your business",
    icon: Building2,
    summary:
      "Payment technology designed around business workflows — from collection to visibility and reconciliation.",
    overview:
      "Business payment technology brings a technology-driven lens to how money moves through an organisation, aligning acceptance, collection and reporting with the way the business actually works.",
    capabilities: [
      { title: "Workflow-aligned", description: "Payment flows designed around your business processes." },
      { title: "Visibility & reporting", description: "Organised payment information to support decisions." },
      { title: "Reconciliation support", description: "Structure that makes matching and closing books simpler." },
      { title: "Room to grow", description: "A foundation that can extend as the business scales." },
    ],
    benefits: [
      "Align payments with how you operate",
      "Improve visibility over money movement",
      "Make reconciliation less painful",
      "Build on a foundation that scales",
    ],
    howItWorks: [
      { title: "Study the workflow", description: "We understand how money moves through your business." },
      { title: "Design the technology", description: "We plan the right payment technology to fit." },
      { title: "Implement & test", description: "Put it in place and validate thoroughly." },
      { title: "Support & extend", description: "Maintain and grow the solution over time." },
    ],
    integrations: ["Finance systems", "Operations tools", "Dashboards", "Exports & reporting"],
    faqs: [
      { question: "What is business payment technology?", answer: "It is a technology-driven approach to how money moves through your organisation, aligned to your workflows. Scope depends on your business." },
      { question: "Does it help with reporting?", answer: "The approach emphasises organised payment information to support visibility and decisions." },
      { question: "How do we explore this?", answer: "Reach out and we will discuss your workflows and goals." },
    ],
    hasPage: false,
    available: false,
  },
  {
    slug: "payment-automation",
    title: "Payment Automation",
    headline: "Automate repetitive payment work",
    icon: Workflow,
    summary:
      "Reduce manual effort with automated collection, reminders and reconciliation workflows.",
    overview:
      "Payment automation focuses on removing repetitive manual work from payment operations — scheduling reminders, organising records and streamlining the steps your team repeats every day.",
    capabilities: [
      { title: "Automated reminders", description: "Trigger reminders for pending payments without manual chasing." },
      { title: "Workflow automation", description: "Streamline repeatable payment steps your team handles daily." },
      { title: "Organised records", description: "Keep automated activity well-structured and reviewable." },
      { title: "Scalable operations", description: "Handle more volume without proportional manual effort." },
    ],
    benefits: [
      "Cut down repetitive manual work",
      "Reduce the effort of following up on payments",
      "Keep operations consistent and organised",
      "Scale volume without scaling effort",
    ],
    howItWorks: [
      { title: "Find the repetition", description: "We identify the manual payment steps worth automating." },
      { title: "Design automations", description: "We plan reminder and workflow automation that fits." },
      { title: "Build & test", description: "Implement and validate the automated flows." },
      { title: "Operate & refine", description: "Run and improve the automations over time." },
    ],
    integrations: ["Reminders", "Collection flows", "Reconciliation", "Notifications"],
    faqs: [
      { question: "What can be automated?", answer: "Common targets include reminders for pending payments and repeatable collection and reconciliation steps. The right scope depends on your operations." },
      { question: "Will automation fit my processes?", answer: "Automations are designed around how your team already works, so they fit rather than disrupt." },
      { question: "How do I begin?", answer: "Contact us and we will review where automation can help most." },
    ],
    hasPage: false,
    available: false,
  },
  {
    slug: "fintech-consulting",
    title: "Financial Technology Consulting",
    headline: "Guidance on your payment technology decisions",
    icon: Lightbulb,
    summary:
      "Thoughtful, business-focused advice to help you choose and plan the right payment technology.",
    overview:
      "Financial technology consulting brings a practical, business-first perspective to payment technology decisions — helping you understand options, plan sensibly and avoid unnecessary complexity.",
    capabilities: [
      { title: "Needs assessment", description: "Clarify what your business actually needs from payment technology." },
      { title: "Options guidance", description: "Understand the trade-offs between different approaches." },
      { title: "Roadmap planning", description: "Plan a sensible path from where you are to where you want to be." },
      { title: "Implementation advice", description: "Guidance to keep delivery practical and grounded." },
    ],
    benefits: [
      "Make informed payment technology decisions",
      "Avoid over-engineering and unnecessary cost",
      "Plan with a clear, realistic roadmap",
      "Draw on a technology-focused perspective",
    ],
    howItWorks: [
      { title: "Understand goals", description: "We learn your objectives and constraints." },
      { title: "Assess options", description: "We lay out approaches and trade-offs clearly." },
      { title: "Shape a plan", description: "We build a practical roadmap together." },
      { title: "Support delivery", description: "We advise as you put the plan into action." },
    ],
    integrations: ["Discovery workshops", "Technology reviews", "Roadmapping", "Advisory support"],
    faqs: [
      { question: "What does fintech consulting cover?", answer: "It covers practical guidance on payment technology choices, planning and implementation, shaped around your business goals." },
      { question: "Is this only for large companies?", answer: "No. The advisory approach is useful for businesses of many sizes making payment technology decisions." },
      { question: "How do I request a conversation?", answer: "Reach out through the contact form and we will set up a discussion." },
    ],
    hasPage: false,
    available: false,
  },
  {
    slug: "enterprise-payment-solutions",
    title: "Enterprise Payment Solutions",
    headline: "Payment technology for larger, complex businesses",
    icon: Code2,
    summary:
      "A scalable, integration-ready approach for enterprises with more demanding payment needs.",
    overview:
      "Enterprise payment solutions take a scalable, integration-first approach for organisations with more complex requirements — multiple systems, higher volumes and a need for structure and visibility.",
    capabilities: [
      { title: "Scalable architecture", description: "An approach designed to handle growth and complexity." },
      { title: "Deep integration", description: "Connect payments across multiple enterprise systems." },
      { title: "Structured visibility", description: "Organised reporting suited to larger operations." },
      { title: "Dedicated support", description: "Hands-on engagement through planning and delivery." },
    ],
    benefits: [
      "Support higher volumes with confidence",
      "Integrate payments across many systems",
      "Gain structured visibility for the business",
      "Work with a team that supports delivery",
    ],
    howItWorks: [
      { title: "Map the landscape", description: "We understand your systems, volumes and goals." },
      { title: "Architect the solution", description: "We design a scalable, integration-ready approach." },
      { title: "Deliver & validate", description: "Implement in stages with thorough testing." },
      { title: "Support at scale", description: "Provide ongoing support as you operate." },
    ],
    integrations: ["ERP systems", "Multiple product lines", "Data warehouses", "Internal platforms"],
    faqs: [
      { question: "What makes a solution 'enterprise'?", answer: "Enterprise engagements typically involve higher volumes, multiple systems and a greater need for structure. The approach is tailored accordingly." },
      { question: "Can payments integrate with our existing systems?", answer: "The approach is integration-first and designed to connect across enterprise systems. Specifics are scoped during planning." },
      { question: "How do enterprises engage PayConnect?", answer: "Contact us or use the Partner page and our team will arrange a detailed discussion." },
    ],
    hasPage: false,
    available: false,
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

export const solutionPages = solutions.filter((s) => s.hasPage);
