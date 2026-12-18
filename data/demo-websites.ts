export type DemoWebsite = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  liveUrl: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
};

export const demoWebsites: DemoWebsite[] = [
  {
    id: "local-business-booking",
    title: "Local Business Booking",
    category: "Service Booking Concept",
    description:
      "Clean service showcase and appointment booking flow designed for local salons, clinics, and studios.",
    image: "/demos/local-business-booking.svg",
    liveUrl: "",
    accentBg: "bg-[#FCE8E8]",
    accentText: "text-[#E85D8B]",
    accentBorder: "border-[#F8D2D9]",
  },
  {
    id: "saas-landing-page",
    title: "SaaS Landing Page",
    category: "Product Launch Concept",
    description:
      "Conversion-focused SaaS marketing page with clear value proposition, pricing tiers, and feature highlights.",
    image: "/demos/saas-landing-page.svg",
    liveUrl: "",
    accentBg: "bg-[#E8DDF7]",
    accentText: "text-[#8B72D8]",
    accentBorder: "border-[#D6C4F0]",
  },
  {
    id: "redesign-before-after",
    title: "Redesign (Before/After)",
    category: "UI Modernization Concept",
    description:
      "Side-by-side modernization transforming a dated static site into a fast, mobile-friendly layout.",
    image: "/demos/redesign-before-after.svg",
    liveUrl: "",
    accentBg: "bg-[#FFFDF4]",
    accentText: "text-[#B8860B]",
    accentBorder: "border-[#F8DC82]",
  },
  {
    id: "online-store",
    title: "Online Store",
    category: "E-Commerce Concept",
    description:
      "Modern storefront layout with filterable product catalog, cart drawer, and streamlined checkout UX.",
    image: "/demos/online-store.svg",
    liveUrl: "",
    accentBg: "bg-[#F4FDF8]",
    accentText: "text-[#1E824C]",
    accentBorder: "border-[#C3F0D6]",
  },
];
