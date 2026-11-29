"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface IntroAnimationProps {
  onFinish?: () => void;
}

export default function IntroAnimation({ onFinish }: IntroAnimationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"center" | "split" | "exit">("center");

  useEffect(() => {
    // Check if reduced motion is preferred
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      if (onFinish) onFinish();
      return;
    }

    // Step 1: Photo enters from bottom to center (0s to 1.1s)
    // Step 2: Photo moves smoothly to the left, intro text appears on right (~1.2s)
    const splitTimer = setTimeout(() => {
      setPhase("split");
    }, 1200);

    // Step 4: Keep visible for ~5-6 seconds, then fade out
    // Total duration: 1.2s + 5.5s = 6.7s
    const exitTimer = setTimeout(() => {
      setPhase("exit");
    }, 6700);

    const finishTimer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, 7400);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FFF8F6] overflow-hidden px-4"
        >
          {/* Subtle warm background glow matching existing theme */}
          <div className="pointer-events-none absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#FFD6E5]/50 to-transparent" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#FFE8D0]/50 to-transparent" />

          {/* Skip button for user convenience */}
          <button
            onClick={() => {
              setIsVisible(false);
              if (onFinish) onFinish();
            }}
            className="absolute top-6 right-6 z-50 rounded-full border border-[#F0DCE3] bg-white/80 backdrop-blur-xs px-4 py-1.5 text-xs font-semibold text-[#756875] hover:text-[#E94F83] hover:border-[#F8D2D9] transition-all cursor-pointer"
          >
            Skip Intro ✕
          </button>

          {/* Main Stage */}
          <div className="relative w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center">
            
            {/* Step 1 & Step 2: Profile Photo */}
            <motion.div
              layout
              initial={{ y: "100vh", opacity: 0, scale: 0.85 }}
              animate={
                phase === "center"
                  ? { y: 0, opacity: 1, scale: 1, x: 0 }
                  : { y: 0, opacity: 1, scale: 1, x: "-15%" }
              }
              transition={{
                y: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
                x: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.6 },
                scale: { duration: 0.8 },
              }}
              className="relative flex items-center justify-center shrink-0 z-10"
            >
              {/* Outer decorative ring matching portfolio theme */}
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full p-2 bg-gradient-to-tr from-[#FFE4EC] via-white to-[#FFEBD9] shadow-[0_12px_40px_rgba(233,79,131,0.18)] border-2 border-[#F8D2D9]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#FFF0F4]">
                  <Image
                    src="/images/pooja-profile.webp"
                    alt="Pooja Daki"
                    fill
                    sizes="(max-width: 768px) 224px, 256px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            {/* Step 3: Introduction Appears on the Right */}
            {phase === "split" && (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="mt-6 md:mt-0 md:ml-8 text-center md:text-left max-w-md z-10"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DCE3] bg-white px-4 py-1 text-xs font-bold text-[#E94F83] mb-3 shadow-xs">
                  <span>✦</span>
                  <span>Portfolio Welcome</span>
                </div>

                <h1 className="font-kalam text-3xl sm:text-4xl md:text-5xl font-bold text-[#542B43] tracking-tight leading-tight">
                  Hi, I&apos;m{" "}
                  <span className="text-[#E94F83]">Pooja Daki!</span>
                </h1>

                <h2 className="font-mono text-base sm:text-lg md:text-xl font-bold text-[#302535] mt-1.5 mb-3 tracking-wide">
                  Full Stack Developer
                </h2>

                <p
                  className="text-sm sm:text-base text-[#5E4C56] leading-relaxed font-semibold"
                  style={{ fontFamily: "var(--font-nunito), Nunito, sans-serif" }}
                >
                  I build modern, responsive websites and web applications using React, Next.js and modern web technologies.
                </p>
              </motion.div>
            )}

          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
