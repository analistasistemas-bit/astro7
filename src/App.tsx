import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Smoother scroll or other global GSAP setup if needed
  }, []);

  return (
    <div className="relative min-h-screen bg-astro-black bg-grid">
      {/* HUD Frame Overlay (Optional visual effect) */}
      <div className="fixed inset-0 pointer-events-none border-[1px] border-white/5 z-50 m-4" />

      <Navbar />

      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <CTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
