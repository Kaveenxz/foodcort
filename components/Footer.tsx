// components/Footer.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {  MapPin, Phone, Mail, Clock } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { icon: Phone, href: "#", label: "Instagram" },
  { icon: Phone, href: "#", label: "Facebook" },
  { icon: Phone, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-[#c9a96e]/10">
      {/* Decorative top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block group">
              <span className="font-serif text-3xl font-bold tracking-wide text-[#f5f0e8] group-hover:text-[#c9a96e] transition-colors duration-300">
                FoodCort
              </span>
              <span className="block text-xs uppercase tracking-[0.3em] text-[#c9a96e] mt-1">
                Colombo
              </span>
            </Link>
            <p className="mt-5 text-[#a09880] text-sm leading-relaxed">
              Italian Fine Dining in the Heart of Colombo. Experience timeless cuisine
              and unforgettable evenings.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full border border-[#3a3528] flex items-center justify-center
                           text-[#a09880] hover:text-[#c9a96e] hover:border-[#c9a96e]/50
                           transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#f5f0e8] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#a09880] hover:text-[#c9a96e] transition-colors duration-300 text-sm
                             uppercase tracking-[0.1em]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#f5f0e8] mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#a09880] text-sm">
                <MapPin size={16} className="mt-0.5 text-[#c9a96e] shrink-0" />
                <span>42 Galle Face Drive, Colombo 03, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3 text-[#a09880] text-sm">
                <Phone size={16} className="text-[#c9a96e] shrink-0" />
                <a href="tel:+94112345678" className="hover:text-[#c9a96e] transition-colors">
                  +94 11 234 5678
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#a09880] text-sm">
                <Mail size={16} className="text-[#c9a96e] shrink-0" />
                <a href="mailto:reservations@FoodCortcolombo.com" className="hover:text-[#c9a96e] transition-colors">
                  reservations@FoodCortcolombo.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-[#f5f0e8] mb-5">
              Hours
            </h4>
            <ul className="space-y-3 text-sm text-[#a09880]">
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 text-[#c9a96e] shrink-0" />
                <div>
                  <p className="text-[#d4c5a9]">Lunch</p>
                  <p>Mon – Sun: 12:00 – 15:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 text-[#c9a96e] shrink-0" />
                <div>
                  <p className="text-[#d4c5a9]">Dinner</p>
                  <p>Mon – Sun: 18:00 – 23:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 text-[#c9a96e] shrink-0" />
                <div>
                  <p className="text-[#d4c5a9]">Bar</p>
                  <p>Daily: 17:00 – 01:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 pt-8 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6b6b6b] tracking-wide">
            &copy; {new Date().getFullYear()} The FoodCort Colombo. All rights reserved.
          </p>
          <p className="text-xs text-[#6b6b6b] tracking-wide">
            Crafted with passion &mdash; Italian Fine Dining
          </p>
        </div>
      </div>
    </footer>
  );
}