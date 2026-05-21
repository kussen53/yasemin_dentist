"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Tooltip / Hint */}
      <motion.div 
        className="bg-white px-4 py-2 rounded-xl shadow-depth-2 border border-neutral-secondary/50 pointer-events-auto"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <p className="text-sm font-medium text-primary flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          Nasıl yardımcı olabiliriz?
        </p>
      </motion.div>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/902163706279"
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-depth-2 hover:shadow-depth-3 hover:scale-110 transition-all duration-300 pointer-events-auto relative group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Breathing Animation Background */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30"></div>
        
        <MessageCircle size={32} className="relative z-10" />
      </motion.a>
    </div>
  );
}
