import { motion } from 'framer-motion';
import { MdWifi, MdAcUnit, MdBathroom, MdHotel } from 'react-icons/md';
import { FaUsers, FaUser } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Double Room',
    tagline: 'Modern comfort for couples & solo explorers',
    description:
      'A beautifully appointed room designed for couples and solo travelers seeking modern comfort in the heart of Pokhara. Warm interiors, quality bedding, and all essentials for a restful stay.',
    capacity: 'Up to 2 Guests',
    capacityIcon: <FaUsers size={14} />,
    image: 'https://images.pexels.com/photos/6466236/pexels-photo-6466236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    image2: 'https://images.pexels.com/photos/32418082/pexels-photo-32418082.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    amenities: [
      { icon: <MdHotel size={16} />, text: 'Queen Bed' },
      { icon: <MdBathroom size={16} />, text: 'Private Bathroom' },
      { icon: <MdWifi size={16} />, text: 'Free WiFi' },
      { icon: <MdAcUnit size={16} />, text: 'Air Conditioning' },
    ],
    price: 'From NPR 2,500',
    cta: 'Book This Room',
    tag: 'Most Popular',
  },
  {
    id: 2,
    name: 'Deluxe Triple Room',
    tagline: 'Spacious comfort for families & groups',
    description:
      'Designed for families and small groups seeking a spacious and relaxing stay. Modern interiors with a thoughtful triple bedding arrangement and all the comforts of home.',
    capacity: 'Up to 3 Guests',
    capacityIcon: <FaUser size={14} />,
    image: 'https://images.pexels.com/photos/8134775/pexels-photo-8134775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    image2: 'https://images.pexels.com/photos/3926334/pexels-photo-3926334.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    amenities: [
      { icon: <MdHotel size={16} />, text: 'Triple Bedding' },
      { icon: <MdBathroom size={16} />, text: 'Private Bathroom' },
      { icon: <MdWifi size={16} />, text: 'Free WiFi' },
      { icon: <MdAcUnit size={16} />, text: 'Spacious Layout' },
    ],
    price: 'From NPR 3,500',
    cta: 'Reserve Your Stay',
    tag: 'Family Choice',
  },
];

export default function Rooms() {
  const handleBooking = () => {
    const el = document.querySelector('#booking');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="rooms" className="bg-[#111827] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
            <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Our Rooms</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C8A96B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Rooms & <span className="italic text-[#C8A96B]">Suites</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-base font-inter max-w-xl mx-auto"
          >
            Thoughtfully designed spaces where rest meets the spirit of Pokhara
          </motion.p>
        </div>

        {/* Rooms Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group bg-[#0D1520] border border-white/5 hover:border-[#C8A96B]/30 transition-all duration-500 overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative img-zoom-container h-64 sm:h-72 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/80 via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 right-4 bg-[#C8A96B] text-[#111827] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 font-inter">
                  {room.tag}
                </div>

                {/* Capacity badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 glass-card px-3 py-2 text-white text-xs font-inter">
                  <span className="text-[#C8A96B]">{room.capacityIcon}</span>
                  <span>{room.capacity}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 lg:p-8">
                <p className="text-[#C8A96B] text-xs tracking-[0.2em] uppercase font-inter mb-2">{room.tagline}</p>
                <h3
                  className="font-playfair text-white text-2xl font-bold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {room.name}
                </h3>
                <p className="text-white/50 text-sm font-inter leading-relaxed mb-6">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-2.5 mb-7">
                  {room.amenities.map((a, j) => (
                    <div key={j} className="flex items-center gap-2.5 text-white/60 text-sm font-inter">
                      <span className="text-[#C8A96B]">{a.icon}</span>
                      <span>{a.text}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div>
                    <p className="text-white/40 text-xs font-inter mb-0.5">Starting from</p>
                    <p
                      className="font-playfair text-[#C8A96B] text-xl font-bold"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {room.price}
                    </p>
                    <p className="text-white/30 text-xs font-inter">per night</p>
                  </div>
                  <button
                    onClick={handleBooking}
                    className="btn-gold px-6 py-3 text-xs font-semibold tracking-widest uppercase flex items-center gap-2 group"
                  >
                    {room.cta}
                    <HiArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-white/30 text-xs font-inter mt-10 tracking-wide"
        >
          All rooms include complimentary WiFi · Prices vary by season · Contact us for group rates
        </motion.p>
      </div>
    </section>
  );
}
