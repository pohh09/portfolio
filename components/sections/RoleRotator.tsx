"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const titles = [
  "Full Stack Developer",
  "MERN Stack",
  "React",
  "Next.js",
  "Frontend",
];

export default function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2500); // Fades in and changes every 2.5 seconds (between 2-3 seconds)

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-[#FFF8F5] py-3.5 sm:py-4 border-b border-[#F0DCE3]/80 select-none z-20">
      <div className="mx-auto flex items-center justify-center px-4">
        <div className="inline-flex items-center gap-2.5 sm:gap-3.5 px-5 sm:px-8 py-2 rounded-full bg-white/95 border border-[#F8D2D9] shadow-[0_4px_18px_rgba(232,93,139,0.12)] backdrop-blur-sm transition-all hover:border-[#F29AB2]">
          <span className="text-[#E85D8B] text-xs sm:text-sm animate-pulse">✦</span>

          <div className="relative h-6 sm:h-7 min-w-[170px] xs:min-w-[200px] sm:min-w-[230px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={titles[index]}
                initial={{ opacity: 0, y: 7, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -7, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="font-kalam font-bold text-base sm:text-lg md:text-xl text-[#302535] tracking-wide whitespace-nowrap text-center"
              >
                <span className="text-[#E85D8B]">{titles[index]}</span>
              </motion.span>
            </AnimatePresence>
          </div>

          <span className="text-[#FAD074] text-xs sm:text-sm animate-pulse">★</span>
        </div>
      </div>
    </div>
  );
}
