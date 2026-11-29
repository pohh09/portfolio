"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/tech-stack";

export default function TechStack() {
  // Extract all items from techStack
  const allTechnologies = techStack.flatMap((cat) => cat.items);

  // Split into two distinct balanced groups
  const half = Math.ceil(allTechnologies.length / 2);
  const rowOneItems = allTechnologies.slice(0, half);
  const rowTwoItems = allTechnologies.slice(half);

  // Duplicate for seamless 0% -> -50% infinite marquee loop
  const loopRowOne = [...rowOneItems, ...rowOneItems];
  const loopRowTwo = [...rowTwoItems, ...rowTwoItems];

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-transparent scroll-mt-20 select-none"
    >
      {/* ── Top Scalloped Wave Divider (Matches TechStack theme) ──────────────── */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none -mb-[1px]">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20 lg:h-24 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C320,95 640,10 960,60 C1200,100 1360,25 1440,45 L1440,100 L0,100 Z"
            fill="#FFE8EE"
          />
        </svg>
      </div>

      {/* ── Main Section Container ─────────────────────────────────────────── */}
      <div className="w-full bg-[#FFE8EE] py-14 sm:py-18 relative">
        {/* Soft ambient background glows */}
        <div className="pointer-events-none absolute -top-10 left-1/4 w-[600px] h-[550px] rounded-full bg-gradient-to-tr from-[#FFF0F4]/80 via-white/30 to-transparent blur-3xl opacity-70 select-none -z-10" />
        <div className="pointer-events-none absolute -bottom-10 right-1/4 w-[600px] h-[550px] rounded-full bg-gradient-to-bl from-[#E8DDF7]/40 via-[#FFF0F4]/50 to-transparent blur-3xl opacity-65 select-none -z-10" />

        {/* Ambient decorative doodles */}
        <div className="pointer-events-none absolute top-10 right-14 text-[#E85D8B] text-xl animate-float-slow select-none opacity-45">✦</div>
        <div className="pointer-events-none absolute top-1/2 left-8 text-[#FAD074] text-lg animate-float-slow select-none opacity-50">★</div>
        <div className="pointer-events-none absolute bottom-1/4 right-10 text-[#E85D8B] text-xl animate-float-slow select-none opacity-45">✦</div>
        <div className="pointer-events-none absolute bottom-8 left-12 text-[#B9A1E8] text-base select-none opacity-40">✦</div>

        <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-10 sm:mb-14 text-left">
            <div className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
              <span>TECHSTACK</span>
            </div>

            <h2
              className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
              style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
            >
              Technical Stack &amp;{" "}
              <span className="text-[#E85D8B] relative inline-block">
                Ecosystem.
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

            <p className="mt-3 text-xs sm:text-sm lg:text-base text-[#756875] font-normal leading-relaxed">
              Modern frontend and full-stack technologies I use to architect robust, scalable digital experiences.
            </p>
          </div>
        </div>

        {/* ── Scrolling Rows (Marquee Streams) ───────────────────────────────── */}
        <div className="relative w-full flex flex-col gap-4 sm:gap-5 overflow-hidden">
          {/* Subtle side fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#FFE8EE] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#FFE8EE] to-transparent z-10" />

          {/* ROW 1: Scrolling Left */}
          <div className="flex overflow-hidden">
            <div
              className="flex items-center gap-3 sm:gap-4 shrink-0 animate-marquee-left"
              style={{ "--marquee-duration": "38s" } as React.CSSProperties}
            >
              {loopRowOne.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`row1-${tech.name}-${idx}`}
                    className="
                      flex items-center gap-2.5 sm:gap-3 shrink-0
                      px-4 sm:px-5 py-2.5 sm:py-3 rounded-full
                      bg-[#FFFFFF] border-2 border-[#EADDE3]
                      hover:border-[#F29AB2] hover:bg-[#FFF8F6] hover:-translate-y-0.5
                      transition-all duration-200
                      cursor-default select-none shadow-xs
                    "
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF8F5] border border-[#FCE8E8]">
                      <Icon size={17} style={{ color: tech.color }} />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#302535] whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROW 2: Scrolling Right */}
          <div className="flex overflow-hidden">
            <div
              className="flex items-center gap-3 sm:gap-4 shrink-0 animate-marquee-right"
              style={{ "--marquee-duration": "42s" } as React.CSSProperties}
            >
              {loopRowTwo.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`row2-${tech.name}-${idx}`}
                    className="
                      flex items-center gap-2.5 sm:gap-3 shrink-0
                      px-4 sm:px-5 py-2.5 sm:py-3 rounded-full
                      bg-[#FFFFFF] border-2 border-[#EADDE3]
                      hover:border-[#F29AB2] hover:bg-[#FFF8F6] hover:-translate-y-0.5
                      transition-all duration-200
                      cursor-default select-none shadow-xs
                    "
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF8F5] border border-[#FCE8E8]">
                      <Icon size={17} style={{ color: tech.color }} />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#302535] whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Scalloped Wave Divider (Smooth transition to next section) ── */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none -mt-[1px]">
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
