// app/reservations/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import GlassInput from "@/components/GlassInput";
import GlassSelect from "@/components/GlassSelect";
import { Calendar, Clock, Users, Sparkles, CheckCircle } from "lucide-react";

const timeOptions = [
  { value: "12:00", label: "12:00 PM" },
  { value: "12:30", label: "12:30 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "13:30", label: "1:30 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "18:00", label: "6:00 PM" },
  { value: "18:30", label: "6:30 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "19:30", label: "7:30 PM" },
  { value: "20:00", label: "8:00 PM" },
  { value: "20:30", label: "8:30 PM" },
  { value: "21:00", label: "9:00 PM" },
];

const guestOptions = [
  { value: "1", label: "1 Guest" },
  { value: "2", label: "2 Guests" },
  { value: "3", label: "3 Guests" },
  { value: "4", label: "4 Guests" },
  { value: "5", label: "5 Guests" },
  { value: "6", label: "6 Guests" },
  { value: "7", label: "7 Guests" },
  { value: "8", label: "8 Guests" },
  { value: "10", label: "10 Guests" },
  { value: "12", label: "12 Guests" },
  { value: "15", label: "15 Guests" },
  { value: "20", label: "20+ Guests (Private Dining)" },
];

export default function ReservationsPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    specialRequests: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email))
      newErrors.email = "Please enter a valid email";
    if (!formState.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formState.date) newErrors.date = "Please select a date";
    if (!formState.time) newErrors.time = "Please select a time";
    if (!formState.guests) newErrors.guests = "Please select number of guests";
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="relative h-[55vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
          alt="Reservations at The FoodCort Colombo"
          speed={0.2}
          priority
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/65" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-[#c9a96e] uppercase tracking-[0.4em] text-sm mb-4">Join Us</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#f5f0e8] mb-6">
              <span className="text-gradient-gold">Reservations</span>
            </h1>
            <p className="text-[#c5bfb0] text-lg max-w-2xl mx-auto">
              Secure your table for an unforgettable Italian fine dining experience.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#c9a96e]/20 mb-8"
                >
                  <CheckCircle size={48} className="text-[#c9a96e]" />
                </motion.div>
                <h2 className="font-serif text-4xl font-bold text-[#f5f0e8] mb-4">
                  Reservation Request Received
                </h2>
                <p className="text-[#c5bfb0] text-lg max-w-lg mx-auto mb-8">
                  Thank you, <span className="text-[#c9a96e]">{formState.name}</span>. We will
                  confirm your reservation within 2 hours via email or phone.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormState({
                      name: "",
                      email: "",
                      phone: "",
                      date: "",
                      time: "",
                      guests: "",
                      occasion: "",
                      specialRequests: "",
                    });
                  }}
                  className="gold-btn-outline"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="glass-effect rounded-2xl p-8 md:p-12"
              >
                <div className="text-center mb-10">
                  <Sparkles size={28} className="text-[#c9a96e] mx-auto mb-4" />
                  <h2 className="font-serif text-3xl font-bold text-[#f5f0e8] mb-2">
                    Reserve Your Table
                  </h2>
                  <p className="text-[#a09880]">
                    Fill in the details below and we&apos;ll confirm your reservation shortly.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <GlassInput
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={formState.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    error={errors.name}
                  />
                  <GlassInput
                    label="Email Address"
                    type="email"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    error={errors.email}
                  />
                  <GlassInput
                    label="Phone Number"
                    type="tel"
                    placeholder="+94 77 123 4567"
                    value={formState.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    error={errors.phone}
                  />
                  <GlassInput
                    label="Occasion (Optional)"
                    placeholder="Birthday, Anniversary, etc."
                    value={formState.occasion}
                    onChange={(e) => handleChange("occasion", e.target.value)}
                  />
                  <GlassInput
                    label={
                      <span className="flex items-center gap-2">
                        <Calendar size={14} /> Date
                      </span>
                    }
                    type="date"
                    value={formState.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    error={errors.date}
                  />
                  <GlassSelect
                    label={
                      <span className="flex items-center gap-2">
                        <Clock size={14} /> Time
                      </span>
                    }
                    options={timeOptions}
                    value={formState.time}
                    onChange={(e) => handleChange("time", e.target.value)}
                    error={errors.time}
                  />
                  <GlassSelect
                    label={
                      <span className="flex items-center gap-2">
                        <Users size={14} /> Number of Guests
                      </span>
                    }
                    options={guestOptions}
                    value={formState.guests}
                    onChange={(e) => handleChange("guests", e.target.value)}
                    error={errors.guests}
                  />
                </div>

                <div className="mt-6">
                  <label className="block text-xs uppercase tracking-[0.2em] text-[#c9a96e] font-medium mb-2">
                    Special Requests
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Dietary requirements, allergies, seating preferences..."
                    value={formState.specialRequests}
                    onChange={(e) => handleChange("specialRequests", e.target.value)}
                    className="glass-input resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="gold-btn w-full mt-8 text-lg !py-5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-5 h-5 border-2 border-[#0d0d0d]/30 border-t-[#0d0d0d] rounded-full"
                      />
                      Processing...
                    </>
                  ) : (
                    "Confirm Reservation"
                  )}
                </motion.button>

                <p className="text-center text-[#6b6b6b] text-xs mt-6">
                  For same-day reservations or groups larger than 20, please call us at{" "}
                  <a href="tel:+94112345678" className="text-[#c9a96e] hover:underline">
                    +94 11 234 5678
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}