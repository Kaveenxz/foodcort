// app/contact/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import GlassInput from "@/components/GlassInput";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactDetails = [
  {
    icon: <MapPin size={22} />,
    title: "Address",
    lines: ["42 Galle Face Drive", "Colombo 03, Sri Lanka"],
  },
  {
    icon: <Phone size={22} />,
    title: "Phone",
    lines: ["+94 11 234 5678", "+94 77 890 1234"],
  },
  {
    icon: <Mail size={22} />,
    title: "Email",
    lines: ["reservations@FoodCortcolombo.com", "info@FoodCortcolombo.com"],
  },
  {
    icon: <Clock size={22} />,
    title: "Hours",
    lines: ["Lunch: 12:00 – 15:00", "Dinner: 18:00 – 23:00", "Bar: 17:00 – 01:00"],
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=2000&auto=format&fit=crop"
          alt="Contact The FoodCort Colombo"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/65" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Get in Touch</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              <span className="text-gradient-gold">Contact</span> Us
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              We would love to hear from you. Reach out for any inquiries.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-2 space-y-8">
              <AnimatedSection>
                <h2 className="font-serif text-3xl font-bold text-[#f5f0e8] mb-8">
                  Visit <span className="text-gradient-gold">Us</span>
                </h2>
              </AnimatedSection>
              {contactDetails.map((detail, i) => (
                <AnimatedSection key={detail.title} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#c9a96e]/10 flex items-center justify-center text-[#c9a96e] shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <h3 className="text-[#c9a96e] uppercase tracking-[0.15em] text-xs font-medium mb-2">
                        {detail.title}
                      </h3>
                      {detail.lines.map((line, j) => (
                        <p key={j} className="text-[#c5bfb0] text-sm">
                          {line.includes("@") ? (
                            <a
                              href={`mailto:${line}`}
                              className="hover:text-[#c9a96e] transition-colors"
                            >
                              {line}
                            </a>
                          ) : line.includes("+") ? (
                            <a
                              href={`tel:${line.replace(/\s/g, "")}`}
                              className="hover:text-[#c9a96e] transition-colors"
                            >
                              {line}
                            </a>
                          ) : (
                            line
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Contact Form + Map */}
            <div className="lg:col-span-3 space-y-10">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-effect rounded-2xl p-12 text-center"
                  >
                    <CheckCircle size={48} className="text-[#c9a96e] mx-auto mb-4" />
                    <h3 className="font-serif text-2xl font-bold text-[#f5f0e8] mb-2">
                      Message Sent
                    </h3>
                    <p className="text-[#a09880]">
                      Thank you! We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormState({ name: "", email: "", message: "" });
                      }}
                      className="gold-btn-outline mt-6"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="glass-effect rounded-2xl p-8 md:p-10"
                  >
                    <h3 className="font-serif text-2xl font-bold text-[#f5f0e8] mb-6">
                      Send a Message
                    </h3>
                    <div className="space-y-5">
                      <GlassInput
                        label="Name"
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                      />
                      <GlassInput
                        label="Email"
                        type="email"
                        placeholder="your@email.com"
                        value={formState.email}
                        onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                      />
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-[#c9a96e] font-medium mb-2">
                          Message
                        </label>
                        <textarea
                          rows={5}
                          placeholder="Tell us how we can help..."
                          value={formState.message}
                          onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                          className="glass-input resize-none"
                        />
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="gold-btn w-full flex items-center justify-center gap-2"
                      >
                        <Send size={18} />
                        <span>Send Message</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Map Placeholder */}
              <AnimatedSection delay={0.3}>
                <div className="relative h-[350px] rounded-2xl overflow-hidden border border-[#c9a96e]/10">
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=79.8400%2C6.9150%2C79.8500%2C6.9250&layer=mapnik&marker=6.9200%2C79.8450"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) brightness(0.6) contrast(0.9)" }}
                    allowFullScreen
                    loading="lazy"
                    title="The FoodCort Colombo Location"
                  />
                  <div className="absolute bottom-4 left-4 glass-effect rounded-lg px-4 py-2 text-xs text-[#c5bfb0]">
                    <MapPin size={14} className="inline mr-1 text-[#c9a96e]" />
                    42 Galle Face Drive, Colombo 03
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}