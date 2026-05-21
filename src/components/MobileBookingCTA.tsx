import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiPhone } from 'react-icons/hi';

export default function MobileBookingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#111827]/96 backdrop-blur-xl border-t border-[#C8A96B]/20 px-4 py-3 flex gap-3"
        >
          <a
            href="tel:+97761456068"
            className="flex-1 flex items-center justify-center gap-2 border border-white/20 text-white py-3 text-xs font-semibold tracking-widest uppercase font-inter hover:border-[#C8A96B]/50 transition-colors"
          >
            <HiPhone size={15} />
            Call
          </a>
          <a
            href="https://wa.me/97761456068?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Rudra%20Inn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 border border-[#25D366]/40 text-[#25D366] py-3 text-xs font-semibold tracking-widest uppercase font-inter hover:bg-[#25D366]/10 transition-colors"
          >
            <FaWhatsapp size={15} />
            WhatsApp
          </a>
          <button
            onClick={() => {
              const el = document.querySelector('#booking');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
            }}
            className="flex-1 btn-gold py-3 text-xs font-semibold tracking-widest uppercase"
          >
            Book Now
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
