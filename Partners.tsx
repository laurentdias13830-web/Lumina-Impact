import { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-lumina-bg/80 backdrop-blur-md border-b border-lumina-green/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-lumina-green flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-lumina-blue"></div>
          </div>
          <span className="font-serif text-xl font-semibold tracking-wide text-lumina-green">
            Lumina Impact
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#expertises" className="text-sm font-medium hover:text-lumina-blue transition-colors">Expertises</a>
          <a href="#approche" className="text-sm font-medium hover:text-lumina-blue transition-colors">Approche</a>
          <a href="#contact" className="text-sm font-medium hover:text-lumina-blue transition-colors">Contact</a>
          
          <div className="flex items-center gap-4 border-l border-lumina-green/20 pl-6">
            <a href="https://www.linkedin.com/in/laurent-d-6abba2a7" target="_blank" rel="noopener noreferrer" className="text-lumina-green hover:text-lumina-blue transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://www.instagram.com/laurentpadd" target="_blank" rel="noopener noreferrer" className="text-lumina-green hover:text-lumina-blue transition-colors" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>

          <a href="#contact" className="text-sm font-medium px-5 py-2 rounded-full border border-lumina-green/20 hover:bg-lumina-green hover:text-white transition-all ml-2">
            Diagnostic
          </a>
        </nav>

        <button 
          className="md:hidden text-lumina-green"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-b border-lumina-green/10 py-4 px-6 flex flex-col gap-4 shadow-lg md:hidden"
        >
          <a href="#expertises" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium">Expertises</a>
          <a href="#approche" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium">Approche</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium">Contact</a>
          
          <div className="flex items-center gap-6 pt-4 border-t border-lumina-green/10 mt-2">
            <a href="https://www.linkedin.com/in/laurent-d-6abba2a7" target="_blank" rel="noopener noreferrer" className="text-lumina-green hover:text-lumina-blue transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/laurentpadd" target="_blank" rel="noopener noreferrer" className="text-lumina-green hover:text-lumina-blue transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
