import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 overflow-hidden min-h-[90vh] flex items-center">
      {/* Image Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1558442074-3c19857bc1dc?auto=format&fit=crop&q=80&w=1920" 
          alt="Lumière architecturale et ombres" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        {/* Light overlay to maintain the Off-White brand identity and ensure text contrast */}
        <div className="absolute inset-0 bg-lumina-bg/60 backdrop-blur-[2px]"></div>
        {/* Subtle gradient for depth blending into the next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-lumina-bg/50 to-lumina-bg"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full border border-lumina-green/20 text-xs font-medium tracking-wider uppercase mb-6 text-lumina-green/80 bg-white/50 backdrop-blur-md">
            Cabinet d'expertise en éclairage
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-8 text-lumina-green">
            Sculpter l'espace, <br className="hidden md:block" />
            <span className="italic text-lumina-green/80">éclairer la performance.</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-lumina-green/80 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
        >
          De la conception technique à la mise en œuvre commerciale, nous transformons la lumière en un levier de valeur pour vos infrastructures.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 bg-lumina-green text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-lumina-green-light transition-all hover:shadow-lg hover:shadow-lumina-green/20 group"
          >
            Démarrer votre étude projet
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
