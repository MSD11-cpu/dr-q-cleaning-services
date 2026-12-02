import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { SofaUpholsterySection } from './components/SofaUpholsterySection';
import { ResidentialSection } from './components/ResidentialSection';
import { MoveInSection } from './components/MoveInSection';
import { ApproachSection } from './components/ApproachSection';
import { GallerySection } from './components/GallerySection';
import { TrustSection } from './components/TrustSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0C]">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <BeforeAfterSection />
        <SofaUpholsterySection />
        <ResidentialSection />
        <MoveInSection />
        <ApproachSection />
        <GallerySection />
        <TrustSection />
        <BookingSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
