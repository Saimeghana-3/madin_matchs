import { HeroSection } from '../components/sections/HeroSection';
import { CollectionSection } from '../components/sections/CollectionSection';
import { NewArrivalsSection } from '../components/sections/NewArrivalsSection';
import { LatestArrivalsSection } from '../components/sections/LatestArrivalsSection';
import { BrandSection } from '../components/sections/BrandSection';
import { BookingSection } from '../components/sections/BookingSection';
import { ClassicSection } from '../components/sections/ClassicSection';
import { ElegantSection } from '../components/sections/ElegantSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  return (
    <div className="relative">
      {/* Pinned Sections with z-index stacking */}
      <HeroSection />
      <CollectionSection />
      <NewArrivalsSection />
      <LatestArrivalsSection />
      <BrandSection />
      
      {/* Flowing Section */}
      <BookingSection />
      
      {/* More Pinned Sections */}
      <ClassicSection />
      <ElegantSection />
      
      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
