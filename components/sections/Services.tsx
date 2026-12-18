"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { services, Service } from "@/data/services";
import { gsap } from "@/lib/animations/gsapSetup";

export default function Services() {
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
            delay: (idx % 3) * 0.1,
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

  const handleInquire = (serviceTitle: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-service-inquiry", {
          detail: { service: serviceTitle },
        })
      );
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative pt-16 sm:pt-20 pb-20 sm:pb-28 overflow-hidden bg-[#FFF8F5]"
    >
      {/* Background ambient light */}
      <div className="pointer-events-none absolute top-1/4 -right-20 w-[550px] h-[550px] rounded-full bg-gradient-to-bl from-[#FCE8E8]/70 via-[#FFF1EC]/35 to-transparent blur-3xl opacity-75 select-none -z-10" />
      <div className="pointer-events-none absolute bottom-1/4 -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#E8DDF7]/55 via-[#FCE8E8]/40 to-transparent blur-3xl opacity-70 select-none -z-10" />

      {/* Floating decorative sparkles */}
      <div className="pointer-events-none absolute top-16 left-12 text-[#E85D8B] text-xl animate-float-slow select-none opacity-40">
        ✦
      </div>
      <div className="pointer-events-none absolute bottom-20 right-14 text-[#FAD074] text-lg animate-float-slow select-none opacity-45">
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
            <span>SERVICES &amp; EXPERTISE</span>
          </div>

          <h2
            ref={headingRef}
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
            style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
          >
            Services I{" "}
            <span className="text-[#E85D8B] relative inline-block">
              Offer.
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
            End-to-end web engineering for Indian and international clients — from high-converting landing pages to scalable full-stack applications.
          </p>
        </div>

        {/* Services Cards Grid (Strict 3 columns on desktop, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {services.map((service: Service, idx: number) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group relative rounded-[22px] sm:rounded-[24px] p-6 sm:p-7 border-2 border-[#F0DCE3] bg-gradient-to-br from-white via-[#FFFDFD] to-[#FAF6FE] shadow-[0_8px_24px_-8px_rgba(232,93,139,0.12)] hover:-translate-y-1 hover:shadow-[0_14px_32px_-6px_rgba(232,93,139,0.18)] hover:border-[#F29AB2] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#F0DCE3]/80">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${service.tagBg} border ${service.tagBorder} ${service.tagText} shadow-2xs group-hover:scale-105 transition-transform`}
                      >
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3]">
                        {service.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#EADDE3] shadow-2xs">
                      <span className="text-[11px] font-mono font-bold text-[#E85D8B]">
                        {service.number}
                      </span>
                      <span className="text-[10px] font-mono text-[#A396A3]">/ 03</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3
                    className="text-lg sm:text-xl font-bold tracking-tight text-[#302535] font-kalam leading-snug mb-2 group-hover:text-[#E85D8B] transition-colors"
                    style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#756875] leading-relaxed font-normal mb-4">
                    {service.description}
                  </p>

                  {/* Deliverables / Scope */}
                  <div className="pt-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-2">
                      Key Deliverables:
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#302535]">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 leading-snug">
                          <span className="text-[#E85D8B] text-xs leading-tight font-bold mt-0.5">
                            ✦
                          </span>
                          <span className="text-[#5A4D5D] font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Live Website Examples */}
                  {service.examples && service.examples.length > 0 && (
                    <div className="pt-4 mt-4 border-t border-[#F0DCE3]/70">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-2">
                        Website Examples:
                      </span>
                      <div className="space-y-1.5">
                        {service.examples.map((example) => (
                          <a
                            key={example.title}
                            href={example.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#F0DCE3] bg-[#FFF8F6] px-3 py-1.5 text-xs transition-all hover:border-[#F29AB2] hover:bg-[#FFF0F4] group/ex"
                          >
                            <div className="min-w-0">
                              <span className="font-bold text-[#302535] group-hover/ex:text-[#E85D8B] transition-colors truncate block">
                                {example.title}
                              </span>
                            </div>
                            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#0A66C2]">
                              Live Preview
                              <ArrowUpRight
                                size={11}
                                className="transition-transform group-hover/ex:translate-x-0.5 group-hover/ex:-translate-y-0.5"
                              />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card CTA */}
                <div className="pt-4 mt-4 border-t border-[#F0DCE3]/70">
                  <a
                    href="#contact"
                    onClick={() => handleInquire(service.title)}
                    className="w-full inline-flex items-center justify-between rounded-full bg-[#FFF5F7] text-[#E85D8B] border border-[#F8D2D9] px-4 py-2 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#E85D8B] hover:text-white group/btn active:scale-95"
                  >
                    <span>Inquire for this Service</span>
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
