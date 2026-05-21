import { motion } from 'framer-motion';
import { HiLocationMarker } from 'react-icons/hi';
import { MdHotel, MdStar } from 'react-icons/md';
import { FaHiking, FaUsers } from 'react-icons/fa';
import { BiMap } from 'react-icons/bi';

const items = [
  {
    icon: <HiLocationMarker size={22} className="text-[#C8A96B]" />,
    title: 'Prime Lakeside Location',
    desc: 'Steps from Phewa Lake & attractions',
  },
  {
    icon: <MdHotel size={22} className="text-[#C8A96B]" />,
    title: 'Boutique Comfort',
    desc: 'Modern rooms with warm character',
  },
  {
    icon: <FaHiking size={20} className="text-[#C8A96B]" />,
    title: 'Adventure Nearby',
    desc: 'Paragliding, trekking & boating',
  },
  {
    icon: <FaUsers size={20} className="text-[#C8A96B]" />,
    title: 'For Every Traveler',
    desc: 'Couples, families & solo explorers',
  },
  {
    icon: <MdStar size={22} className="text-[#C8A96B]" />,
    title: 'Nepalese Hospitality',
    desc: 'Genuine warmth, local wisdom',
  },
  {
    icon: <BiMap size={22} className="text-[#C8A96B]" />,
    title: 'Tourist Hub Access',
    desc: 'Restaurants, cafes & culture nearby',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-[#111827] border-y border-[#C8A96B]/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C8A96B]/15">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col items-center text-center px-4 group cursor-default"
            >
              <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h4
                className="text-white text-xs font-semibold tracking-wide uppercase mb-1 font-inter"
              >
                {item.title}
              </h4>
              <p className="text-white/40 text-xs font-inter leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
