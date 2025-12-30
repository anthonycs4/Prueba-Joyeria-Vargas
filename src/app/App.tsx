import { Navigation } from './components/Navigation';
import { FloatingParticles } from './components/FloatingParticles';
import { FloatingJewelry } from './components/FloatingJewelry';
import { HeroContent } from './components/HeroContent';
import { AboutUs } from './components/AboutUs';
import { Services } from './components/Services';
import { TrustExperience } from './components/TrustExperience';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/animations/SmoothScroll';
import { GoldParticles } from './components/animations/GoldParticles';
import { CursorTrail } from './components/animations/CursorTrail';

export default function App() {
  return (
    <>
      {/* Smooth Scroll System */}
      <SmoothScroll />

      {/* Gold Particles Background */}
      <GoldParticles />

      {/* Cursor Trail Effect */}
      <CursorTrail enabled={true} />

      <div className="relative min-h-screen">
        {/* Gradient Background */}
        <div
          className="fixed inset-0 -z-10"
          style={{
            background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8FFFE 30%, #E8F7F6 60%, #D1F0ED 100%)',
          }}
        />

        {/* Radial Accent */}
        <div
          className="fixed top-0 right-0 w-[800px] h-[800px] -z-10 opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(129, 216, 208, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        <div
          className="fixed bottom-0 left-0 w-[600px] h-[600px] -z-10 opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Navigation */}
        <Navigation />

        {/* Gold Particles */}
        <FloatingParticles />

        {/* Hero Section */}
        <section className="relative min-h-screen overflow-hidden" id="inicio">
          {/* 3D Floating Jewelry */}
          <FloatingJewelry />

          {/* Hero Content */}
          <HeroContent />
        </section>

        {/* About Us Section */}
        <AboutUs />

        {/* Services Section */}
        <Services />

        {/* Trust & Experience Section */}
        <TrustExperience />

        {/* Gallery Section */}
        <GallerySection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />

        {/* Decorative Bottom Gradient */}
        <div
          className="fixed bottom-0 left-0 right-0 h-32 -z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(129, 216, 208, 0.1) 0%, transparent 100%)',
          }}
        />
      </div>
    </>
  );
}