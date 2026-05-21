import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

export default function FinalCTA() {
  const handleBooking = () => {
    const el = document.querySelector('#booking');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section className="relative py-28 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/32225798/pexels-photo-32225798.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Himalayan panorama"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#111827]/88" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827]/50 via-transparent to-[#111827]/60" />
      </div>

      {/* Gold decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/50 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-7"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
          <span className="text-[#C8A96B] text-xs tracking-[0.4em] uppercase font-inter">Begin Your Journey</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C8A96B]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-playfair text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Your Pokhara Journey{' '}
          <span className="italic text-[#C8A96B]">Begins Here</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/65 text-base sm:text-lg font-inter font-light leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Experience comfort, warmth, and unforgettable moments at Hotel Rudra Inn.
          Your lakeside retreat in the heart of Nepal awaits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={handleBooking}
            className="btn-gold px-10 py-4 text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 group"
          >
            Book Your Stay
            <HiArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <a
            href="https://wa.me/97761456068?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20a%20room%20at%20Hotel%20Rudra%20Inn"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold px-10 py-4 text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 group bg-transparent"
          >
            <FaWhatsapp size={18} className="text-[#25D366]" />
            WhatsApp Us
          </a>
        </motion.div>

        {/* Small trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/30 text-xs font-inter mt-10 tracking-wide"
        >
          No payment required to reserve · Free cancellation available · Responds within 24 hours
        </motion.p>
      </div>
    </section>
  );
}
