import { useRef } from 'react';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';

const experiences = [
  {
    title: 'Phewa Lake',
    subtitle: 'Boating & Serenity',
    description: 'Glide across the emerald waters of Phewa Lake with the Annapurna Range reflected in the stillness. Boat at sunrise, stroll the promenade at dusk, and discover lakeside cafes full of life.',
    image: 'https://images.pexels.com/photos/35917995/pexels-photo-35917995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600',
    tag: '5 min walk',
    color: '#2E4F4F',
  },
  {
    title: 'Paragliding',
    subtitle: 'Sky-High Adventure',
    description: 'Pokhara is home to one of the most spectacular paragliding experiences in the world. Soar above the valley, watch Phewa Lake shrink below, and witness the full Himalayan panorama from 1,500 meters.',
    image: 'https://images.pexels.com/photos/5015413/pexels-photo-5015413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600',
    tag: 'World Famous',
    color: '#6B4F3B',
  },
  {
    title: 'Annapurna Views',
    subtitle: 'Himalayan Majesty',
    description: 'Wake up to Machapuchare fishtail silhouette painted in pink at sunrise. The Annapurna Conservation Area offers trekking routes ranging from peaceful valley walks to high-altitude adventures.',
    image: 'https://images.pexels.com/photos/35408915/pexels-photo-35408915.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600',
    tag: 'Breathtaking',
    color: '#111827',
  },
  {
    title: 'Lakeside Nightlife',
    subtitle: 'Culture & Cuisine',
    description: 'As evening falls, Lakeside transforms into a vibrant tapestry of music, food, and culture. Rooftop restaurants, live Nepali folk performances, craft shops, and warm conversations await.',
    image: 'https://images.pexels.com/photos/33990061/pexels-photo-33990061.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600',
    tag: 'Steps Away',
    color: '#2E4F4F',
  },
  {
    title: 'Hiking & Nature',
    subtitle: 'Trails & Waterfalls',
    description: 'From the Peace Pagoda ridge trail to Devi Fall and the Bat Cave, Pokhara offers nature experiences for every fitness level. Explore waterfalls, gorges, and panoramic viewpoints.',
    image: 'https://images.pexels.com/photos/6808521/pexels-photo-6808521.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600',
    tag: 'All Levels',
    color: '#6B4F3B',
  },
];

export default function Experiences() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 380;
    scrollRef.current.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <section id="experiences" className="bg-[#111827] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
              <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Discover Pokhara</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-playfair text-white text-3xl sm:text-4xl lg:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Discover the{' '}
              <span className="italic text-[#C8A96B]">Magic</span>
              <br />
              of Pokhara
            </motion.h2>
          </div>

          {/* Scroll Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 border border-[#C8A96B]/40 text-[#C8A96B] flex items-center justify-center hover:bg-[#C8A96B] hover:text-[#111827] transition-all duration-300"
              aria-label="Previous"
            >
              <HiArrowLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 border border-[#C8A96B]/40 text-[#C8A96B] flex items-center justify-center hover:bg-[#C8A96B] hover:text-[#111827] transition-all duration-300"
              aria-label="Next"
            >
              <HiArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* Horizontal Scroll Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="group flex-none w-72 sm:w-80 overflow-hidden cursor-default relative"
              style={{ minWidth: '280px' }}
            >
              {/* Image */}
              <div className="img-zoom-container h-96 overflow-hidden relative">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Tag */}
                <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase font-bold font-inter text-[#111827] bg-[#C8A96B] px-2.5 py-1">
                  {exp.tag}
                </span>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[#C8A96B] text-xs tracking-[0.2em] uppercase font-inter mb-1.5">{exp.subtitle}</p>
                  <h3
                    className="font-playfair text-white text-xl font-bold mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {exp.title}
                  </h3>
                  <p className="text-white/70 text-sm font-inter leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 max-h-0 group-hover:max-h-32 overflow-hidden">
                    {exp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
