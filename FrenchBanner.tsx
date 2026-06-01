import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FrenchBanner } from './components/FrenchBanner';
import { Expertise } from './components/Expertise';
import { Human } from './components/Human';
import { Process } from './components/Process';
import { Partners } from './components/Partners';
import { SectorFocus } from './components/SectorFocus';
import { Portfolio } from './components/Portfolio';
import { Podcast } from './components/Podcast';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FrenchBanner />
        <Expertise />
        <Human />
        <Process />
        <Partners />
        <SectorFocus />
        <Portfolio />
        <Podcast />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
