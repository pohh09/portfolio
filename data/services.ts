import {
  Globe,
  Rocket,
  RefreshCw,
  LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
  badge: string;
  tagBg: string;
  tagText: string;
  tagBorder: string;
  accentColor: string;
};

export const services: Service[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    category: "Full-Stack & Business Web",
    description:
      "End-to-end website engineering combining modern business landing pages, responsive personal portfolios, and scalable full-stack web applications with authentication, databases, and custom APIs.",
    deliverables: [
      "Modern business websites & corporate landing pages",
      "Developer & personal portfolio websites",
      "Custom full-stack web applications & dashboards",
      "Authentication, API & database integrations",
    ],
    icon: Globe,
    badge: "BUSINESS & FULL-STACK",
    tagBg: "bg-[#FFF5F7]",
    tagText: "text-[#E85D8B]",
    tagBorder: "border-[#F8D2D9]",
    accentColor: "#E85D8B",
  },
  {
    id: "landing-page-development",
    number: "02",
    title: "Landing Page Development",
    category: "High-Conversion Sales Pages",
    description:
      "Performance-driven, high-converting landing pages tailored for startups, product launches, SaaS debuts, and targeted lead generation campaigns with optimized layout architecture.",
    deliverables: [
      "Startup landing pages",
      "Product landing pages",
      "Lead-generation landing pages",
      "Conversion-focused layouts & quick turnaround",
    ],
    icon: Rocket,
    badge: "STARTUPS & CONVERSIONS",
    tagBg: "bg-[#FFFDF4]",
    tagText: "text-[#B8860B]",
    tagBorder: "border-[#F8DC82]",
    accentColor: "#FAD074",
  },
  {
    id: "website-redesign",
    number: "03",
    title: "Website Redesign",
    category: "Modernization & Performance",
    description:
      "Modernizing outdated websites with refreshed user interfaces, fluid mobile-first responsive improvements, clean codebases, and frontend performance optimizations.",
    deliverables: [
      "Modernizing outdated websites",
      "UI improvements & design system refreshes",
      "Responsive design improvements for all screens",
      "Frontend performance & speed optimization",
    ],
    icon: RefreshCw,
    badge: "REDESIGN & MODERNIZATION",
    tagBg: "bg-[#F3FAF5]",
    tagText: "text-[#2E8B57]",
    tagBorder: "border-[#C1E7CE]",
    accentColor: "#82D9A7",
  },
];
