import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BeforeAfterExperience } from './components/BeforeAfterExperience';
import { SofaExperience } from './components/SofaExperience';
import { ResidentialExperience } from './components/ResidentialExperience';
import { MoveInExperience } from './components/MoveInExperience';
import { WhyDrQSection } from './components/WhyDrQSection';
import { CustomerReviews } from './components/CustomerReviews';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F4F7FC]">
      <Navbar />
      <main>
        <Hero />
        <BeforeAfterExperience />
        <SofaExperience />
        <ResidentialExperience />
        <MoveInExperience />
        <WhyDrQSection />
        <CustomerReviews />
        <BookingSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
