// app/gallery/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import { X, ChevronLeft, ChevronRight, Grid3X3 } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    alt: "The FoodCort Colombo Main Dining Room",
    category: "Interior",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
    alt: "Elegant table setting with candlelight",
    category: "Ambience",
    orientation: "portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    alt: "Private dining room setup",
    category: "Private Dining",
    orientation: "portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3b?q=80&w=1200&auto=format&fit=crop",
    alt: "Bar and cocktail lounge",
    category: "Bar",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop",
    alt: "Wine collection display",
    category: "Wine Cellar",
    orientation: "portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=1200&auto=format&fit=crop",
    alt: "Outdoor terrace dining",
    category: "Terrace",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
    alt: "Chef's tasting menu presentation",
    category: "Cuisine",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
    alt: "Signature dish plating",
    category: "Cuisine",
    orientation: "portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=1200&auto=format&fit=crop",
    alt: "Private event celebration",
    category: "Events",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop",
    alt: "Grand salon setup",
    category: "Events",
    orientation: "portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=1200&auto=format&fit=crop",
    alt: "Restaurant entrance at night",
    category: "Interior",
    orientation: "landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
    alt: "Cocktail reception",
    category: "Events",
    orientation: "portrait",
  },
];

const categories = ["All", "Interior", "Ambience", "Cuisine", "Private Dining", "Bar", "Events", "Wine Cellar", "Terrace"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  };

  const goToNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[55vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop"
          alt="The FoodCort Colombo Gallery"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/65" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Visual Journey</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              Our <span className="text-gradient-gold">Gallery</span>
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              Step inside The FoodCort Colombo and experience the elegance through our lens.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#c9a96e] text-[#0d0d0d] font-semibold"
                    : "bg-[#1a1a1a] text-[#a09880] hover:text-[#f5f0e8] border border-[#2a2a2a] hover:border-[#c9a96e]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
            >
              {filteredImages.map((img, i) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openLightbox(i)}
                  className="relative group cursor-pointer overflow-hidden rounded-xl break-inside-avoid"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={img.orientation === "portrait" ? 1000 : 600}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/90 via-[#0d0d0d]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div>
                      <p className="text-white font-medium text-sm">{img.alt}</p>
                      <p className="text-[#c9a96e] text-xs uppercase tracking-wider mt-1">{img.category}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_30px_rgba(201,169,110,0.1)]" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0d0d0d]/98 backdrop-blur-xl flex items-center justify-center"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            >
              <X size={32} />
            </button>
            <button
              onClick={goToPrev}
              className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors z-10"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors z-10"
            >
              <ChevronRight size={40} />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl max-h-[85vh] mx-4"
            >
              <Image
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].alt}
                width={1400}
                height={900}
                className="max-h-[85vh] w-auto object-contain rounded-lg"
              />
              <p className="text-center text-[#c5bfb0] mt-4 text-sm">
                {filteredImages[lightboxIndex].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}