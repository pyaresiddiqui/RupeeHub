/**
 * Homepage FAQ content. Answers are written to reflect PayConnect as a
 * financial technology-focused business, without implying regulatory
 * approvals or live payment services that are not verified.
 */

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What is PayConnect?",
    answer:
      "PayConnect is a financial technology-focused business committed to helping businesses embrace modern digital payment experiences and technology-driven financial solutions. We work with businesses to understand their needs and apply the right technology to simplify how they operate.",
  },
  {
    question: "What solutions does PayConnect focus on?",
    answer:
      "Our focus areas span payment technology, payment collection, digital payment integration, merchant-oriented solutions and API integration support. These represent the direction of our offering; specific services are confirmed with each business based on their requirements.",
  },
  {
    question: "How can businesses connect with PayConnect?",
    answer:
      "You can reach us through the contact form on this website, by phone at +91 9893763348, or by email at payconnect48@gmail.com. Share a little about your business and our team will get back to you.",
  },
  {
    question: "Does PayConnect provide integration support?",
    answer:
      "Yes. We place strong emphasis on practical integration. Our approach includes understanding your systems, planning the integration and providing technical guidance through to launch.",
  },
  {
    question: "How can I become a business partner?",
    answer:
      "We welcome technology collaborations and business opportunities. Visit the Partner With Us page and submit the partnership enquiry form, and our team will follow up to explore how we can work together.",
  },
  {
    question: "How can I contact the PayConnect team?",
    answer:
      "The fastest ways are the contact form, a direct call to +91 9893763348, or an email to payconnect48@gmail.com. Our business address is in Sector-2, Gautam Buddha Nagar, Uttar Pradesh – 201301, India.",
  },
];
