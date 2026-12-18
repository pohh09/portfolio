"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="relative pt-14 sm:pt-18 pb-18 sm:pb-24 overflow-hidden bg-[#FFF8F5]"
    >
      <div className="mx-auto w-[92%] sm:w-[88%] lg:w-[80%] max-w-[1600px] px-1 sm:px-4 relative z-10">
        <div className="max-w-3xl mb-10 sm:mb-14 text-left">
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full bg-[#FCE8E8] border border-[#F8D2D9] px-3.5 py-0.5 text-xs font-kalam font-bold text-[#E85D8B] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D8B] animate-ping" />
            <span>TESTIMONIALS</span>
          </div>

          <h2
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#302535] font-kalam leading-[1.15]"
            style={{ fontFamily: "var(--font-kalam), 'Kalam', cursive, sans-serif" }}
          >
            Client &amp; team{" "}
            <span className="text-[#E85D8B] relative inline-block">
              kind words.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-[22px] p-6 border-2 border-[#F0DCE3] bg-white shadow-[0_8px_24px_-8px_rgba(232,93,139,0.12)] flex flex-col justify-between"
            >
              <div>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FCE8E8] border border-[#F8D2D9] text-[#E85D8B] mb-4">
                  <Quote size={15} />
                </div>
                <p className="text-xs sm:text-sm text-[#5A4D5D] leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#F0DCE3]/70">
                <p className="text-sm font-bold text-[#302535] font-kalam">{item.name}</p>
                <p className="text-[11px] font-mono text-[#756875]">
                  {item.role}
                  {item.company ? ` • ${item.company}` : ""}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
