import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/12717176/pexels-photo-12717176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    alt: 'Aerial view of Phewa Lake and Annapurna Range',
    category: 'Landscape',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/6466236/pexels-photo-6466236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    alt: 'Elegant hotel room interior',
    category: 'Rooms',
    tall: false,
  },
  {
    src: 'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    alt: 'Colorful boats on Phewa Lake',
    category: 'Lakeside',
    tall: false,
  },
  {
    src: 'https://images.pexels.com/photos/32418082/pexels-photo-32418082.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
    alt: 'Luxurious boutique hotel bedroom',
    category: 'Rooms',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/35408915/pexels-photo-35408915.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    alt: 'Himalayan peaks at sunrise',
    category: 'Mountains',
    tall: false,
  },
  {
    src: 'https://images.pexels.com/photos/33990061/pexels-photo-33990061.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    alt: 'Lakeside restaurant at night',
    category: 'Dining',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/5015413/pexels-photo-5015413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    alt: 'Paragliding over Pokhara valley',
    category: 'Adventure',
    tall: false,
  },
  {
    src: 'https://images.pexels.com/photos/33269874/pexels-photo-33269874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    alt: 'Rowing boat on Phewa Lake',
    category: 'Lakeside',
    tall: false,
  },
  {
    src: 'https://images.pexels.com/photos/32778510/pexels-photo-32778510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    alt: 'Aerial view of Pokhara with Himalayas',
    category: 'Landscape',
    tall: false,
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
  };
  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  };

  return (
    <section id="gallery" className="bg-[#F8F5F1] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
            <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Visual Journey</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C8A96B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-[#111827] text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            A Glimpse of Your{' '}
            <span className="italic text-[#C8A96B]">Stay</span>
          </motion.h2>
        </div>

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="columns-2 md:columns-3 gap-3 space-y-3"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => openLightbox(i)}
              className="group relative overflow-hidden cursor-pointer break-inside-avoid mb-3 block"
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  img.tall ? 'h-64 sm:h-80' : 'h-44 sm:h-56'
                }`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-400 text-center">
                  <span className="text-white font-inter text-xs tracking-widest uppercase bg-[#C8A96B] text-[#111827] px-3 py-1.5 font-bold">
                    {img.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
              onClick={closeLightbox}
            >
              <HiX size={28} />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 text-white flex items-center justify-center hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <HiChevronLeft size={22} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl max-h-[80vh] mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightboxIndex].src.replace('fit=crop&h=600&w=800', 'fit=crop&h=900&w=1200').replace('fit=crop&h=400&w=600', 'fit=crop&h=700&w=1000')}
                alt={galleryImages[lightboxIndex].alt}
                className="max-w-full max-h-[75vh] object-contain"
              />
              <p className="text-white/50 text-xs font-inter text-center mt-3 tracking-wide">
                {galleryImages[lightboxIndex].alt}
              </p>
            </motion.div>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 text-white flex items-center justify-center hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <HiChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
