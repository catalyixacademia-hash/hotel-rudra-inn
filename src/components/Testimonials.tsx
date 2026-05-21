import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { MdStar } from 'react-icons/md';

const testimonials = [
  {
    name: 'Emily Robertson',
    country: 'United Kingdom',
    flag: '🇬🇧',
    rating: 5,
    text: 'Perfect location near the lake with a peaceful atmosphere and incredibly welcoming staff. A wonderful base for exploring Pokhara — I found myself extending my stay by three extra nights. The hospitality here is genuinely special.',
    avatar: 'ER',
    avatarBg: '#2E4F4F',
    date: 'March 2025',
  },
  {
    name: 'Aarav Sharma',
    country: 'India',
    flag: '🇮🇳',
    rating: 5,
    text: 'Clean rooms, warm hospitality, and easy access to everything around Lakeside. The staff helped me arrange paragliding and a lake boat tour — everything was seamless. Great value and a great experience overall.',
    avatar: 'AS',
    avatarBg: '#6B4F3B',
    date: 'January 2025',
  },
  {
    name: 'Sophie Mitchell',
    country: 'Australia',
    flag: '🇦🇺',
    rating: 5,
    text: 'The hotel felt modern, comfortable, and genuinely relaxing after long travel days in Nepal. Waking up to mountain views and being able to walk to Phewa Lake in minutes made every morning feel like a dream.',
    avatar: 'SM',
    avatarBg: '#111827',
    date: 'December 2024',
  },
  {
    name: 'Thomas Bauer',
    country: 'Germany',
    flag: '🇩🇪',
    rating: 5,
    text: 'Ein fantastisches kleines Hotel mit herzlicher Gastfreundschaft. The location in Lakeside is ideal — everything you need is within walking distance, and the room was clean, comfortable, and very well-priced.',
    avatar: 'TB',
    avatarBg: '#2E4F4F',
    date: 'November 2024',
  },
  {
    name: 'Yuki Tanaka',
    country: 'Japan',
    flag: '🇯🇵',
    rating: 5,
    text: 'Stayed for a week and it felt like home by day two. The staff remembered my name, my breakfast preferences, and made every day special. Pokhara is magical and Hotel Rudra Inn made it even more so.',
    avatar: 'YT',
    avatarBg: '#6B4F3B',
    date: 'October 2024',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="bg-[#111827] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
              <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Guest Voices</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-playfair text-white text-3xl sm:text-4xl lg:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What Our Guests{' '}
              <span className="italic text-[#C8A96B]">Say</span>
            </motion.h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 border border-[#C8A96B]/40 text-[#C8A96B] flex items-center justify-center hover:bg-[#C8A96B] hover:text-[#111827] transition-all duration-300"
              aria-label="Previous"
            >
              <HiChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 border border-[#C8A96B]/40 text-[#C8A96B] flex items-center justify-center hover:bg-[#C8A96B] hover:text-[#111827] transition-all duration-300"
              aria-label="Next"
            >
              <HiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {visible.map((t, i) => (
            <motion.div
              key={`${t.name}-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative p-7 border transition-all duration-300 ${
                i === 0
                  ? 'border-[#C8A96B]/50 bg-[#C8A96B]/5'
                  : 'border-white/8 bg-[#0D1520] hover:border-white/20'
              }`}
            >
              {/* Quote mark */}
              <div
                className="font-playfair text-[#C8A96B]/20 text-7xl absolute top-4 right-6 leading-none select-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <MdStar key={si} className="text-[#C8A96B]" size={16} />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/70 text-sm font-inter leading-relaxed mb-7 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold font-inter flex-shrink-0"
                  style={{ backgroundColor: t.avatarBg }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold font-inter">{t.name}</p>
                  <p className="text-white/40 text-xs font-inter">{t.flag} {t.country} · {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current ? 'bg-[#C8A96B] w-6 h-1.5' : 'bg-white/20 w-1.5 h-1.5 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
