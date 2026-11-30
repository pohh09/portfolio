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
    }, 2500); // Fades in and transitions every 2.5 seconds (within 2-3s)

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#FFF5F8] via-[#FFE8EE] to-[#FFF5F8] py-4 sm:py-5 border-y-2 border-[#F8D2D9] select-none z-20 shadow-xs">
      <div className="mx-auto flex items-center justify-center px-4">
        <div className="inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-10 py-2 sm:py-2.5 rounded-full bg-white/95 border-2 border-[#F8D2D9] shadow-[0_6px_22px_rgba(232,93,139,0.15)] backdrop-blur-md transition-all hover:border-[#F29AB2] hover:shadow-[0_8px_28px_rgba(232,93,139,0.22)]">
          <span className="text-[#E85D8B] text-sm sm:text-base animate-pulse">✦</span>

          <div className="relative h-7 sm:h-8 min-w-[190px] xs:min-w-[220px] sm:min-w-[270px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={titles[index]}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="font-kalam font-bold text-lg sm:text-xl md:text-2xl text-[#E85D8B] tracking-wide whitespace-nowrap text-center"
              >
                {titles[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <span className="text-[#FAD074] text-sm sm:text-base animate-pulse">★</span>
        </div>
      </div>
    </div>
  );
}
