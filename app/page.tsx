import Navbar from "@/components/navbar/navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import MarketplaceSection from "@/components/sections/MarketplaceSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <MarketplaceSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}