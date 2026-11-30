import { banners } from "@/lib/catalog";

export type InfoSection = { heading: string; body?: string[]; list?: string[] };

export type InfoPage = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  image?: string;
  kind?: "faq" | "contact" | "track";
  sections: InfoSection[];
};

export const infoPages: Record<string, InfoPage> = {
  about: {
    slug: "about",
    title: "The atelier",
    eyebrow: "Our story",
    intro:
      "A clothing solution with premium quality and honest prices — designed, cut and hand-finished in Karachi since 2019.",
    image: banners[0],
    sections: [
      {
        heading: "A studio, not a factory",
        body: [
          "Luxeurs began in a two-room studio in Korangi with a simple frustration: occasion-worthy clothing that felt considered, without the occasion-worthy price. Too much of what was available was either beautifully made and impossible to afford, or affordable and forgettable.",
          "We started with twelve pieces and one rule — nothing leaves the studio unless we would wear it ourselves. Six years later, that rule hasn't changed. We still cut in small runs, still finish our embroideries by hand, and still keep the team small enough that every piece is checked by a person, not a machine.",
        ],
      },
      {
        heading: "What we make",
        list: [
          "Embroidered lawn pret — two and three-piece sets for the everyday.",
          "Winter khaddar — warm, softly brushed fabrics in clean silhouettes.",
          "Festive wear — raw silk, chiffon and organza for the evenings that matter.",
          "Kaftaans, orhni and handbags — the finishing layers that change a look.",
        ],
      },
      {
        heading: "How we keep prices honest",
        body: [
          "We design in-house, produce in limited runs and sell directly to you. No seasonal mark-ups, no middlemen, no inflated 'luxury' positioning. The money goes into fabric, thread and the people who work on each piece.",
          "It also means we sell out. When something is gone, it usually stays gone — the next drop will be different. We think that's a better way to dress.",
        ],
      },
      {
        heading: "Where to find us",
        body: [
          "Our studio and dispatch office are in Korangi Industrial Area, Karachi. We ship across Pakistan within 48 hours and to the UK, US, Canada, UAE, Saudi Arabia and Bangladesh through our international courier partners.",
        ],
      },
    ],
  },
  faqs: {
    slug: "faqs",
    title: "Frequently asked",
    eyebrow: "Good to know",
    intro:
      "Sizing, delivery, exchanges and the small details. If your question isn't here, WhatsApp us — a real person will reply.",
    kind: "faq",
    sections: [
      {
        heading: "How do I choose the right size?",
        body: [
          "Every product page has a size guide with garment measurements in inches. Our pieces are cut for a relaxed fit; if you're between sizes, we suggest sizing up. The model in our images is 5'7\" and usually wears a size S.",
        ],
      },
      {
        heading: "When will my order arrive?",
        body: [
          "Orders are dispatched within 48 hours. Standard delivery across Pakistan takes 3–5 working days; express takes 1–2. International orders typically arrive in 7–12 working days. You'll receive a tracking link by email as soon as your parcel leaves the studio.",
        ],
      },
      {
        heading: "How much is delivery?",
        body: [
          "Delivery is complimentary across Pakistan on orders over PKR 8,000. Below that, a flat PKR 250 applies. International shipping is calculated at checkout by destination and weight.",
        ],
      },
      {
        heading: "Can I pay cash on delivery?",
        body: [
          "Yes — cash on delivery is available across Pakistan. We also accept Visa, Mastercard and American Express, and bank transfer. Card payments are processed over an encrypted connection; we never store card details.",
        ],
      },
      {
        heading: "What is your exchange policy?",
        body: [
          "You have 14 days from delivery to exchange an item, provided it is unworn, unwashed and has its original tags. Sale pieces are final sale. To start an exchange, message us on WhatsApp with your order number.",
        ],
      },
      {
        heading: "How should I care for my piece?",
        body: [
          "Dry clean only for embroidered and formal pieces. Steam gently on low to release creases rather than ironing directly over embroidery. Store folded, away from direct sunlight. Hand-finished thread work may shift slightly with wear — that's part of its character.",
        ],
      },
      {
        heading: "Will sold-out pieces be restocked?",
        body: [
          "Occasionally, if the fabric is still available. Most of our drops are limited by design. Join the newsletter to hear about restocks and new arrivals first.",
        ],
      },
      {
        heading: "Do you ship internationally?",
        body: [
          "Yes. We currently ship to the UK, US, Canada, UAE, Saudi Arabia and Bangladesh, with more destinations added regularly. Duties and taxes are calculated at checkout where possible.",
        ],
      },
    ],
  },
  contact: {
    slug: "contact",
    title: "Contact us",
    eyebrow: "We're here",
    intro:
      "Questions about sizing, an order or a piece you saw on Instagram? Message us — we usually reply within one working day.",
    kind: "contact",
    sections: [
      {
        heading: "Email",
        body: ["luxeurs@gmail.com — for orders, press and everything else."],
      },
      {
        heading: "WhatsApp",
        body: ["+92 333 321 3119 — Monday to Saturday, 10am–7pm PKT."],
      },
      {
        heading: "Studio",
        body: ["Plot 1 A10, Sector 21, Korangi Industrial Area, Karachi, Pakistan."],
      },
      {
        heading: "US office",
        body: ["2807 N Course DR, APT 102, Pompano Beach, FL 33069, USA."],
      },
    ],
  },
  "track-order": {
    slug: "track-order",
    title: "Track your order",
    eyebrow: "Where is it?",
    intro:
      "Enter your order number and email to see the latest update. Order numbers look like LX-12345678.",
    kind: "track",
    sections: [
      {
        heading: "Need a hand?",
        body: [
          "If your tracking hasn't updated in 48 hours, WhatsApp us on +92 333 321 3119 with your order number and we'll chase the courier for you.",
        ],
      },
      {
        heading: "Delivery times",
        body: [
          "Pakistan standard: 3–5 working days. Express: 1–2 working days. International: 7–12 working days, plus any customs clearance.",
        ],
      },
    ],
  },
  "ceo-message": {
    slug: "ceo-message",
    title: "A note from the studio",
    eyebrow: "The CEO's message",
    intro: "On why we started, and what we're still trying to get right.",
    sections: [
      {
        heading: "Dear customer,",
        body: [
          "When we started Luxeurs, the market was divided into two kinds of clothing: the kind you save for, and the kind you settle for. We wanted a third option — pieces that feel considered, are made properly, and don't require a whole month's budget.",
          "That meant building things differently. Designing in-house. Producing in small runs. Selling directly. Saying no to the seasonal mark-ups that make 'luxury' expensive without making it better. It is a slower way to build a brand, and a much more honest one.",
          "Six years on, we are still a small team in Karachi, still checking every piece by hand, still learning from the messages you send us. If something isn't right — a fit, a stitch, a delay — tell us. It is the fastest way for us to get better.",
          "Thank you for wearing what we make. It still surprises us every day.",
        ],
      },
      {
        heading: "With warmth,",
        body: ["The Luxeurs studio, Karachi"],
      },
    ],
  },
  "delivery-policy": {
    slug: "delivery-policy",
    title: "Delivery policy",
    eyebrow: "Policies",
    intro: "How and when your order reaches you.",
    sections: [
      {
        heading: "Dispatch",
        body: [
          "Orders are packed and dispatched from our Karachi studio within 48 hours of being placed, excluding Sundays and public holidays. You will receive an email with a tracking number once your parcel is collected by the courier.",
        ],
      },
      {
        heading: "Pakistan delivery",
        list: [
          "Standard: 3–5 working days — PKR 250, complimentary on orders over PKR 8,000.",
          "Express: 1–2 working days — PKR 500.",
          "Cash on delivery is available nationwide.",
        ],
      },
      {
        heading: "International delivery",
        body: [
          "We ship to the UK, US, Canada, UAE, Saudi Arabia and Bangladesh. International orders typically arrive within 7–12 working days. Shipping is calculated at checkout; local duties and taxes may be payable on arrival and are the responsibility of the recipient.",
        ],
      },
      {
        heading: "Delays",
        body: [
          "During sale periods and festive seasons, dispatch may take up to 72 hours. If your parcel is delayed beyond the estimate, contact us and we will investigate with the courier on your behalf.",
        ],
      },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy policy",
    eyebrow: "Policies",
    intro: "What we collect, why we collect it, and what we never do with it.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "When you place an order we collect your name, email address, phone number and delivery address. We use this to process and deliver your order, and to send you order updates. If you subscribe to our newsletter, we also store your email address for that purpose.",
        ],
      },
      {
        heading: "Payment information",
        body: [
          "Card payments are processed by our payment partners. We do not see or store your full card number, expiry date or CVC. Cash on delivery orders do not require any card information.",
        ],
      },
      {
        heading: "How we use your data",
        list: [
          "To fulfil and deliver your order.",
          "To respond to enquiries and process exchanges.",
          "To send order updates and, if you opt in, occasional newsletters.",
          "To understand which pieces are working, in aggregate and anonymised form.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can ask us to access, correct or delete the personal data we hold about you at any time by emailing luxeurs@gmail.com. You can unsubscribe from marketing emails using the link at the bottom of every letter.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "We use a small number of cookies to keep your bag and preferences working. No third-party advertising cookies are used on this storefront.",
        ],
      },
    ],
  },
  "terms-conditions": {
    slug: "terms-conditions",
    title: "Terms & conditions",
    eyebrow: "Policies",
    intro: "The ground rules for shopping with Luxeurs.",
    sections: [
      {
        heading: "Orders",
        body: [
          "By placing an order you confirm that the details you provide are accurate and that you are authorised to use the payment method selected. All orders are subject to availability and confirmation of payment. We reserve the right to cancel an order if an item becomes unavailable or if we suspect fraudulent activity.",
        ],
      },
      {
        heading: "Pricing",
        body: [
          "Prices are listed in Pakistani Rupees and include applicable taxes. Currency conversions shown on the site are indicative; the final charge is processed in PKR at the prevailing rate. We reserve the right to change prices without notice, though changes will never affect an order already confirmed.",
        ],
      },
      {
        heading: "Product descriptions",
        body: [
          "We photograph our pieces as accurately as possible. Slight variation in colour may occur due to screen calibration and the nature of dyed fabric. Hand-finished embroidery may include small irregularities — these are features, not faults.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "All designs, photography, copy and branding on this site belong to Luxeurs and may not be reproduced or used commercially without written permission.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of Pakistan. Any disputes will be subject to the jurisdiction of the courts of Karachi.",
        ],
      },
    ],
  },
  "exchange-refund-policy": {
    slug: "exchange-refund-policy",
    title: "Exchange & refund",
    eyebrow: "Policies",
    intro: "If it isn't right, we'll make it right — within 14 days.",
    sections: [
      {
        heading: "Exchanges",
        body: [
          "You may exchange an item within 14 days of delivery, provided it is unworn, unwashed, free of perfume or stains, and has all original tags attached. Message us on WhatsApp with your order number and the size or piece you'd like instead.",
        ],
      },
      {
        heading: "Refunds",
        body: [
          "Refunds are processed to the original payment method within 7–10 working days of the returned item being received and inspected. Cash on delivery orders are refunded by bank transfer. Delivery charges are non-refundable unless the item was faulty or incorrect.",
        ],
      },
      {
        heading: "Sale items",
        body: [
          "Pieces purchased in the sale edit are final sale and cannot be exchanged or refunded, unless they arrive damaged or incorrect.",
        ],
      },
      {
        heading: "Faulty items",
        body: [
          "If your piece arrives damaged or has a manufacturing fault, contact us within 48 hours with photographs. We will arrange a replacement or a full refund, including delivery, at no cost to you.",
        ],
      },
      {
        heading: "How to start",
        body: [
          "WhatsApp +92 333 321 3119 or email luxeurs@gmail.com with your order number and a short note. We'll send return instructions and, where applicable, a prepaid label.",
        ],
      },
    ],
  },
  "card-payment-policy": {
    slug: "card-payment-policy",
    title: "Card payment policy",
    eyebrow: "Policies",
    intro: "How we keep card payments safe.",
    sections: [
      {
        heading: "Processing",
        body: [
          "Card payments are processed by PCI-DSS compliant payment partners over an encrypted connection. We support Visa, Mastercard and American Express. Your card is charged at the time the order is placed.",
        ],
      },
      {
        heading: "3-D Secure",
        body: [
          "Orders may be subject to 3-D Secure verification by your bank. If verification is not completed, the order will not be confirmed and any authorisation will be released automatically.",
        ],
      },
      {
        heading: "What we store",
        body: [
          "We do not store full card numbers, expiry dates or CVC codes on our servers. Only the last four digits and the card brand may be retained to help you identify the payment method used.",
        ],
      },
      {
        heading: "Failed payments",
        body: [
          "If a payment fails, no order is created and no charge is made. You can retry with the same or a different method. If you see a pending authorisation on your statement, it will usually be released by your bank within 3–5 working days.",
        ],
      },
      {
        heading: "Questions",
        body: [
          "For any payment query, email luxeurs@gmail.com with your order number. Never send your full card details by email or WhatsApp.",
        ],
      },
    ],
  },
};

export const infoNav = [
  { label: "The atelier", href: "/pages/about" },
  { label: "FAQs", href: "/pages/faqs" },
  { label: "Contact", href: "/pages/contact" },
  { label: "Track order", href: "/pages/track-order" },
  { label: "CEO's message", href: "/pages/ceo-message" },
  { label: "Delivery policy", href: "/pages/delivery-policy" },
  { label: "Exchange & refund", href: "/pages/exchange-refund-policy" },
  { label: "Card payments", href: "/pages/card-payment-policy" },
  { label: "Privacy", href: "/pages/privacy-policy" },
  { label: "Terms", href: "/pages/terms-conditions" },
];
