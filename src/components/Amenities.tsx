import { motion } from 'framer-motion';
import { MdWifi, MdHotel, MdLocalParking, MdSpa, MdRestaurant } from 'react-icons/md';
import { FaShower, FaHiking, FaMapMarkedAlt, FaUsers, FaConciergeBell } from 'react-icons/fa';

const amenities = [
  { icon: <MdWifi size={26} />, title: 'Free High-Speed WiFi', desc: 'Stay connected throughout your stay' },
  { icon: <MdHotel size={26} />, title: 'Comfortable Rooms', desc: 'Thoughtfully furnished boutique rooms' },
  { icon: <FaShower size={24} />, title: 'Hot Shower', desc: '24-hour hot water availability' },
  { icon: <MdLocalParking size={26} />, title: 'Parking Facility', desc: 'Secure parking for guests' },
  { icon: <MdRestaurant size={26} />, title: 'Nearby Dining', desc: 'World-class restaurants steps away' },
  { icon: <FaHiking size={24} />, title: 'Adventure Access', desc: 'Paragliding, trekking & boating' },
  { icon: <FaUsers size={24} />, title: 'Family Friendly', desc: 'Welcoming for all types of travelers' },
  { icon: <FaMapMarkedAlt size={24} />, title: 'Tourist Assistance', desc: 'Local guides & travel planning help' },
  { icon: <FaConciergeBell size={24} />, title: 'Concierge Service', desc: 'Personal assistance at your request' },
  { icon: <MdSpa size={26} />, title: 'Prime Location', desc: 'Heart of Pokhara\'s Lakeside area' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="bg-[#F8F5F1] py-24 lg:py-32">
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
            <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Guest Experience</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C8A96B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-[#111827] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Everything You <span className="italic text-[#C8A96B]">Need</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#111827]/50 text-base font-inter max-w-lg mx-auto"
          >
            Thoughtfully curated amenities to make your stay seamless, comfortable, and memorable
          </motion.p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
          {amenities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group glass-card-light rounded-none p-5 lg:p-6 text-center hover:shadow-lg hover:border-[#C8A96B]/50 transition-all duration-400 cursor-default"
              style={{ transitionDuration: '400ms' }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#111827] text-[#C8A96B] mb-4 group-hover:bg-[#C8A96B] group-hover:text-[#111827] transition-all duration-400">
                {item.icon}
              </div>
              <h4
                className="font-inter text-[#111827] text-sm font-semibold mb-1.5 leading-tight"
              >
                {item.title}
              </h4>
              <p className="text-[#111827]/45 text-xs font-inter leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
