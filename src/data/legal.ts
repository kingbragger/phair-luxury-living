export interface LegalPage {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export const businessEmail = "unity@kasidash.co.za";

const businessDetails =
  "PHAIR Lifestyle is a store operated by Kasidash and Buildforge (Pty) Ltd (Registration No. 2026/362826/07), an online-only retailer operating remotely in South Africa. We are not registered for VAT. All correspondence can be sent to unity@kasidash.co.za.";

const genericSections = (topic: string) => [
  {
    heading: "Overview",
    body: [
      `This ${topic} explains how PHAIR Lifestyle handles the matters described below. It is written to be clear, fair and compliant with applicable South African law, including the POPIA and the Consumer Protection Act where relevant.`,
      `Business details: ${businessDetails}`,
    ],
  },
  {
    heading: "Your Rights",
    body: [
      "You have the right to be treated fairly, to receive clear information, and to reach us with any questions or concerns at any time.",
      "For any request relating to this policy, please contact us using the details below and we will assist you promptly.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about this ${topic}? Email us at ${businessEmail} and our team will respond, typically within one business day.`,
      "As we operate remotely as an online-only store, email is the best and fastest way to reach us.",
    ],
  },
];


export const legalPages: LegalPage[] = [
  { slug: "about", title: "About Us", intro: "The story and standards behind PHAIR Lifestyle." },
  { slug: "contact", title: "Contact Us", intro: "We're here to help — reach the PHAIR Lifestyle team." },
  { slug: "faq", title: "Frequently Asked Questions", intro: "Answers to the questions we hear most." },
  { slug: "careers", title: "Careers", intro: "Grow with a premium retail brand." },
  { slug: "privacy-policy", title: "Privacy Policy", intro: "How we collect, use and protect your personal information." },
  { slug: "terms-and-conditions", title: "Terms and Conditions", intro: "The terms that govern your use of PHAIR Lifestyle." },
  { slug: "popia", title: "POPIA Compliance", intro: "Our commitment to the Protection of Personal Information Act." },
  { slug: "consumer-protection", title: "Consumer Protection Act", intro: "Your rights as a consumer under the CPA." },
  { slug: "cookie-policy", title: "Cookie Policy", intro: "How and why we use cookies." },
  { slug: "refund-policy", title: "Refund Policy", intro: "When and how refunds are processed." },
  { slug: "returns-policy", title: "Returns Policy", intro: "How to return an item you're not happy with." },
  { slug: "exchange-policy", title: "Exchange Policy", intro: "Swapping an item for another." },
  { slug: "shipping-policy", title: "Shipping Policy", intro: "How we ship your orders." },
  { slug: "delivery-policy", title: "Delivery Policy", intro: "Delivery timelines and expectations." },
  { slug: "cancellation-policy", title: "Cancellation Policy", intro: "Cancelling an order before dispatch." },
  { slug: "warranty", title: "Warranty Information", intro: "Coverage on eligible products." },
  { slug: "disclaimer", title: "Disclaimer", intro: "Important notices about our content and products." },
  { slug: "accessibility", title: "Accessibility Statement", intro: "Our commitment to an inclusive experience." },
  { slug: "acceptable-use", title: "Acceptable Use Policy", intro: "How our platform may and may not be used." },
].map((p) => ({ ...p, sections: genericSections(p.title.toLowerCase()) }));

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
