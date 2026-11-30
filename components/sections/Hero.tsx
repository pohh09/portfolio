"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { gsap } from "@/lib/animations/gsapSetup";

const rotatingTitles = [
  "Full Stack Developer",
  "MERN Stack",
  "React",
  "Next.js",
  "Frontend",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rotatorRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % rotatingTitles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(badgeRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(headingRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2")
        .fromTo(rotatorRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
        .fromTo(descRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
        .fromTo(ctaRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
        .fromTo(socialRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
        .fromTo(photoRef.current, { opacity: 0, scale: 0.94, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.7 }, "-=0.5");

      const sparkles = containerRef.current?.querySelectorAll(".hero-sparkle");
      if (sparkles && sparkles.length > 0) {
        gsap.fromTo(
          sparkles,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(2)", delay: 0.4 }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
    >
      {/* ── Main Hero Panel ─────────────────────────────────────────────────── */}
      <div className="relative w-full bg-[#FFE8EE] pt-28 sm:pt-36 lg:pt-36 pb-14 sm:pb-18 lg:pb-20 overflow-hidden">
        {/* Ambient background glows */}
        <div className="pointer-events-none absolute -top-40 -right-24 w-[750px] h-[750px] rounded-full bg-gradient-to-bl from-[#FFD6E5]/60 to-transparent" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#FFE8D0]/50 to-transparent" />
        <div className="pointer-events-none absolute top-1/3 left-1/3 w-[450px] h-[450px] rounded-full bg-[#FFF0F4]/40" />

        {/* Floating doodle decorations */}
        <span className="hero-sparkle pointer-events-none absolute top-32 left-[8%] text-3xl opacity-0 text-[#FAD074]">✦</span>
        <span className="hero-sparkle pointer-events-none absolute top-52 left-[5%] text-xl text-[#E94F83] opacity-0">✦</span>
        <span className="hero-sparkle pointer-events-none absolute top-28 right-[36%] text-2xl text-[#FAD074] opacity-0">★</span>
        <span className="hero-sparkle pointer-events-none absolute bottom-24 right-[42%] text-lg text-[#B9A1E8] opacity-0">✦</span>
        <span className="hero-sparkle pointer-events-none absolute bottom-16 left-[38%] text-xl text-[#82D9A7] opacity-0">★</span>

        {/* ── Content Grid (Two-Column Layout) ─────────────────────────────────── */}
        <div className="relative z-10 mx-auto w-[94%] sm:w-[90%] max-w-[1550px] px-2 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">

            {/* ──────────── LEFT COLUMN — CONTENT ──────────── */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center text-left">
              {/* Small introduction */}
              <div ref={badgeRef} className="opacity-0 mb-3 sm:mb-4 flex items-center gap-2">
                <span className="font-kalam text-xl sm:text-2xl text-[#542B43] font-bold tracking-wide">
                  Hi, I&apos;m Pooja Daki.
                </span>
              </div>

              {/* Main Heading */}
              <h1
                ref={headingRef}
                className="opacity-0 font-kalam font-bold text-[#542B43] text-4xl sm:text-5xl lg:text-6xl xl:text-[3.9rem] leading-[1.15] tracking-tight mb-3 sm:mb-4"
              >
                Building modern{" "}
                <span className="text-[#E94F83]">digital experiences.</span>
              </h1>

              {/* Dynamic Rotating Roles Pill */}
              <div ref={rotatorRef} className="opacity-0 mb-6 sm:mb-7 flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 border border-[#F8D2D9] shadow-2xs backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#E94F83] animate-ping shrink-0" />
                  <div className="h-6 min-w-[170px] sm:min-w-[210px] flex items-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={rotatingTitles[titleIndex]}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                        className="font-mono text-xs sm:text-sm font-bold text-[#E94F83] tracking-wide whitespace-nowrap"
                      >
                        {rotatingTitles[titleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p
                ref={descRef}
                className="opacity-0 mb-8 sm:mb-9 max-w-[620px] text-base sm:text-lg lg:text-xl leading-relaxed text-[#49343A] font-[600]"
                style={{ fontFamily: "var(--font-nunito), Nunito, sans-serif" }}
              >
                I build responsive websites, modern user interfaces and full-stack web applications using React, Next.js and TypeScript. I enjoy turning ideas into functional digital products.
              </p>

              {/* CTA Buttons (3 buttons as requested) */}
              <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-3 sm:gap-3.5 mb-7 sm:mb-8">
                {/* 1. View Projects */}
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E94F83] hover:bg-[#D43A6E] px-5 sm:px-6 py-2.5 sm:py-2.5 text-sm sm:text-base font-bold text-white shadow-[0_6px_20px_rgba(233,79,131,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(233,79,131,0.42)] active:translate-y-0"
                >
                  View Projects
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>

                {/* 2. Hire Me */}
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#542B43] bg-[#542B43] hover:bg-[#3D1E30] hover:border-[#3D1E30] px-5 sm:px-6 py-2.5 sm:py-2.5 text-sm sm:text-base font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(84,43,67,0.22)] active:translate-y-0"
                >
                  Hire Me
                  <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
                </a>

                {/* 3. Download Resume */}
                <a
                  href="/resume.pdf"
                  download
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#E94F83] bg-white px-5 sm:px-6 py-2.5 sm:py-2.5 text-sm sm:text-base font-bold text-[#E94F83] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF0F4] hover:shadow-[0_6px_16px_rgba(233,79,131,0.15)] active:translate-y-0"
                >
                  Download Resume
                  <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>

              {/* Social Links (GitHub, LinkedIn, Email) */}
              <div ref={socialRef} className="opacity-0 flex items-center gap-3">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#A38898] mr-1">
                  Connect:
                </span>
                {[
                  { href: "https://github.com/pohh09", icon: FaGithub, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/pooja-daki/", icon: FaLinkedin, label: "LinkedIn" },
                  { href: "mailto:poojadaki12@gmail.com", icon: HiOutlineMail, label: "Email" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F0DCE3] bg-white text-[#756875] hover:text-[#E94F83] hover:bg-[#FCE8EE] hover:border-[#F8D2D9] transition-all shadow-xs hover:-translate-y-0.5"
                  >
                    <Icon size={18} />
                  </a>
                ))}
                <span className="text-xs sm:text-sm font-kalam font-bold text-[#E94F83] italic ml-2">
                  Available for opportunities ✨
                </span>
              </div>
            </div>

            {/* ──────────── RIGHT COLUMN — DEVELOPER ILLUSTRATION ──────────── */}
            <div
              ref={photoRef}
              className="lg:col-span-6 xl:col-span-7 flex justify-center lg:justify-end items-center opacity-0 mt-6 lg:mt-0"
            >
              <div className="relative w-full max-w-[620px] sm:max-w-[680px] lg:max-w-[720px] xl:max-w-[820px] 2xl:max-w-[880px] flex items-center justify-center lg:justify-end">
                {/* Subtle soft ambient glow behind the character */}
                <div className="absolute inset-2 sm:inset-4 rounded-full bg-gradient-to-tr from-[#FFD6E5]/70 via-[#FFF0F4]/60 to-[#FFE8D0]/50 opacity-80 blur-2xl -z-10" />

                <div className="relative w-full aspect-[1024/682] select-none transition-transform duration-300 hover:scale-[1.02]">
                  <Image
                    src="/hero-anime.png"
                    alt="Pooja Daki - Full Stack Developer Workspace Illustration"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 720px, 880px"
                    priority
                    className="object-contain drop-shadow-[0_16px_32px_rgba(233,79,131,0.2)]"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom Wave-Shaped Divider (Smooth elegant curve transitioning to next section) ── */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none -mt-[1px] relative z-20">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20 lg:h-24 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,45 C1240,95 960,15 720,60 C480,100 240,10 0,55 Z"
            fill="#FFE8EE"
          />
        </svg>
      </div>
    </section>
  );
}
