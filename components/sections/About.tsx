"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap, CheckCircle2, Lightbulb, Palette, Code2, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/animations/gsapSetup";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const introTextRef = useRef<HTMLParagraphElement>(null);
  const eduCardRef = useRef<HTMLDivElement>(null);
  const processLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        photoRef.current,
        { opacity: 0, scale: 0.92, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          tagRef.current,
          { opacity: 0, y: 16, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45 },
          "-=0.35"
        )
        .fromTo(
          statementRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.25"
        )
        .fromTo(
          introTextRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.25"
        )
        .fromTo(
          eduCardRef.current,
          { opacity: 0, y: 22, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          processLineRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.2"
        );


      // Subtle parallax on decorative floating elements
      const floatingSparkles = sectionRef.current?.querySelectorAll(".about-parallax-item");
      if (floatingSparkles && floatingSparkles.length > 0) {
        gsap.to(floatingSparkles, {
          y: -25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-8 sm:py-10 lg:py-12 overflow-hidden bg-[#FFF8F5]"
    >

      <div className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden select-none -z-10">
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1440 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M1440,0 C1100,80 800,10 600,220 C400,430 850,650 400,820 C200,900 80,880 0,980 L0,1000 L1440,1000 Z"
            fill="#FCE8E8"
            opacity="0.4"
          />
          <path
            d="M1440,150 C1200,240 950,180 750,380 C550,580 900,750 350,920 L1440,1000 Z"
            fill="#FFF1EC"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="about-parallax-item pointer-events-none absolute top-8 right-12 text-[#E85D8B] text-sm animate-float-slow select-none opacity-35">✦</div>
      <div className="about-parallax-item pointer-events-none absolute bottom-10 left-8 text-[#FAD074] text-xs animate-float-slow select-none opacity-45">★</div>

      <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">

          {/* LEFT: Profile Picture with Layered Circular Pink Waves Background */}
          <div ref={photoRef} className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-[300px] h-[300px] xs:w-[340px] xs:h-[340px] sm:w-[380px] sm:h-[380px] lg:w-[410px] lg:h-[410px] flex items-center justify-center select-none">
              
              {/* Concentric Pink Circular Waves Background */}
              <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full filter drop-shadow-[0_12px_32px_rgba(232,93,139,0.2)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="wavePinkOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF0F5" />
                      <stop offset="100%" stopColor="#FFE4EE" />
                    </linearGradient>
                    <linearGradient id="wavePinkMid" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFE0EB" />
                      <stop offset="100%" stopColor="#FFD2E2" />
                    </linearGradient>
                    <linearGradient id="wavePinkInner" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFC8DA" />
                      <stop offset="100%" stopColor="#FFB8CE" />
                    </linearGradient>
                  </defs>

                  {/* Outer Wave Circle */}
                  <path
                    d="M 373.0 200.0 Q 394.0 234.2 362.6 259.2 Q 370.6 298.5 332.5 311.2 Q 326.6 350.9 286.5 349.8 Q 267.4 385.1 230.0 370.4 Q 200.0 397.0 170.0 370.4 Q 132.6 385.1 113.5 349.8 Q 73.4 350.9 67.5 311.2 Q 29.4 298.5 37.4 259.2 Q 6.0 234.2 27.0 200.0 Q 6.0 165.8 37.4 140.8 Q 29.4 101.5 67.5 88.8 Q 73.4 49.1 113.5 50.2 Q 132.6 14.9 170.0 29.6 Q 200.0 3.0 230.0 29.6 Q 267.4 14.9 286.5 50.2 Q 326.6 49.1 332.5 88.8 Q 370.6 101.5 362.6 140.8 Q 394.0 165.8 373.0 200.0 Z"
                    fill="url(#wavePinkOuter)"
                    stroke="#F8BFD0"
                    strokeWidth="2"
                    opacity="0.85"
                  />

                  {/* Middle Wave Circle */}
                  <path
                    d="M 345.0 200.0 Q 360.9 236.7 330.6 262.9 Q 329.0 302.9 290.4 313.4 Q 271.6 348.7 232.3 341.4 Q 200.0 365.0 167.7 341.4 Q 128.4 348.7 109.6 313.4 Q 71.0 302.9 69.4 262.9 Q 39.1 236.7 55.0 200.0 Q 39.1 163.3 69.4 137.1 Q 71.0 97.1 109.6 86.6 Q 128.4 51.3 167.7 58.6 Q 200.0 35.0 232.3 58.6 Q 271.6 51.3 290.4 86.6 Q 329.0 97.1 330.6 137.1 Q 360.9 163.3 345.0 200.0 Z"
                    fill="url(#wavePinkMid)"
                    stroke="#F29AB2"
                    strokeWidth="2"
                  />

                  {/* Inner Wave Circle */}
                  <path
                    d="M 317.0 200.0 Q 328.5 234.4 301.3 258.5 Q 294.0 294.0 258.5 301.3 Q 234.4 328.5 200.0 317.0 Q 165.6 328.5 141.5 301.3 Q 106.0 294.0 98.7 258.5 Q 71.5 234.4 83.0 200.0 Q 71.5 165.6 98.7 141.5 Q 106.0 106.0 141.5 98.7 Q 165.6 71.5 200.0 83.0 Q 234.4 71.5 258.5 98.7 Q 294.0 106.0 301.3 141.5 Q 328.5 165.6 317.0 200.0 Z"
                    fill="url(#wavePinkInner)"
                    stroke="#E85D8B"
                    strokeWidth="2"
                  />

                  {/* Ripple Wave Circle Rings */}
                  <circle
                    cx="200"
                    cy="200"
                    r="132"
                    fill="none"
                    stroke="#E85D8B"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    opacity="0.45"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="172"
                    fill="none"
                    stroke="#E85D8B"
                    strokeWidth="1.2"
                    strokeDasharray="3 6"
                    opacity="0.3"
                  />
                </svg>
              </div>

              {/* Circular Profile Picture */}
              <div className="relative z-10 w-48 h-48 xs:w-52 xs:h-52 sm:w-56 sm:h-56 rounded-full overflow-hidden border-[5px] border-white shadow-[0_14px_36px_rgba(232,93,139,0.25)] ring-2 ring-[#FFB6CC] bg-white group">
                <Image
                  src="/images/pooja-profile.webp"
                  alt="Pooja profile photo"
                  fill
                  sizes="(max-width: 640px) 210px, 230px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Whimsical sparkle accents */}
              <span className="absolute top-2 right-4 text-[#E85D8B] text-lg pointer-events-none select-none animate-float-slow opacity-90">✦</span>
              <span className="absolute bottom-4 left-3 text-[#FAD074] text-base pointer-events-none select-none animate-float-slow opacity-90">★</span>
            </div>
          </div>

          {/* RIGHT: Badge, Heading, Contents, and Academic Background Card */}
          <div className="lg:col-span-7 flex flex-col items-start text-left w-full">

            <div
              ref={tagRef}
              className="inline-flex items-center gap-2 mb-3 sm:mb-4 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
              <span>ABOUT</span>
            </div>

            <h2
              ref={statementRef}
              className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
              style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
            >
              A little{" "}
              <span className="text-[#E85D8B] relative inline-block">
                about me.
              </span>
            </h2>

            <p
              ref={introTextRef}
              className="mt-3.5 text-sm sm:text-base lg:text-[16px] leading-relaxed sm:leading-[1.75] text-[#5A4D5D] font-normal"
            >
              It started with a simple curiosity about how websites and applications were built. That curiosity grew through learning, experimenting, and creating projects of my own. I enjoy exploring ideas, solving problems, and paying attention to the small details that make a digital experience feel thoughtful.
            </p>

            <div
              ref={eduCardRef}
              className="pastel-card group/edu relative w-full mt-6 rounded-[22px] sm:rounded-[24px] p-5 sm:p-6 border-2 border-[#F0DCE3] bg-gradient-to-br from-white via-[#FFFDFD] to-[#FAF6FE] shadow-[0_8px_24px_-8px_rgba(232,93,139,0.12)] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(232,93,139,0.18)] hover:border-[#F29AB2]"
            >

              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E85D8B] via-[#9D80E4] to-[#8DDDE5]" />

              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#F0DCE3]">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FCE8E8] text-[#E85D8B] shadow-2xs group-hover/edu:scale-105 transition-transform">
                    <GraduationCap size={16} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#302535] font-kalam leading-tight">
                    Academic Background
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#E85D8B] shadow-2xs">
                  <CheckCircle2 size={10} className="text-[#E85D8B]" />
                  Class of 2023
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-base sm:text-lg font-bold text-[#302535] font-kalam leading-snug">
                  B.Tech in Information Technology
                </p>
                <p className="text-xs text-[#6D5D70] leading-relaxed">
                  A foundation in software engineering, databases, and web development.
                </p>
              </div>
            </div>

          </div>

        </div>

        <div
          ref={processLineRef}
          className="mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-[#F0DCE3]/80 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
        >

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-left">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A396A3]">
              HOW I BUILD:
            </span>

            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white border border-[#F0DCE3] shadow-2xs text-xs font-bold text-[#302535]">
              <span className="inline-flex items-center gap-1 text-[#E85D8B]">
                <Lightbulb size={12} />
                <span>Idea</span>
              </span>
              <span className="text-[#C4B5C7]">&rarr;</span>
              <span className="inline-flex items-center gap-1 text-[#8B72D8]">
                <Palette size={12} />
                <span>Design</span>
              </span>
              <span className="text-[#C4B5C7]">&rarr;</span>
              <span className="inline-flex items-center gap-1 text-[#289BB5]">
                <Code2 size={12} />
                <span>Build</span>
              </span>
            </div>
          </div>

          <a
            href="#skills"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#E85D8B] hover:text-[#8B72D8] transition-colors group font-kalam"
          >
            <span>Explore My Tech Stack &amp; Skills</span>
            <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

      </div>
    </section>
  );
}