import { motion } from 'framer-motion';
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi';
import { FaWater, FaHiking, FaUtensils, FaShoppingBag } from 'react-icons/fa';


const nearby = [
  { icon: <FaWater size={14} />, label: 'Phewa Lake', dist: '2 min walk' },
  { icon: <FaHiking size={14} />, label: 'Peace Pagoda Trail', dist: '15 min drive' },
  { icon: <FaUtensils size={14} />, label: 'Restaurants & Cafes', dist: 'Steps away' },
  { icon: <FaShoppingBag size={14} />, label: 'Shopping Streets', dist: '3 min walk' },
  { icon: <FaHiking size={14} />, label: 'Mountain Viewpoints', dist: '20 min drive' },
  { icon: <HiLocationMarker size={14} />, label: 'Pokhara Bus Terminal', dist: '10 min drive' },
];

export default function Location() {
  return (
    <section id="contact" className="bg-[#F8F5F1] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
            <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Find Us</span>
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
            In the Center of{' '}
            <span className="italic text-[#C8A96B]">Pokhara's</span>
            <br />
            Lakeside Energy
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="shadow-2xl overflow-hidden h-96 lg:h-[480px]"
          >
            <iframe
              title="Hotel Rudra Inn Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3517.348020064064!2d83.9583!3d28.2096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995937bbf0376ff%3A0x30c9f72c22855b0!2sLakeside%2C%20Pokhara%2033700%2C%20Nepal!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {/* Address */}
            <div className="mb-8 p-6 bg-white shadow-sm border border-[#E7D7C9]">
              <div className="flex items-start gap-3 mb-4">
                <HiLocationMarker className="text-[#C8A96B] flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-inter text-[#111827] font-semibold mb-1">Our Address</h4>
                  <p className="text-[#111827]/60 text-sm font-inter leading-relaxed">
                    Lakeside Road, Street 19–20<br />
                    Khahare Chowk, Pokhara-6<br />
                    Gandaki Province, Nepal
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-3 pt-3 border-t border-[#E7D7C9]">
                <HiPhone className="text-[#C8A96B] flex-shrink-0" size={18} />
                <a
                  href="tel:+97761456068"
                  className="text-[#111827]/70 text-sm font-inter hover:text-[#C8A96B] transition-colors"
                >
                  +977 061-456068
                </a>
              </div>

              <div className="flex items-center gap-3">
                <HiMail className="text-[#C8A96B] flex-shrink-0" size={18} />
                <a
                  href="mailto:rudrainn555@gmail.com"
                  className="text-[#111827]/70 text-sm font-inter hover:text-[#C8A96B] transition-colors"
                >
                  rudrainn555@gmail.com
                </a>
              </div>
            </div>

            {/* Nearby Highlights */}
            <div className="mb-8">
              <h4 className="font-inter text-[#111827] font-semibold text-sm uppercase tracking-widest mb-5">
                Nearby Highlights
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {nearby.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-center gap-3 p-3 bg-white border border-[#E7D7C9] group hover:border-[#C8A96B]/40 transition-colors cursor-default"
                  >
                    <span className="text-[#C8A96B]">{item.icon}</span>
                    <div>
                      <p className="text-[#111827] text-xs font-semibold font-inter">{item.label}</p>
                      <p className="text-[#111827]/40 text-xs font-inter">{item.dist}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Directions CTA */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Lakeside+Pokhara+Nepal"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 text-sm font-semibold tracking-widest uppercase inline-flex items-center gap-2"
            >
              <HiLocationMarker size={16} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
