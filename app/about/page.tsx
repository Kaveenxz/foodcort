// app/about/page.tsx
"use client";

import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import StatCard from "@/components/StatCard";
import { Award, Users, UtensilsCrossed, Star, Heart, Leaf, Globe } from "lucide-react";

const stats = [
  { value: "25+", label: "Years of Excellence", icon: <Award size={22} /> },
  { value: "80+", label: "Signature Dishes", icon: <UtensilsCrossed size={22} /> },
  { value: "1,200+", label: "Private Events", icon: <Users size={22} /> },
  { value: "50K+", label: "Happy Guests", icon: <Star size={22} /> },
];

const values = [
  {
    icon: <Heart size={28} />,
    title: "Passion for Italian Cuisine",
    description: "Every dish is crafted with love, honoring centuries-old Italian culinary traditions.",
  },
  {
    icon: <Leaf size={28} />,
    title: "Finest Ingredients",
    description: "We source premium ingredients from Italy and local Sri Lankan farms for unparalleled freshness.",
  },
  {
    icon: <Globe size={28} />,
    title: "Sustainable Practices",
    description: "Committed to eco-friendly operations, from farm-to-table sourcing to waste reduction.",
  },
];

const team = [
  {
    name: "Chef Marco Bellini",
    role: "Executive Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=400&auto=format&fit=crop",
    bio: "Trained in Milan with over 20 years of experience in Michelin-starred restaurants across Europe.",
  },
  {
    name: "Sofia Romano",
    role: "Head Pastry Chef",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=400&auto=format&fit=crop",
    bio: "Award-winning pastry artist bringing the sweet flavors of Sicily and Tuscany to Colombo.",
  },
  {
    name: "Luca Ferrari",
    role: "Sommelier & Beverage Director",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400&auto=format&fit=crop",
    bio: "Certified sommelier curating an exceptional wine collection from Italy's finest vineyards.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop"
          alt="The FoodCort Colombo About"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/60" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Our Story</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              About <span className="text-gradient-gold">FoodCort</span>
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              A quarter-century of Italian culinary excellence in the heart of Colombo.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=1200&auto=format&fit=crop"
                  alt="Restaurant interior"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <h2 className="section-heading text-[#f5f0e8] mb-8">
                A Journey Through{" "}
                <span className="text-gradient-gold">Flavor & Time</span>
              </h2>
              <div className="space-y-4 text-[#c5bfb0] leading-relaxed">
                <p>
                  The FoodCort Colombo was born from a simple yet profound vision: to bring the
                  soul of Italian cuisine to the shores of Sri Lanka. Founded in 1999 by the
                  Bellini family, our restaurant has grown from a modest 40-seat dining room
                  into one of Colombo&apos;s most celebrated fine dining destinations.
                </p>
                <p>
                  Our name, &ldquo;FoodCort,&rdquo; pays homage to the humble yet essential herb that
                  forms the backbone of Italian cooking — subtle, aromatic, and transformative.
                  Like the bay leaf, we believe that true excellence lies in the details.
                </p>
                <p>
                  Over the decades, we have welcomed dignitaries, celebrities, families, and
                  lovers through our doors. Each guest becomes part of our story, and every
                  meal is an opportunity to create lasting memories.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Our Values</p>
            <h2 className="section-heading text-[#f5f0e8]">
              What <span className="text-gradient-gold">Drives Us</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.15}>
                <div className="text-center p-8 rounded-xl border border-[#c9a96e]/10 bg-[#141414] hover:border-[#c9a96e]/30 transition-all duration-500">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#c9a96e]/10 text-[#c9a96e] mb-6">
                    {v.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#f5f0e8] mb-3">{v.title}</h3>
                  <p className="text-[#a09880] text-sm leading-relaxed">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subheading mb-4">Our Team</p>
            <h2 className="section-heading text-[#f5f0e8]">
              Meet the <span className="text-gradient-gold">Maestros</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.15}>
                <div className="group text-center">
                  <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#c9a96e]/20 group-hover:border-[#c9a96e]/60 transition-all duration-500">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="200px"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#f5f0e8] mb-1">{member.name}</h3>
                  <p className="text-[#c9a96e] text-sm uppercase tracking-[0.15em] mb-3">{member.role}</p>
                  <p className="text-[#a09880] text-sm max-w-xs mx-auto">{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}