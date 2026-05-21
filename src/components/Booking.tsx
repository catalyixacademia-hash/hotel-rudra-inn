import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPhone, HiMail } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { MdCheckCircle } from 'react-icons/md';

const inputClass =
  'w-full bg-[#0D1520] border border-white/10 text-white text-sm font-inter px-4 py-3.5 placeholder:text-white/30 focus:outline-none focus:border-[#C8A96B]/60 transition-colors duration-300';
const labelClass = 'block text-white/60 text-xs tracking-widest uppercase font-inter mb-2 font-medium';

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkin: '',
    checkout: '',
    adults: '1',
    children: '0',
    room: '',
    requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="booking" className="bg-[#0D1520] py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="border border-[#C8A96B]/30 p-12 lg:p-16"
          >
            <MdCheckCircle className="text-[#C8A96B] mx-auto mb-6" size={64} />
            <h3
              className="font-playfair text-white text-3xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Reservation Request Sent!
            </h3>
            <p className="text-white/60 font-inter text-base mb-8 leading-relaxed">
              Thank you, {form.name || 'dear guest'}. We have received your reservation inquiry and will
              confirm availability within 24 hours via email or phone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+97761456068"
                className="btn-gold px-8 py-3.5 text-sm font-semibold tracking-widest uppercase inline-flex items-center justify-center gap-2"
              >
                <HiPhone size={16} />
                Call Us Now
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline-gold px-8 py-3.5 text-sm font-semibold tracking-widest uppercase"
              >
                New Inquiry
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="bg-[#0D1520] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Panel */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C8A96B]" />
                <span className="text-[#C8A96B] text-xs tracking-[0.3em] uppercase font-inter">Reservations</span>
              </div>

              <h2
                className="font-playfair text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Reserve Your{' '}
                <span className="italic text-[#C8A96B]">Pokhara</span>
                {' '}Escape
              </h2>

              <p className="text-white/50 font-inter text-base leading-relaxed mb-10">
                Send us your reservation request and our team will confirm
                availability and pricing within 24 hours.
              </p>

              {/* Contact options */}
              <div className="space-y-4 mb-10">
                <a
                  href="tel:+97761456068"
                  className="flex items-center gap-4 p-4 border border-white/8 hover:border-[#C8A96B]/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 bg-[#C8A96B]/10 border border-[#C8A96B]/30 flex items-center justify-center group-hover:bg-[#C8A96B]/20 transition-colors">
                    <HiPhone className="text-[#C8A96B]" size={18} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-inter uppercase tracking-wider mb-0.5">Call Direct</p>
                    <p className="text-white text-sm font-semibold font-inter">+977 061-456068</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/97761456068"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-white/8 hover:border-[#25D366]/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                    <FaWhatsapp className="text-[#25D366]" size={18} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-inter uppercase tracking-wider mb-0.5">WhatsApp</p>
                    <p className="text-white text-sm font-semibold font-inter">Instant Inquiry</p>
                  </div>
                </a>

                <a
                  href="mailto:rudrainn555@gmail.com"
                  className="flex items-center gap-4 p-4 border border-white/8 hover:border-[#C8A96B]/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 bg-[#C8A96B]/10 border border-[#C8A96B]/30 flex items-center justify-center group-hover:bg-[#C8A96B]/20 transition-colors">
                    <HiMail className="text-[#C8A96B]" size={18} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-inter uppercase tracking-wider mb-0.5">Email Us</p>
                    <p className="text-white text-sm font-semibold font-inter">rudrainn555@gmail.com</p>
                  </div>
                </a>
              </div>

              {/* Guarantee note */}
              <div className="border-l-2 border-[#C8A96B] pl-4">
                <p className="text-white/60 text-sm font-inter leading-relaxed italic">
                  "We respond to all inquiries within 24 hours and are happy to accommodate special requests for our guests."
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="border border-white/8 p-7 lg:p-10 space-y-6">
              {/* Row 1 */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Check-In Date *</label>
                  <input
                    type="date"
                    name="checkin"
                    value={form.checkin}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Check-Out Date *</label>
                  <input
                    type="date"
                    name="checkout"
                    value={form.checkout}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className={labelClass}>Adults</label>
                  <select name="adults" value={form.adults} onChange={handleChange} className={inputClass}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n} Adult{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Children</label>
                  <select name="children" value={form.children} onChange={handleChange} className={inputClass}>
                    {[0, 1, 2, 3].map((n) => (
                      <option key={n} value={n}>{n} Child{n !== 1 ? 'ren' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Room Type</label>
                  <select name="room" value={form.room} onChange={handleChange} className={inputClass}>
                    <option value="">Select Room</option>
                    <option value="double">Deluxe Double Room</option>
                    <option value="triple">Deluxe Triple Room</option>
                  </select>
                </div>
              </div>

              {/* Row 4 */}
              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  className={inputClass}
                />
              </div>

              {/* Row 5 */}
              <div>
                <label className={labelClass}>Special Requests</label>
                <textarea
                  name="requests"
                  value={form.requests}
                  onChange={handleChange}
                  placeholder="Early check-in, dietary preferences, special occasions, etc."
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="btn-gold w-full py-4 text-sm font-semibold tracking-widest uppercase"
              >
                Send Reservation Request
              </button>

              <p className="text-center text-white/25 text-xs font-inter">
                We'll confirm your booking within 24 hours · No payment required now
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
