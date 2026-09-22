"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { buildEnquiryWhatsAppMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export default function StickyEnquiryBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const categoriesEl = document.getElementById("categories");
      if (categoriesEl) {
        const rect = categoriesEl.getBoundingClientRect();
        // Visible when categories section is fully scrolled past (bottom of categories <= 96px header height)
        setIsVisible(rect.bottom <= 96);
      } else {
        // Fallback for pages without categories section
        setIsVisible(window.scrollY > 500);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (dismissed) return null;

  const whatsappUrl = buildWhatsAppLink(buildEnquiryWhatsAppMessage());

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed top-24 left-0 right-0 z-40 bg-charcoal/95 backdrop-blur-md border-b border-gold/25"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 relative">
            {/* Left Content */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 text-center sm:text-left pr-6 sm:pr-0">
              <p className="font-serif text-base sm:text-lg md:text-xl text-white font-light tracking-wide whitespace-normal">
                Can&rsquo;t find what you&rsquo;re looking for?
              </p>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-black font-sans text-[11px] sm:text-xs uppercase tracking-[0.15em] font-semibold px-4 py-2 sm:px-5 sm:py-2 rounded-sm transition-all duration-300 shadow-[0_2px_12px_rgba(201,164,92,0.3)] whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send Custom Query</span>
              </a>

              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Close announcement"
                className="absolute top-3 right-3 sm:static text-ivory/60 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
