import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import StrukturSection from "./components/StrukturSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <StrukturSection />
          <GallerySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
