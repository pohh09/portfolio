"use client";

import { useEffect, useRef } from "react";
import {
  MessageSquareText,
  Compass,
  FileCheck2,
  Code2,
  Rocket,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/animations/gsapSetup";

const steps = [
  {
    number: "01",
    title: "Requirement Discussion",
    subtitle: "Discovery & Goals",
    description:
      "Understand the client's requirements, target audience, business goals, and project expectations through an initial discussion.",
    icon: MessageSquareText,
    accent: "#E85D8B",
    bg: "bg-[#FFF5F7]",
    border: "border-[#F8D2D9]",
    badgeText: "text-[#E85D8B]",
  },
  {
    number: "02",
    title: "Planning",
    subtitle: "Scope & Design",
    description:
      "Discuss scope, features, responsive layouts, technical architecture, and Figma or visual design references.",
    icon: Compass,
    accent: "#FAD074",
    bg: "bg-[#FFFDF4]",
    border: "border-[#F8DC82]",
    badgeText: "text-[#B8860B]",
  },
  {
    number: "03",
    title: "Proposal",
    subtitle: "Scope & Timeline",
    description:
      "Share project scope, milestone breakdown, quotation, and delivery timeline before writing code for complete alignment.",
    icon: FileCheck2,
    accent: "#9D80E4",
    bg: "bg-[#FAF7FE]",
    border: "border-[#D6C4F0]",
    badgeText: "text-[#8B72D8]",
  },
  {
    number: "04",
    title: "Development",
    subtitle: "Build & Test",
    description:
      "Build and test the website/application with clean code, modern stacks, responsive UI, and iterative review checkpoints.",
    icon: Code2,
    accent: "#0A66C2",
    bg: "bg-[#F4FCFD]",
    border: "border-[#D0E7FF]",
    badgeText: "text-[#0A66C2]",
  },
  {
    number: "05",
    title: "Delivery",
    subtitle: "Deploy & Handover",
    description:
      "Deploy to production, perform cross-browser and performance checks, and hand over the completed project with full guidance.",
    icon: Rocket,
    accent: "#2FB86A",
    bg: "bg-[#F4FDF8]",
    border: "border-[#C3F0D6]",
    badgeText: "text-[#1E824C]",
  },
];

export default function HowIWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 88%",
          once: true,
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
      });

      headerTl
        .fromTo(
          tagRef.current,
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4 }
        )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.25"
        );

      stepsRef.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: idx * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-i-work"
      ref={sectionRef}
      className="relative pt-14 sm:pt-18 pb-18 sm:pb-24 overflow-hidden bg-[#FFF8F5]"
    >
      {/* Decorative Parallax Sparkles */}
      <div className="pointer-events-none absolute top-12 right-10 text-[#E85D8B] text-lg select-none opacity-35">
        ✦
      </div>
      <div className="pointer-events-none absolute bottom-16 left-8 text-[#B9A1E8] text-base select-none opacity-30">
        ★
      </div>

      <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-10 sm:mb-14 text-left">
          <div
            ref={tagRef}
            className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
            <span>HOW I WORK</span>
          </div>

          <h2
            ref={headingRef}
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
            style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
          >
            A transparent{" "}
            <span className="text-[#E85D8B] relative inline-block">
              process.
              <motion.svg
                className="absolute -bottom-1.5 left-0 w-full h-3.5 overflow-visible pointer-events-none text-[#E85D8B]"
                viewBox="0 0 200 12"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              >
                <motion.path
                  d="M2,7 C50,2 150,11 198,5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </h2>

          <p
            ref={subtitleRef}
            className="mt-3 text-xs sm:text-sm lg:text-base text-[#756875] font-normal leading-relaxed"
          >
            Simple, structured, and predictable. Here is how I collaborate with freelance clients from concept to launch.
          </p>
        </div>

        {/* 5-Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  stepsRef.current[idx] = el;
                }}
                className="group relative rounded-[20px] sm:rounded-[22px] p-5 sm:p-5.5 border-2 border-[#F0DCE3] bg-white shadow-[0_6px_20px_-6px_rgba(232,93,139,0.1)] hover:-translate-y-1 hover:border-[#F29AB2] hover:shadow-[0_10px_26px_-6px_rgba(232,93,139,0.16)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#F0DCE3]/80">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${step.bg} border ${step.border} ${step.badgeText} shadow-2xs group-hover:scale-105 transition-transform`}
                    >
                      <Icon size={16} />
                    </div>

                    <span className="text-[11px] font-mono font-bold text-[#E85D8B] px-2 py-0.5 rounded-full bg-[#FFF5F7] border border-[#F8D2D9]">
                      Step {step.number}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-1">
                    {step.subtitle}
                  </span>

                  <h3
                    className="text-base sm:text-lg font-bold tracking-tight text-[#302535] font-kalam leading-tight mb-2 group-hover:text-[#E85D8B] transition-colors"
                    style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#756875] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Step Indicator Bar */}
                <div className="pt-4 mt-3 border-t border-[#F0DCE3]/60 flex items-center justify-between text-[10px] font-mono text-[#A396A3]">
                  <span>Phase 0{idx + 1}</span>
                  <span className="text-[#E85D8B] font-bold">✦</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Footer Action */}
        <div className="mt-10 sm:mt-14 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-[22px] border border-[#F0DCE3] bg-gradient-to-r from-white via-[#FFFDFC] to-[#FFF5F7] shadow-2xs">
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E85D8B] text-white shadow-2xs">
              <Sparkles size={18} />
            </div>
            <div>
              <p
                className="text-sm sm:text-base font-bold text-[#302535] font-kalam leading-tight"
                style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
              >
                Have a project or timeline in mind?
              </p>
              <span className="text-[11px] font-mono text-[#756875]">
                Let&apos;s discuss scope, goals, and quotation tailored to your needs.
              </span>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#302535] hover:bg-[#E85D8B] text-white px-5 py-2 text-xs font-bold shadow-2xs transition-all hover:scale-105 active:scale-95"
          >
            <span>Start a Project Discussion</span>
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
