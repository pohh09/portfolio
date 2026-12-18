"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub, FaFigma, FaLinkedin } from "react-icons/fa";
import { Project, ProjectCategory, projects } from "@/data/projects";
import { gsap } from "@/lib/animations/gsapSetup";

type ProjectStyle = {
  wash: string;
  glow: string;
  tagBg: string;
  tagText: string;
  tagBorder: string;
  badge: string;
  role: string;
  imageBg?: string;
  imageClass?: string;
};

const defaultProjectStyle: ProjectStyle = {
  wash: "from-[#FFF5F7]/70 via-[#FFFDFC] to-transparent",
  glow: "rgba(232, 93, 139, 0.12)",
  tagBg: "bg-[#FCE8E8]",
  tagText: "text-[#E85D8B]",
  tagBorder: "border-[#F8D2D9]",
  badge: "WEB APPLICATION",
  role: "Engineering",
};

const projectStylesById: Record<number, ProjectStyle> = {
  1: {
    wash: "from-[#FFF5F7]/70 via-[#FFFDFC] to-transparent",
    glow: "rgba(232, 93, 139, 0.12)",
    tagBg: "bg-[#FCE8E8]",
    tagText: "text-[#E85D8B]",
    tagBorder: "border-[#F8D2D9]",
    badge: "FULL-STACK MERN + AI PLATFORM",
    role: "Full-Stack + AI",
  },
  2: {
    wash: "from-[#FDF2F8]/80 via-[#FFFDFC] to-transparent",
    glow: "rgba(217, 38, 136, 0.16)",
    tagBg: "bg-[#FCE7F3]",
    tagText: "text-[#BE185D]",
    tagBorder: "border-[#FBCFE8]",
    badge: "AI POWERED WORKSPACE • GEMINI AI",
    role: "Full-Stack + AI",
    imageBg: "bg-[#06040A]",
    imageClass: "object-contain",
  },
  3: {
    wash: "from-[#FFF5F7]/70 via-[#FFFDFC] to-transparent",
    glow: "rgba(232, 93, 139, 0.12)",
    tagBg: "bg-[#FCE8E8]",
    tagText: "text-[#E85D8B]",
    tagBorder: "border-[#F8D2D9]",
    badge: "INTERACTIVE PORTFOLIO • NEXT.JS 15",
    role: "Portfolio Engineering",
  },
  4: {
    wash: "from-[#FFFDF4]/80 via-[#FFFDFC] to-transparent",
    glow: "rgba(250, 208, 116, 0.14)",
    tagBg: "bg-[#FDEEB8]",
    tagText: "text-[#B8860B]",
    tagBorder: "border-[#F8DC82]",
    badge: "FITNESS WEB APPLICATION • REACT",
    role: "Frontend Web",
  },
};

function getDomainLabel(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

const projectGroups: {
  id: ProjectCategory;
  heading: string;
  subtitle: string;
  badge: string;
}[] = [
    {
      id: "client-website",
      heading: "Client-Style Websites",
      subtitle: "Responsive landing pages, portfolios, and conversion-ready web experiences.",
      badge: "For Businesses & Clients",
    },
    {
      id: "fullstack-app",
      heading: "Full-Stack Apps",
      subtitle: "End-to-end MERN & AI platforms engineered with authentication, APIs, and complex state.",
      badge: "For Engineering Teams & Recruiters",
    },
  ];

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const projectRowsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      projectRowsRef.current.forEach((row) => {
        if (!row) return;

        const infoEl = row.querySelector(".proj-info");
        const frameEl = row.querySelector(".proj-frame");
        const imageEl = row.querySelector(".proj-image");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            once: true,
            toggleActions: "play none none none",
          },
          defaults: { ease: "power3.out" },
        });

        if (infoEl) {
          tl.fromTo(
            infoEl,
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 0.55 }
          );
        }

        if (frameEl) {
          tl.fromTo(
            frameEl,
            { opacity: 0, scale: 0.97, y: 18 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6 },
            "-=0.35"
          );
        }

        if (imageEl) {
          tl.fromTo(
            imageEl,
            { opacity: 0.85, scale: 1.02 },
            { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
            "-=0.45"
          );
        }
      });

      const decorItems = sectionRef.current?.querySelectorAll(".projects-parallax-item");
      if (decorItems && decorItems.length > 0) {
        gsap.to(decorItems, {
          y: -30,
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
      id="projects"
      ref={sectionRef}
      className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 overflow-hidden bg-[#FFF8F5]"
    >

      <div className="pointer-events-none absolute top-1/4 -left-20 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#FCE8E8]/70 via-[#FFF1EC]/40 to-transparent blur-3xl opacity-75 select-none -z-10" />
      <div className="pointer-events-none absolute bottom-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#E8DDF7]/55 via-[#FCE8E8]/45 to-transparent blur-3xl opacity-70 select-none -z-10" />

      <div className="projects-parallax-item pointer-events-none absolute top-16 right-16 text-[#E85D8B] text-xl animate-float-slow select-none opacity-40">✦</div>
      <div className="projects-parallax-item pointer-events-none absolute top-1/3 left-8 text-[#FAD074] text-lg animate-float-slow select-none opacity-45">★</div>
      <div className="projects-parallax-item pointer-events-none absolute bottom-1/4 right-10 text-[#E85D8B] text-xl animate-float-slow select-none opacity-40">✦</div>
      <div className="projects-parallax-item pointer-events-none absolute bottom-14 left-14 text-[#B9A1E8] text-base select-none opacity-35">✦</div>

      <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">

        <div ref={headerRef} className="max-w-3xl mb-8 sm:mb-14 text-left">

          <div
            ref={tagRef}
            className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
            <span>SELECTED WORK / 03</span>
          </div>

          <h2
            ref={headingRef}
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
            style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
          >
            Things I&apos;ve{" "}
            <span className="text-[#E85D8B] relative inline-block">
              built.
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
            Curated personal and portfolio projects — solving real-world challenges with modern engineering.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16 w-full mx-auto">
          {projectGroups.map((group) => {
            const groupProjects: Project[] = projects.filter(
              (project) => project.category === group.id
            );
            if (groupProjects.length === 0) return null;

            return (
              <div key={group.id} className="space-y-8 sm:space-y-10">
                {/* Group Sub-heading */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#F0DCE3]">
                  <div>
                    <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#C82D62] mb-1">
                      {group.badge}
                    </span>
                    <h3
                      className="text-2xl sm:text-3xl font-bold tracking-tight text-[#302535] font-kalam leading-snug"
                      style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                    >
                      {group.heading}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#756875] max-w-md">
                    {group.subtitle}
                  </p>
                </div>

                <div className="space-y-8 sm:space-y-12 w-full mx-auto">
                  {groupProjects.map((project, idx) => {
                    const globalIdx = projects.findIndex((p) => p.id === project.id);
                    const isCardRight = idx % 2 === 0;
                    const isLast = idx === groupProjects.length - 1;
                    const style = projectStylesById[project.id] || defaultProjectStyle;
                    const liveDomain = getDomainLabel(project.live);

                    return (
                      <div
                        key={project.id}
                        ref={(el) => {
                          if (globalIdx >= 0) {
                            projectRowsRef.current[globalIdx] = el;
                          }
                        }}
                        className="relative"
                      >
                        <div className="relative py-1 sm:py-2">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">
                            <div
                              className={`
                                proj-info lg:col-span-6 xl:col-span-7 flex flex-col justify-center space-y-2.5 sm:space-y-3
                                ${isCardRight ? "lg:order-1 lg:pr-3 xl:pr-6" : "lg:order-2 lg:pl-3 xl:pl-6"}
                              `}
                            >
                              <div className="flex items-center gap-2 flex-wrap">
                                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#EADDE3] shadow-2xs">
                                  <span className="text-[11px] font-mono font-bold text-[#E85D8B]">0{idx + 1}</span>
                                  <span className="text-[10px] font-mono text-[#A396A3]">/ 0{groupProjects.length}</span>
                                </div>

                                <span
                                  className={`text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${style.tagBg} ${style.tagText} ${style.tagBorder} border`}
                                >
                                  {style.badge}
                                </span>

                                {project.projectType && (
                                  <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-[#EADDE3] text-[#756875] shadow-2xs">
                                    {project.projectType}
                                  </span>
                                )}
                              </div>

                              <h4
                                className="text-xl sm:text-2xl font-bold tracking-tight text-[#302535] font-kalam leading-snug"
                                style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                              >
                                {project.title}
                              </h4>

                              <p className="text-xs sm:text-[13px] text-[#756875] leading-relaxed font-normal">
                                {project.description}
                              </p>

                              {project.problem && (
                                <div className="pt-0.5">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-0.5">
                                    Problem Solved:
                                  </span>
                                  <p className="text-[11px] sm:text-xs text-[#5A4D5D] leading-relaxed font-normal">
                                    {project.problem}
                                  </p>
                                </div>
                              )}

                              {project.features && project.features.length > 0 && (
                                <div className="pt-0.5">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-1">
                                    Key Highlights:
                                  </span>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] sm:text-xs text-[#302535]">
                                    {project.features.slice(0, 4).map((feature, fIdx) => (
                                      <li key={fIdx} className="flex items-start gap-1.5 leading-snug">
                                        <span className="text-[#E85D8B] text-xs leading-tight font-bold mt-0.5">✦</span>
                                        <span className="text-[#6D5D70] font-medium">{feature}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {project.result && (
                                <div className="pt-0.5">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E85D8B] block mb-0.5">
                                    Result:
                                  </span>
                                  <p className="text-[11px] sm:text-xs text-[#302535] leading-relaxed font-semibold">
                                    {project.result}
                                  </p>
                                </div>
                              )}

                              <div className="pt-0.5">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A396A3] block mb-1">
                                  Languages &amp; Tools:
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  {project.technologies.map((tech) => (
                                    <span
                                      key={tech}
                                      className="rounded-full bg-white border border-[#EADDE3] px-2 py-0.5 text-[11px] font-bold text-[#302535] shadow-2xs hover:border-[#F29AB2] hover:bg-[#FFF8F6] transition-all duration-200 cursor-default"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 pt-2">
                                {project.live && project.live !== "#" && (
                                  <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View Live Demo of ${project.title}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#EBF5FF] text-[#0A66C2] border border-[#D0E7FF] px-3.5 py-1 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#0A66C2] hover:text-white hover:-translate-y-0.5 active:translate-y-0 group"
                                  >
                                    <span>Live Demo</span>
                                    <ArrowUpRight size={11} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                  </a>
                                )}

                                {project.github && project.github !== "#" && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View GitHub Repository for ${project.title}`}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1F5] text-[#4A3E52] border border-[#E2DCE6] px-3.5 py-1 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#302535] hover:text-white hover:-translate-y-0.5 active:translate-y-0 group"
                                  >
                                    <FaGithub size={11} />
                                    <span>GitHub</span>
                                    <ArrowUpRight size={10} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 opacity-70 group-hover:opacity-100" />
                                  </a>
                                )}

                                {project.figma && (
                                  <a
                                    href={project.figma}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View Figma File for ${project.title}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#FFE8EE] text-[#E85D8B] border border-[#FFD0DC] px-3.5 py-1 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#E85D8B] hover:text-white hover:-translate-y-0.5 active:translate-y-0 group"
                                  >
                                    <FaFigma size={10} />
                                    <span>Figma Blueprint</span>
                                    <ExternalLink size={9} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                  </a>
                                )}

                                {project.caseStudy && (
                                  <Link
                                    href={`/projects/${project.slug || "gethired"}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F7] text-[#E85D8B] border border-[#F8D2D9] px-3.5 py-1 text-xs font-bold shadow-2xs transition-all duration-200 hover:bg-[#E85D8B] hover:text-white hover:-translate-y-0.5 active:translate-y-0 group"
                                  >
                                    <span>Read Full Case Study</span>
                                    <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
                                  </Link>
                                )}
                              </div>
                            </div>

                            <div
                              className={`
                                proj-frame lg:col-span-6 xl:col-span-5 flex items-center w-full
                                ${isCardRight ? "lg:order-2 justify-center lg:justify-end" : "lg:order-1 justify-center lg:justify-start"}
                              `}
                            >
                              <div
                                className="group/preview relative w-full max-w-[420px] sm:max-w-[450px] overflow-hidden rounded-[20px] sm:rounded-[22px] border-2 border-[#F0DCE3] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                                style={{
                                  boxShadow: `0 8px 24px -8px ${style.glow}`,
                                }}
                              >
                                <div className="relative z-10 flex items-center justify-between px-3 py-1 bg-[#FFF8F6] border-b border-[#F0DCE3] text-xs font-mono text-[#756875]">
                                  <div className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-[#E85D8B]" />
                                    <span className="h-2 w-2 rounded-full bg-[#FAD074]" />
                                    <span className="h-2 w-2 rounded-full bg-[#82D9A7]" />
                                  </div>

                                  <div className="rounded-full bg-white px-2.5 py-0.5 text-[9px] text-[#302535] font-bold truncate max-w-[200px] sm:max-w-[220px] border border-[#F0DCE3] shadow-2xs font-mono">
                                    {liveDomain}
                                  </div>

                                  <span className="text-[9px] font-mono font-bold text-[#E85D8B] hidden sm:inline">
                                    {style.role}
                                  </span>
                                </div>

                                <div className={`proj-image relative aspect-[16/10] w-full overflow-hidden ${style.imageBg || "bg-slate-50"}`}>
                                  <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 450px"
                                    className={`${style.imageClass || "object-cover object-top"} transition-transform duration-500 ease-out group-hover/preview:scale-103 will-change-transform`}
                                    loading="lazy"
                                  />

                                  {project.live && project.live !== "#" && (
                                    <a
                                      href={project.live}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1 rounded-full bg-white/95 text-[#302535] border border-[#F0DCE3] px-3 py-0.5 text-[10px] font-bold opacity-0 group-hover/preview:opacity-100 transition-all duration-200 translate-y-1 group-hover/preview:translate-y-0 backdrop-blur-md shadow-md hover:bg-[#EBF5FF] hover:text-[#0A66C2]"
                                    >
                                      <span>Live Preview</span>
                                      <ArrowUpRight size={10} className="text-[#0A66C2]" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {!isLast && (
                          <div className="my-5 sm:my-8 w-full h-[1px] bg-gradient-to-r from-transparent via-[#F0DCE3] to-transparent" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 sm:mt-20 pt-2 flex justify-center px-2 sm:px-0">
          <div className="relative group/git flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 rounded-[22px] md:rounded-full bg-white border-2 border-[#F0DCE3] p-4 sm:px-6 sm:py-3 shadow-[0_8px_24px_-8px_rgba(232,93,139,0.12)] hover:border-[#F29AB2] hover:shadow-[0_12px_30px_-6px_rgba(232,93,139,0.18)] transition-all duration-300 w-full max-w-xl md:max-w-2xl">

            <div className="flex items-center gap-3 sm:gap-3.5 w-full md:w-auto">
              <div className="flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl sm:rounded-full bg-[#302535] text-white shadow-2xs group-hover/git:bg-[#E85D8B] transition-colors duration-300">
                <FaGithub size={18} />
              </div>
              <div className="text-left min-w-0 flex-1">
                <p
                  className="text-sm sm:text-base font-bold text-[#302535] font-kalam leading-tight truncate sm:whitespace-normal"
                  style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
                >
                  Want to explore more code &amp; experiments?
                </p>
                <span className="text-[11px] font-mono text-[#756875] block truncate">github.com/pohh09 &bull; public repositories</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 justify-stretch sm:justify-end">
              <a
                href="https://github.com/pohh09"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full bg-[#302535] group-hover/git:bg-[#E85D8B] text-white px-4 py-2 sm:py-1.5 text-xs font-bold shadow-2xs transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <FaGithub size={13} />
                <span>GitHub</span>
                <ArrowUpRight size={12} className="transition-transform duration-200 group-hover/git:translate-x-0.5 group-hover/git:-translate-y-0.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/pooja-daki/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A66C2] hover:bg-[#084e96] text-white px-4 py-2 sm:py-1.5 text-xs font-bold shadow-2xs transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <FaLinkedin size={13} />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} className="transition-transform duration-200" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}