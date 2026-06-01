import { motion } from 'motion/react';
import { Sun, Zap, Leaf } from 'lucide-react';

export function SectorFocus() {
  return (
    <section className="py-24 px-6 bg-lumina-green text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-lumina-blue font-medium tracking-widest uppercase text-sm mb-4 block">Focus Expertise Sectorielle</span>
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Éclairage Intelligent & Infrastructures Solaires</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg font-light">
            Une approche systémique pour transformer les espaces urbains et industriels en écosystèmes durables, connectés et autonomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Smart Lighting",
              desc: "Déploiement de réseaux d'éclairage public communicants. Optimisation de la maintenance, gradation dynamique et réduction drastique de l'empreinte carbone."
            },
            {
              icon: Sun,
              title: "Infrastructures Solaires",
              desc: "Intégration de solutions photovoltaïques autonomes pour l'éclairage hors-réseau. Études d'ensoleillement et dimensionnement des parcs batteries."
            },
            {
              icon: Leaf,
              title: "Impact Environnemental",
              desc: "Préservation de la biodiversité nocturne (trame noire), limitation de la pollution lumineuse et respect des normes environnementales les plus strictes."
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-lumina-blue/20 flex items-center justify-center text-lumina-blue mb-6">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium mb-4">{item.title}</h3>
              <p className="text-white/60 font-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
