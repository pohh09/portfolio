import {
  Globe,
  Rocket,
  RefreshCw,
  LucideIcon,
} from "lucide-react";

export type ServiceExample = {
  title: string;
  liveUrl: string;
  label?: string;
};

export type Service = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  examples: ServiceExample[];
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
      "End-to-end website engineering combining business websites, personal portfolios, and full-stack applications with authentication, databases, and custom APIs.",
    deliverables: [
      "Business websites & personal portfolios",
      "Full-stack web applications & dashboards",
      "Authentication, REST APIs & database setup",
    ],
    examples: [
      {
        title: "GetHired Career Platform",
        liveUrl: "https://gethired-aicareerplatform.vercel.app/",
        label: "Full-Stack App",
      },
      {
        title: "Developer Portfolio",
        liveUrl: "https://poojadaki-portfoliowebsite.vercel.app/",
        label: "Portfolio Site",
      },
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
      "Performance-driven, high-converting landing pages tailored for startups, product websites, and SaaS launches with clean responsive layouts.",
    deliverables: [
      "Startup & SaaS landing pages",
      "Product showcase websites",
      "Conversion-focused sections & fast load times",
    ],
    examples: [
      {
        title: "Gym Fitness Website",
        liveUrl: "https://gym-website-three-sable.vercel.app/",
        label: "Product Site",
      },
      {
        title: "Nyra AI Workspace",
        liveUrl: "https://nyra-ai-chatbot.vercel.app/",
        label: "AI Product",
      },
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
      "Modern UI redesigns for outdated websites with mobile-first responsive improvements, clean component architecture, and frontend performance optimization.",
    deliverables: [
      "Modern UI redesigns & design systems",
      "Mobile-first responsive improvements",
      "Frontend speed & SEO optimization",
    ],
    examples: [
      {
        title: "React Design System",
        liveUrl: "https://reactdesignsystem.vercel.app/",
        label: "UI System",
      },
      {
        title: "Portfolio UI Refresh",
        liveUrl: "https://poojadaki-portfoliowebsite.vercel.app/",
        label: "Next.js 15",
      },
    ],
    icon: RefreshCw,
    badge: "REDESIGN & MODERNIZATION",
    tagBg: "bg-[#F3FAF5]",
    tagText: "text-[#2E8B57]",
    tagBorder: "border-[#C1E7CE]",
    accentColor: "#82D9A7",
  },
];
