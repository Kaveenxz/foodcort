// components/StatCard.tsx
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  delay?: number;
}

export default function StatCard({ value, label, icon, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative p-6 rounded-xl border border-[#c9a96e]/15 bg-[#1a1a1a]/40 backdrop-blur-sm
                 hover:border-[#c9a96e]/40 transition-all duration-500 group"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#c9a96e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {icon && <div className="text-[#c9a96e] mb-3 opacity-70">{icon}</div>}
      <span className="block font-serif text-3xl lg:text-4xl font-bold text-[#f5f0e8] mb-1">
        {value}
      </span>
      <span className="text-sm text-[#a09880] uppercase tracking-[0.15em]">{label}</span>
    </motion.div>
  );
}