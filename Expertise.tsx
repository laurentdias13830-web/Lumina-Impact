export function Footer() {
  return (
    <footer className="bg-lumina-green text-white/80 py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-lumina-blue"></div>
          </div>
          <span className="font-serif text-lg font-semibold tracking-wide text-white">
            Lumina Impact
          </span>
        </div>
        
        <div className="text-sm font-light flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
        </div>
        
        <div className="text-sm font-light">
          &copy; {new Date().getFullYear()} Lumina Impact. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
