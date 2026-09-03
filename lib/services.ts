export type Service = {
  slug: string;
  name: string;
  price: string;
  emoji: string;
  tagline: string;
  description: string;
  additionalDescription?: string;
  includes: string[];
  sections?: {
    title: string;
    subtitle?: string;
    items?: string[];
    groups?: {
      title: string;
      href?: string;
      items: string[];
    }[];
  }[];
  links?: {
    text: string;
    href: string;
  }[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "wedding-details",
    name: "Wedding Details Package",
    price: "$450",
    emoji: "💌",
    tagline: "Thoughtful help with the details that bring your day together.",
    description:
      "Perfect for couples who have the big picture in place but need support with the finer points. Choose up to three focused tasks and let us help you refine the details that make your wedding feel polished and personal.",
    includes: [
      "Wedding website setup",
      "Seating chart creation",
      "Wedding timeline",
      "RSVP organization",
      "Invitation assistance",
      "Vendor contact sheet",
    ],
    note: "Choose up to 3 services from the list above.",
  },
  {
    slug: "bridal-support",
    name: "Bridal Support Package",
    price: "$850",
    emoji: "🤍",
    tagline:
      "Ongoing guidance and hands-on help throughout your planning season.",
    description:
      "For couples who want a trusted partner in their corner. This package combines planning consultations, email support, and practical assistance so you can stay organized, confident, and focused on enjoying the journey.",
    includes: [
      "3 planning consultations",
      "Email support",
      "Assistance with up to 5 planning tasks",
      "Organization guidance",
      "Timeline assistance",
      "Vendor communication guidance",
    ],
  },
  {
    slug: "final-weeks",
    name: "Final Weeks Support Package",
    price: "$1,250",
    emoji: "🌿",
    tagline: "Dedicated support during the final month before your wedding.",
    description:
      "When the countdown is on, every detail matters. We help you finalize timelines, confirm vendors, and stay calm and organized so you can walk into your wedding week feeling prepared and present.",
    includes: [
      "Final planning consultation",
      "Timeline review",
      "Vendor confirmation assistance",
      "Final checklist review",
      "Wedding organization support",
      "Emergency planning guidance",
      "Support during the final month before the wedding",
    ],
    note: "This package does not include day of wedding planner.",
  },
  {
    slug: "better-together",
    name: "Better Together Package",
    price: "Prices vary",
    emoji: "⭐",
    tagline:
      "Planning support and wedding day coordination, together in one seamless package.",
    description:
      "By The Bride Co. and Memento Coordinating have partnered to create a seamless wedding experience from the planning along the way, all the way through your wedding day. Together, we combine personalized bridal support with expert wedding coordination, so every detail is thoughtfully managed.",
    links: [
      {
        text: "Memento Coordinating",
        href: "https://www.mementocoordinating.com/",
      },
    ],
    additionalDescription:
      "Not every couple has the means for a comprehensive wedding planner, but every couple deserves the same support and guidance along the way. With the Better Together Package, you can confidently offload the wedding preparation to professionals, without breaking the bank.",
    includes: [],
    sections: [
      {
        title: "Before the Wedding",
        groups: [
          {
            title: "Memento Coordinating",
            href: "https://www.mementocoordinating.com/",
            items: [
              "Complimentary consultation",
              "Logistics meetings",
              "Wedding timeline creation",
              "Venue walkthrough",
              "Ceremony rehearsal",
            ],
          },
          {
            title: "By The Bride Co.",
            items: [
              "Complimentary consultation",
              "Planning meetings",
              "Personalized planning checklist",
              "Budget guidance",
              "Vendor recommendations",
              "Personalized tasks (depending on package purchased)",
              "Vendor confirmations",
              "Final walkthrough — a week before",
            ],
          },
        ],
      },
      {
        title: "Wedding Day",
        groups: [
          {
            title: "Memento Coordinating",
            href: "https://www.mementocoordinating.com/",
            items: [
              "Point of contact for all parties",
              "Vendor management",
              "Timeline facilitation",
              "Ceremony coordination",
              "Reception management",
              "Setup oversight",
              "Teardown oversight",
              "Vendor gratuity distribution",
              "Emergency kit access",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "wedding-planning-power-hour",
    name: "Wedding Planning Power Hour",
    price: "$95",
    emoji: "✨",
    tagline:
      "One hour of personalized guidance for any stage of your planning journey.",
    description:
      "Need advice but aren't sure where to start? Schedule a one hour one on one consultation to ask any wedding related questions. Whether you're just getting engaged or putting the finishing touches on your big day, you'll leave with personalized guidance, practical advice, and confidence to keep planning.",
    includes: [
      "60-minute virtual or in person consultation",
      "Ask unlimited wedding planning questions",
      "Personalized recommendations and guidance",
      "Follow up resource email with key takeaways",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
