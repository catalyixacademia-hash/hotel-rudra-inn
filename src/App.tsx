import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Location from './components/Location';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import MobileBookingCTA from './components/MobileBookingCTA';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Rooms />
      <Amenities />
      <Experiences />
      <Gallery />
      <Testimonials />
      <Booking />
      <Location />
      <FinalCTA />
      <Footer />
      <MobileBookingCTA />
      <ScrollToTop />
    </div>
  );
}
