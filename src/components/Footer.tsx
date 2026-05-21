import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi';
import { FaFacebook, FaInstagram, FaTripadvisor, FaWhatsapp } from 'react-icons/fa';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const handleNav = (href: string) => {
  const el = document.querySelector(href);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1A] border-t border-[#C8A96B]/15">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3
                className="font-playfair text-[#C8A96B] text-2xl font-bold tracking-wider"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RUDRA INN
              </h3>
              <p className="text-white/40 text-[10px] tracking-[0.35em] uppercase mt-1 font-inter">
                Lakeside · Pokhara · Nepal
              </p>
            </div>
            <p className="text-white/50 text-sm font-inter leading-relaxed mb-6">
              A modern boutique sanctuary in the heart of Pokhara Lakeside — where comfort, warmth,
              and Nepalese hospitality create unforgettable travel memories.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: <FaFacebook size={16} />, href: '#', label: 'Facebook' },
                { icon: <FaInstagram size={16} />, href: '#', label: 'Instagram' },
                { icon: <FaWhatsapp size={16} />, href: 'https://wa.me/97761456068', label: 'WhatsApp' },
                { icon: <FaTripadvisor size={16} />, href: '#', label: 'TripAdvisor' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/15 text-white/50 flex items-center justify-center hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-inter font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-white/50 text-sm font-inter hover:text-[#C8A96B] transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Rooms */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-inter font-semibold mb-6">
              Our Rooms
            </h4>
            <ul className="space-y-3 mb-8">
              <li>
                <button onClick={() => handleNav('#rooms')} className="text-white/50 text-sm font-inter hover:text-[#C8A96B] transition-colors">
                  Deluxe Double Room
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('#rooms')} className="text-white/50 text-sm font-inter hover:text-[#C8A96B] transition-colors">
                  Deluxe Triple Room
                </button>
              </li>
            </ul>

            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-inter font-semibold mb-4">
              Quick Booking
            </h4>
            <button
              onClick={() => handleNav('#booking')}
              className="btn-gold px-5 py-2.5 text-xs font-semibold tracking-widest uppercase"
            >
              Reserve Now
            </button>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase font-inter font-semibold mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <HiLocationMarker className="text-[#C8A96B] flex-shrink-0 mt-0.5" size={16} />
                <p className="text-white/50 text-sm font-inter leading-relaxed">
                  Lakeside Road, Street 19–20<br />
                  Khahare Chowk, Pokhara-6<br />
                  Gandaki Province, Nepal
                </p>
              </div>
              <div className="flex items-center gap-3">
                <HiPhone className="text-[#C8A96B] flex-shrink-0" size={16} />
                <a href="tel:+97761456068" className="text-white/50 text-sm font-inter hover:text-[#C8A96B] transition-colors">
                  +977 061-456068
                </a>
              </div>
              <div className="flex items-center gap-3">
                <HiMail className="text-[#C8A96B] flex-shrink-0" size={16} />
                <a href="mailto:rudrainn555@gmail.com" className="text-white/50 text-sm font-inter hover:text-[#C8A96B] transition-colors break-all">
                  rudrainn555@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/25 text-xs font-inter text-center sm:text-left">
              © {new Date().getFullYear()} Hotel Rudra Inn. All rights reserved. · Pokhara, Nepal
            </p>
            <div className="flex items-center gap-4">
              <span className="text-white/20 text-xs font-inter">Privacy Policy</span>
              <span className="text-white/20 text-xs font-inter">·</span>
              <span className="text-white/20 text-xs font-inter">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
