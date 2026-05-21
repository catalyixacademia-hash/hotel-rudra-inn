import { motion } from 'framer-motion';

export default function About() {
  const imgUrl = 'https://images.pexels.com/photos/15534874/pexels-photo-15534874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=700';
  const img2 = 'https://images.pexels.com/photos/33269874/pexels-photo-33269874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400';

  return (
    <section id="about" className="bg-[#F8F5F1] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image */}
            <div className="img-zoom-container rounded-none overflow-hidden shadow-2xl">
              <img
                src={imgUrl}
                alt="Phewa Lake Pokhara"
                className="w-full h-[480px] lg:h-[560px] object-cover"
              />
            </div>

            {/* Floating accent image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-10 -right-6 lg:-right-10 w-44 h-44 lg:w-56 lg:h-56 overflow-hidden shadow-2xl border-4 border-[#F8F5F1]"
            >
              <img
                src={img2}
                alt="Boating on Phewa Lake"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Gold accent box */}
            <div
              className="absolute -top-6 -left-6 w-32 h-32 border border-[#C8A96B]/40 -z-10"
            />

            {/* Years badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-6 -left-4 lg:-left-8 bg-[#C8A96B] px-4 py-5 text-center shadow-xl"
            >
              <span className="font-playfair text-[#111827] text-3xl font-bold block leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>10+</span>
              <span className="text-[#111827]/80 text-[10px] tracking-widest uppercase block mt-1 font-inter">Years of<br/>Hospitality</span>
            </motion.div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
            className="pb-10 lg:pb-0"
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="section-divider" />
              <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter font-medium">
                About Hotel Rudra Inn
              </span>
            </div>

            <h2
              className="font-playfair text-[#111827] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A Warm Stay Designed Around the{' '}
              <span className="italic text-[#C8A96B]">Pokhara Experience</span>
            </h2>

            <p className="text-[#6B4F3B] text-base lg:text-lg font-inter font-light leading-relaxed mb-5">
              At Hotel Rudra Inn, hospitality is more than accommodation — it is about creating
              memorable moments in one of Nepal's most beautiful destinations.
            </p>

            <p className="text-[#111827]/60 text-base font-inter font-light leading-relaxed mb-5">
              Located in the vibrant Lakeside area of Pokhara, our boutique-style hotel offers
              travelers a peaceful and comfortable retreat while keeping them close to the city's
              most exciting experiences.
            </p>

            <p className="text-[#111827]/60 text-base font-inter font-light leading-relaxed mb-10">
              Whether you are here for mountain adventures, lakeside relaxation, romantic escapes,
              or cultural exploration — Hotel Rudra Inn welcomes you with warmth, comfort, and
              genuine Nepalese hospitality.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-10 pt-8 border-t border-[#E7D7C9]">
              {[
                { num: '10+', label: 'Years Serving Guests' },
                { num: '2K+', label: 'Happy Travelers' },
                { num: '4.8', label: 'Average Rating' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <span
                    className="font-playfair text-[#C8A96B] text-3xl font-bold block"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.num}
                  </span>
                  <span className="text-[#111827]/50 text-xs tracking-wide font-inter">{stat.label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const el = document.querySelector('#rooms');
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
              }}
              className="btn-gold px-8 py-3.5 text-sm font-semibold tracking-widest uppercase"
            >
              Explore Our Rooms
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
