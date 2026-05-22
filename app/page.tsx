// app/page.tsx (Home Page)
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import ScrollIndicator from "@/components/ScrollIndicator";
import ParticleField from "@/components/ParticleField";
import StatCard from "@/components/StatCard";
import MenuCard from "@/components/MenuCard";
import { ArrowRight, Star, Users, Wine, Award, UtensilsCrossed } from "lucide-react";

const stats = [
  { value: "25+", label: "Years of Excellence", icon: <Award size={22} /> },
  { value: "80+", label: "Signature Dishes", icon: <UtensilsCrossed size={22} /> },
  { value: "1,200+", label: "Private Events", icon: <Users size={22} /> },
  { value: "50K+", label: "Happy Guests", icon: <Star size={22} /> },
];

const featuredMenuItems = [
  {
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop",
    name: "Lobster Risotto",
    description: "Creamy carnaroli rice with fresh Atlantic lobster, saffron, and aged parmesan.",
    price: "LKR 8,500",
    category: "Signature",
  },
  {
    image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=600&auto=format&fit=crop",
    name: "Truffle Tagliatelle",
    description: "Handmade ribbon pasta with black truffle cream, wild mushrooms, and pecorino.",
    price: "LKR 6,800",
    category: "Pasta",
  },
  {
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=600&auto=format&fit=crop",
    name: "Ossobuco alla Milanese",
    description: "Slow-braised veal shank with gremolata, saffron risotto, and roasted vegetables.",
    price: "LKR 9,200",
    category: "Main Course",
  },
  {
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop",
    name: "Tiramisu Classico",
    description: "Layers of espresso-soaked savoiardi, mascarpone cream, and dark cocoa.",
    price: "LKR 2,800",
    category: "Dessert",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Parallax */}
        <motion.div
          style={{ scale: heroScale }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop"
            alt="The FoodCort Colombo - Fine Dining Ambience"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/70 via-[#0d0d0d]/40 to-[#0d0d0d]/90" />
        <div className="absolute inset-0 bg-[#0d0d0d]/20" />

        {/* Particles */}
        <ParticleField />

        {/* Content */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm md:text-base mb-6"
          >
            Italian Fine Dining in the Heart of Colombo
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#f5f0e8] leading-none mb-6"
          >
            The FoodCort
            <br />
            <span className="text-gradient-gold">Colombo</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-[#c5bfb0] text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Experience timeless Italian cuisine, handcrafted flavors, and unforgettable
            evenings in one of Colombo&apos;s most iconic dining destinations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/menu" className="gold-btn text-base">
              View Menu
            </Link>
            <Link href="/reservations" className="gold-btn-outline text-base">
              Reserve Table
            </Link>
          </motion.div>
        </motion.div>

        <ScrollIndicator />
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left: Image */}
            <AnimatedSection direction="left" className="relative">
              <div className="relative h-[500px] lg:h-[650px] rounded-2xl overflow-hidden">
                <ParallaxImage
                  src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=1200&auto=format&fit=crop"
                  alt="The FoodCort Colombo Restaurant Interior"
                  speed={0.25}
                  overlay={false}
                />
                <div className="absolute inset-0 rounded-2xl border border-[#c9a96e]/10" />
                {/* Floating stat badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-8 left-8 glass-effect rounded-xl px-6 py-4"
                >
                  <span className="block font-serif text-3xl font-bold text-[#c9a96e]">25+</span>
                  <span className="text-xs text-[#a09880] uppercase tracking-wider">Years of Excellence</span>
                </motion.div>
              </div>
            </AnimatedSection>

            {/* Right: Content */}
            <AnimatedSection direction="right" delay={0.2}>
              <p className="section-subheading mb-4">Our Story</p>
              <h2 className="section-heading text-[#f5f0e8] mb-8">
                A Legacy of{" "}
                <span className="text-gradient-gold">Italian Excellence</span>
              </h2>
              <div className="space-y-5 text-[#c5bfb0] leading-relaxed">
                <p>
                  Nestled in the vibrant heart of Colombo, The FoodCort stands as a sanctuary
                  of refined Italian gastronomy. Since our inception, we have been dedicated
                  to bringing the authentic flavors of Italy to Sri Lanka&apos;s capital.
                </p>
                <p>
                  Our chefs, trained in the finest kitchens of Milan, Florence, and Rome,
                  craft each dish with passion and precision. From hand-rolled pasta to
                  wood-fired specialties, every plate tells a story of tradition and innovation.
                </p>
                <p>
                  Step into our warm, candlelit dining room where timeless elegance meets
                  modern sophistication. Whether it&apos;s an intimate dinner for two or a
                  grand celebration, The FoodCort promises an unforgettable experience.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-[#c9a96e] hover:text-[#e0c878] transition-colors group"
              >
                <span className="uppercase tracking-[0.2em] text-sm font-medium">Discover More</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mt-20">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== MENU PREVIEW SECTION ========== */}
      <section id="menu" className="relative py-24 lg:py-32 bg-[#0a0a0a]">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMSI+PHBhdGggZD0iTTM2IDE4YzAtMS4xLS45LTItMi0ycy0yIC45LTIgMiAuOSAyIDIgMiAyLS45IDItMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Our Menu</p>
            <h2 className="section-heading text-[#f5f0e8] mb-6">
              Crafted with <span className="text-gradient-gold">Passion</span>
            </h2>
            <p className="text-[#a09880] max-w-2xl mx-auto">
              From classic Italian starters to decadent desserts, our menu celebrates the
              finest ingredients and time-honored recipes.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMenuItems.map((item, i) => (
              <MenuCard key={item.name} {...item} delay={i * 0.1} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/menu" className="gold-btn-outline inline-flex items-center gap-2">
              <span>View Full Menu</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== PRIVATE DINING SECTION ========== */}
      <section id="private-dining" className="relative py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <AnimatedSection direction="left" delay={0.1}>
              <p className="section-subheading mb-4">Private Dining</p>
              <h2 className="section-heading text-[#f5f0e8] mb-8">
                Exclusive{" "}
                <span className="text-gradient-gold">Experiences</span>
              </h2>
              <p className="text-[#c5bfb0] leading-relaxed mb-8">
                Host your most memorable occasions in our private dining rooms. From
                corporate dinners to family celebrations and romantic evenings, we create
                bespoke experiences tailored to your desires.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Intimate private dining rooms for 2–40 guests",
                  "Customized tasting menus with wine pairings",
                  "Dedicated event coordinator for seamless planning",
                  "Audiovisual equipment for corporate events",
                  "Floral arrangements and personalized décor",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 text-[#c5bfb0]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] mt-2 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <Link href="/private-dining" className="gold-btn inline-flex items-center gap-2">
                <span>Book Your Private Experience</span>
                <ArrowRight size={18} />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
                <ParallaxImage
                  src="https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=1200&auto=format&fit=crop"
                  alt="Private Dining at The FoodCort Colombo"
                  speed={0.2}
                  overlay={false}
                />
                <div className="absolute inset-0 rounded-2xl border border-[#c9a96e]/10" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ========== GALLERY PREVIEW SECTION ========== */}
      <section id="gallery" className="relative py-24 lg:py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Gallery</p>
            <h2 className="section-heading text-[#f5f0e8] mb-6">
              A Glimpse of <span className="text-gradient-gold">Elegance</span>
            </h2>
          </AnimatedSection>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-xl group cursor-pointer"
              >
                <Image
                  src={img}
                  alt={`The FoodCort Colombo Gallery ${i + 1}`}
                  width={600}
                  height={400}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery" className="gold-btn-outline inline-flex items-center gap-2">
              <span>View Full Gallery</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== RESERVATION CTA SECTION ========== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
            alt="Reserve a table"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0d0d0d]/85" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <AnimatedSection>
            <p className="section-subheading mb-4">Join Us</p>
            <h2 className="section-heading text-[#f5f0e8] mb-6">
              Ready for an{" "}
              <span className="text-gradient-gold">Unforgettable Evening</span>?
            </h2>
            <p className="text-[#c5bfb0] text-lg mb-10 leading-relaxed">
              Reserve your table today and experience the finest Italian cuisine in Colombo.
              We look forward to welcoming you.
            </p>
            <Link href="/reservations" className="gold-btn text-lg !px-12 !py-5 inline-flex items-center gap-3">
              <span>Reserve a Table</span>
              <ArrowRight size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}