import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export function FrenchBanner() {
  return (
    <section className="bg-white border-b border-lumina-green/5 relative overflow-hidden">
      {/* Subtle tricolor accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 flex w-32 h-1 opacity-80">
        <div className="w-1/3 bg-[#002395]"></div> {/* French Blue */}
        <div className="w-1/3 bg-white"></div>
        <div className="w-1/3 bg-[#ED2939]"></div> {/* French Red */}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-8 md:py-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left"
        >
          <div className="flex-shrink-0 p-4 bg-lumina-bg rounded-full border border-lumina-green/5">
            <ShieldCheck className="w-8 h-8 text-lumina-green" />
          </div>
          <div>
            <h3 className="font-serif text-xl md:text-2xl font-medium text-lumina-green mb-2">
              L'Excellence du Savoir-Faire Français
            </h3>
            <p className="text-lumina-green/70 max-w-3xl text-sm md:text-base leading-relaxed">
              Nous sommes fiers de mettre en valeur le travail et l'expertise des fabricants français. 
              Une démarche ancrée dans la <strong className="text-lumina-green font-medium">qualité</strong>, la <strong className="text-lumina-green font-medium">proximité</strong> et l'<strong className="text-lumina-green font-medium">éthique</strong>, 
              pour des solutions d'éclairage durables et responsables.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
