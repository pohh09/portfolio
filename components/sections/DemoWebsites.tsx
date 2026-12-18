"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { demoWebsites } from "@/data/demo-websites";
import { gsap } from "@/lib/animations/gsapSetup";

export default function DemoWebsites() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: (idx % 2) * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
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
      id="demo-websites"
      ref={sectionRef}
      className="relative pt-14 sm:pt-18 pb-18 sm:pb-24 overflow-hidden bg-[#FFF8F5]"
    >
      <div className="pointer-events-none absolute top-1/4 -left-20 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-[#FCE8E8]/60 via-[#FFF1EC]/35 to-transparent blur-3xl opacity-75 select-none -z-10" />
      <div className="pointer-events-none absolute bottom-1/4 -right-20 w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-[#E8DDF7]/50 via-[#FCE8E8]/35 to-transparent blur-3xl opacity-70 select-none -z-10" />

      <div className="pointer-events-none absolute top-14 right-14 text-[#E85D8B] text-xl animate-float-slow select-none opacity-40">
        ✦
      </div>
      <div className="pointer-events-none absolute bottom-16 left-12 text-[#FAD074] text-lg animate-float-slow select-none opacity-45">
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
            <span>CONCEPT SHOWCASE</span>
          </div>

          <h2
            ref={headingRef}
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
            style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
          >
            Demo{" "}
            <span className="text-[#E85D8B] relative inline-block">
              Websites.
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
            Tailored website concepts built for real business use cases — preview upcoming live demos.
          </p>
        </div>

        {/* 4 Demo Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {demoWebsites.map((demo, idx) => {
            const hasLiveUrl = Boolean(demo.liveUrl && demo.liveUrl.trim().length > 0);
            return (
              <div
                key={demo.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group relative rounded-[22px] p-4 sm:p-5 border-2 border-[#F0DCE3] bg-white shadow-[0_8px_24px_-8px_rgba(232,93,139,0.1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_-6px_rgba(232,93,139,0.18)] hover:border-[#F29AB2] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Preview Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#F0DCE3] bg-[#FFF8F6] mb-4">
                    <Image
                      src={demo.image}
                      alt={`${demo.title} placeholder preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                      loading="lazy"
                    />
                  </div>

                  {/* Category Badge */}
                  <span
                    className={`inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-2.5 ${demo.accentBg} ${demo.accentText} ${demo.accentBorder}`}
                  >
                    {demo.category}
                  </span>

                  {/* Title */}
                  <h3
                    className="text-lg font-bold tracking-tight text-[#302535] font-kalam leading-snug mb-1.5 group-hover:text-[#E85D8B] transition-colors"
                    style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                  >
                    {demo.title}
                  </h3>

                  {/* One-line description */}
                  <p className="text-xs text-[#756875] leading-relaxed font-normal line-clamp-2">
                    {demo.description}
                  </p>
                </div>

                {/* Live Demo Link / Coming soon */}
                <div className="pt-4 mt-4 border-t border-[#F0DCE3]/70 flex items-center justify-between gap-2">
                  {hasLiveUrl ? (
                    <a
                      href={demo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between rounded-full bg-[#FFF5F7] text-[#E85D8B] border border-[#F8D2D9] px-4 py-1.5 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#E85D8B] hover:text-white group/btn"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        size={13}
                        className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <div className="w-full inline-flex items-center justify-between rounded-full bg-[#FFF8F6] text-[#756875] border border-[#EADDE3] px-3.5 py-1.5 text-xs font-bold">
                      <span>Live Demo</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-2 py-0.5 text-[10px] font-mono font-bold text-[#E85D8B]">
                        <Clock size={10} />
                        Coming soon
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
