"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { demoWebsites } from "@/data/demo-websites";
import { gsap } from "@/lib/animations/gsapSetup";

export default function ConceptShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );

      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            delay: (idx % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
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
      id="concepts"
      ref={sectionRef}
      className="relative py-10 sm:py-14 overflow-hidden bg-[#FFF8F5]"
    >
      <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">
        {/* Compact Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9 text-left"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-3 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
              <span>CONCEPT SHOWCASE</span>
            </div>

            <h2
              className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
              style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
            >
              Creative{" "}
              <span className="text-[#E85D8B] relative inline-block">
                Concepts.
                <motion.svg
                  className="absolute -bottom-1 left-0 w-full h-3 overflow-visible pointer-events-none text-[#E85D8B]"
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
          </div>

          <p className="text-xs sm:text-sm text-[#756875] font-normal max-w-md leading-relaxed">
            Experimental UI concepts and industry-focused website prototypes exploring booking, SaaS, e-commerce, and redesign flows.
          </p>
        </div>

        {/* Compact 2x2 Horizontal Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {demoWebsites.map((concept, idx) => {
            const hasLiveUrl = Boolean(concept.liveUrl && concept.liveUrl.trim().length > 0);
            return (
              <div
                key={concept.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group flex items-center gap-3.5 sm:gap-4 rounded-[18px] p-3 sm:p-3.5 border border-[#F0DCE3] bg-white shadow-[0_4px_16px_-6px_rgba(232,93,139,0.1)] hover:border-[#F29AB2] hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Compact Thumbnail */}
                <div className="relative w-24 xs:w-28 sm:w-32 aspect-[16/10] shrink-0 overflow-hidden rounded-[12px] border border-[#F0DCE3] bg-[#FFF8F6]">
                  <Image
                    src={concept.image}
                    alt={`${concept.title} concept preview`}
                    fill
                    sizes="(max-width: 640px) 112px, 128px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Compact Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border truncate ${concept.accentBg} ${concept.accentText} ${concept.accentBorder}`}
                    >
                      {concept.category}
                    </span>

                    {hasLiveUrl ? (
                      <a
                        href={concept.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0A66C2] hover:underline"
                      >
                        Live Preview
                        <ArrowUpRight size={10} />
                      </a>
                    ) : (
                      <span className="shrink-0 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#C82D62]">
                        <Sparkles size={10} />
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#302535] font-kalam leading-snug truncate group-hover:text-[#E85D8B] transition-colors"
                    style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                  >
                    {concept.title}
                  </h3>

                  <p className="text-xs text-[#756875] leading-snug line-clamp-1 mt-0.5">
                    {concept.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
