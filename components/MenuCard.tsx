// components/MenuCard.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface MenuCardProps {
  image: string;
  name: string;
  description: string;
  price: string;
  category?: string;
  delay?: number;
}

export default function MenuCard({
  image,
  name,
  description,
  price,
  category,
  delay = 0,
}: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
      className="group relative bg-[#141414] rounded-xl overflow-hidden border border-[#1f1f1f]
                 hover:border-[#c9a96e]/40 transition-all duration-500"
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        {category && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] bg-[#0d0d0d]/70 backdrop-blur-sm text-[#c9a96e] px-3 py-1.5 rounded-full">
            {category}
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="font-serif text-xl font-semibold text-[#f5f0e8] group-hover:text-[#c9a96e] transition-colors duration-300">
            {name}
          </h3>
          <span className="text-[#c9a96e] font-semibold text-lg shrink-0">{price}</span>
        </div>
        <p className="text-[#a09880] text-sm leading-relaxed">{description}</p>
      </div>
      {/* Gold glow on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
                    shadow-[inset_0_0_40px_rgba(201,169,110,0.08)]" />
    </motion.div>
  );
}