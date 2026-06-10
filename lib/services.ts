export type Service = {
  slug: string;
  name: string;
  price: string;
  emoji: string;
  tagline: string;
  description: string;
  includes: string[];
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
    tagline: "Ongoing guidance and hands-on help throughout your planning season.",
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
    note: "This package does not include day-of wedding coordination.",
  },
  {
    slug: "custom-support",
    name: "Custom Support",
    price: "Personalized",
    emoji: "✨",
    tagline: "Services tailored to your unique planning needs.",
    description:
      "Every wedding is different. If our packages don't fit exactly what you're looking for, we can personalize support based on your timeline, priorities, and planning style.",
    includes: [
      "Flexible scope based on your needs",
      "Mix and match planning tasks",
      "Consultation-based planning",
      "Personalized support timeline",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
