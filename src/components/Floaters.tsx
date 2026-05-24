import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Facebook } from 'lucide-react';

export default function Floaters() {
  return (
    <div id="floating-contact-panel" className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* WhatsApp Chat Shortcut */}
      <motion.a
        id="float-whatsapp-button"
        href="https://wa.me/447000000000?text=Hello%20Unique%20Bakes!%20I%20am%20interested%20in%20inquiring%20about%20a%20custom%20cupcake%20bouquet."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-full shadow-lg transition-colors cursor-pointer text-xs font-semibold"
      >
        <MessageCircle className="h-5 w-5 fill-white text-emerald-500" />
        <span className="hidden sm:inline">WhatsApp us</span>
      </motion.a>

      {/* Facebook DM Shortcut */}
      <motion.a
        id="float-facebook-button"
        href="https://facebook.com/uniquebakesbolton"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center space-x-2 bg-[#1877F2] hover:bg-[#166FE5] text-white px-4 py-2.5 rounded-full shadow-lg transition-colors cursor-pointer text-xs font-semibold"
      >
        <Facebook className="h-5 w-5 fill-white text-[#1877F2]" />
        <span className="hidden sm:inline">Facebook DM</span>
      </motion.a>
    </div>
  );
}
