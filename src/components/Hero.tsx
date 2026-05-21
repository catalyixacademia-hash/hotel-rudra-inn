import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiLocationMarker } from 'react-icons/hi';
import { MdWifi, MdHotel } from 'react-icons/md';
import { FaWater } from 'react-icons/fa';

const heroImages = [
  'https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/32778510/pexels-photo-32778510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
];

const featureCards = [
  { icon: <FaWater size={18} />, label: 'Phewa Lake', sub: 'Steps Away' },
  { icon: <FaWater size={16} />, label: 'Mountain Views', sub: 'Annapurna Range' },
  { icon: <MdHotel size={20} />, label: 'Modern Rooms', sub: 'Boutique Style' },
  { icon: <MdWifi size={20} />, label: 'Free WiFi', sub: 'High Speed' },
  { icon: <HiLocationMarker size={20} />, label: 'Lakeside', sub: 'Prime Location' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slideshow Background */}
      {heroImages.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1500 ${
            i === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDuration: '1.5s' }}
        >
          <img
            src={img}
            alt={`Pokhara view ${i + 1}`}
            className="w-full h-full object-cover animate-slow-zoom"
          />
        </div>
      ))}

      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 z-10" />

      {/* Slide indicators */}
      <div className="absolute bottom-36 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`transition-all duration-500 rounded-full ${
              i === currentSlide
                ? 'bg-[#C8A96B] w-6 h-1.5'
                : 'bg-white/40 w-1.5 h-1.5 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-20 h-full flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          {/* Location badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-2 mb-6"
          >
            <HiLocationMarker className="text-[#C8A96B]" size={16} />
            <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter font-medium">
              Lakeside Road · Pokhara, Nepal
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-playfair text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 max-w-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Elegant{' '}
            <span className="italic text-[#C8A96B]">Escape</span>
            <br />
            in the Heart of{' '}
            <span className="italic">Pokhara</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="text-white/75 text-base sm:text-lg font-inter font-light leading-relaxed max-w-xl mb-10"
          >
            Located moments from Phewa Lake — where modern comfort meets
            warm Nepalese hospitality and unforgettable experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => handleNav('#booking')}
              className="btn-gold px-8 py-4 text-sm font-semibold tracking-widest uppercase"
            >
              Book Your Stay
            </button>
            <button
              onClick={() => handleNav('#rooms')}
              className="btn-outline-gold px-8 py-4 text-sm font-semibold tracking-widest uppercase bg-transparent"
            >
              Explore Rooms
            </button>
          </motion.div>
        </div>
      </div>

      {/* Feature Cards floating at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2 }}
            className="hidden md:flex items-stretch divide-x divide-white/10 glass-card mb-0"
          >
            {featureCards.map((card, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-4 flex-1 group hover:bg-white/10 transition-colors duration-300 cursor-default"
              >
                <span className="text-[#C8A96B] group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </span>
                <div>
                  <p className="text-white text-sm font-medium font-inter leading-none mb-0.5">{card.label}</p>
                  <p className="text-white/50 text-xs font-inter">{card.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute right-8 bottom-16 z-20 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase -rotate-90 mb-4 font-inter">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-[#C8A96B] to-transparent" />
      </motion.div>
    </section>
  );
}
