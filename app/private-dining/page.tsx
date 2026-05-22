// app/private-dining/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import { Users, Briefcase, Heart, PartyPopper, Sparkles, Check, ArrowRight } from "lucide-react";

const privateRooms = [
  {
    name: "The Cellar",
    capacity: "2–8 guests",
    description: "An intimate underground setting surrounded by our wine collection. Perfect for romantic dinners and small gatherings.",
    image: "https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=800&auto=format&fit=crop",
    features: ["Private wine cellar access", "Dedicated sommelier", "Custom tasting menu", "Candlelit ambience"],
  },
  {
    name: "The Terrace Suite",
    capacity: "10–30 guests",
    description: "An elegant semi-outdoor space with panoramic views of Colombo's skyline. Ideal for cocktail receptions and celebrations.",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
    features: ["Skyline views", "Open-air setting", "Live music capable", "Flexible seating"],
  },
  {
    name: "The Grand Salon",
    capacity: "20–60 guests",
    description: "Our flagship private dining room with soaring ceilings, crystal chandeliers, and exquisite Italian decor.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop",
    features: ["Grand chandeliers", "Stage for presentations", "Full AV equipment", "Private bar"],
  },
];

const occasions = [
  {
    icon: <Briefcase size={24} />,
    title: "Corporate Dinners",
    description: "Impress clients and reward your team with an exceptional dining experience in a sophisticated setting.",
  },
  {
    icon: <Heart size={24} />,
    title: "Romantic Evenings",
    description: "Celebrate anniversaries, proposals, and special moments with bespoke romantic arrangements.",
  },
  {
    icon: <PartyPopper size={24} />,
    title: "Family Celebrations",
    description: "Birthdays, reunions, and milestones made memorable with personalized menus and warm hospitality.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Exclusive Events",
    description: "Product launches, fashion shows, and bespoke events tailored to your vision and requirements.",
  },
];

export default function PrivateDiningPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=2000&auto=format&fit=crop"
          alt="Private Dining at The FoodCort Colombo"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/65" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Exclusive Experiences</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              Private <span className="text-gradient-gold">Dining</span>
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              Host unforgettable moments in our exquisite private dining spaces.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Occasions */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Perfect For</p>
            <h2 className="section-heading text-[#f5f0e8]">
              Every <span className="text-gradient-gold">Occasion</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {occasions.map((occ, i) => (
              <AnimatedSection key={occ.title} delay={i * 0.1}>
                <div className="p-8 rounded-xl border border-[#c9a96e]/10 bg-[#141414] hover:border-[#c9a96e]/30 transition-all duration-500 text-center group">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#c9a96e]/10 text-[#c9a96e] mb-5 group-hover:bg-[#c9a96e]/20 transition-colors">
                    {occ.icon}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#f5f0e8] mb-3">{occ.title}</h3>
                  <p className="text-[#a09880] text-sm leading-relaxed">{occ.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Private Rooms */}
      <section className="py-24 lg:py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Our Spaces</p>
            <h2 className="section-heading text-[#f5f0e8]">
              Private Dining <span className="text-gradient-gold">Rooms</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-20">
            {privateRooms.map((room, i) => (
              <div
                key={room.name}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                <AnimatedSection direction={i % 2 === 0 ? "left" : "right"} className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <p className="text-[#c9a96e] uppercase tracking-[0.2em] text-xs mb-2">
                    {room.capacity}
                  </p>
                  <h3 className="font-serif text-3xl lg:text-4xl font-bold text-[#f5f0e8] mb-4">
                    {room.name}
                  </h3>
                  <p className="text-[#c5bfb0] leading-relaxed mb-6">{room.description}</p>
                  <ul className="space-y-3">
                    {room.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-[#a09880] text-sm">
                        <Check size={16} className="text-[#c9a96e] shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </AnimatedSection>
                <AnimatedSection direction={i % 2 === 0 ? "right" : "left"} className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                    <div className="absolute inset-0 rounded-2xl border border-[#c9a96e]/10" />
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <p className="section-subheading mb-4">Begin Your Journey</p>
            <h2 className="section-heading text-[#f5f0e8] mb-6">
              Ready to Host an{" "}
              <span className="text-gradient-gold">Extraordinary Event</span>?
            </h2>
            <p className="text-[#c5bfb0] mb-10 leading-relaxed">
              Our events team will work with you to create a bespoke experience tailored to
              your vision. From menu curation to floral arrangements, every detail is
              meticulously crafted.
            </p>
            <Link href="/reservations" className="gold-btn text-lg !px-12 !py-5 inline-flex items-center gap-3">
              <span>Book Your Private Experience</span>
              <ArrowRight size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}