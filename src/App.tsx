import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GallerySection } from './components/GallerySection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingContactSection } from './components/BookingContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#111C18]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <GallerySection />
        <BeforeAfterSection />
        <TestimonialsSection />
        <BookingContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
