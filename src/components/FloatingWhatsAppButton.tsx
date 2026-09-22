"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export default function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppLink(buildGeneralWhatsAppMessage());

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_4px_25px_rgba(37,211,102,0.6)] hover:bg-[#20bd5a] hover:shadow-[0_6px_30px_rgba(37,211,102,0.8)] transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping pointer-events-none" />

        <MessageCircle
          className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5] relative z-10"
          style={{ color: "#FFFFFF", stroke: "#FFFFFF" }}
        />

        <span className="absolute right-full mr-3 hidden sm:group-hover:block bg-charcoal text-ivory text-xs font-sans font-medium px-3 py-1.5 rounded shadow-lg whitespace-nowrap border border-gold/20">
          Chat on WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
