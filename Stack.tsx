import { motion } from 'motion/react';
import { Mail, ArrowRight } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="py-24 bg-lumina-green text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-lumina-blue/10 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-8 backdrop-blur-sm border border-white/10">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif mb-6">
            Restez à la pointe de l'innovation
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Rejoignez notre cercle privé. Recevez nos insights exclusifs sur l'innovation commerciale, les avancées technologiques et l'impact de la lumière sur la performance.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Votre adresse e-mail professionnelle" 
              className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:bg-white/20 transition-all"
              required
            />
            <button 
              type="submit" 
              className="px-8 py-4 rounded-full bg-white text-lumina-green font-medium hover:bg-lumina-bg transition-colors flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              S'inscrire
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          <p className="text-xs text-white/40 mt-6">
            En vous inscrivant, vous acceptez notre politique de confidentialité. Désinscription possible à tout moment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
