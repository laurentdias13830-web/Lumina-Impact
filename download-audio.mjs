import { motion } from 'motion/react';

const steps = [
  {
    num: "01",
    title: "Audit d'impact",
    description: "Analyse in-situ, mesures photométriques et définition des enjeux architecturaux et biologiques."
  },
  {
    num: "02",
    title: "Conception augmentée",
    description: "Modélisation 3D et simulations IA pour un rendu spectral parfait et une efficacité énergétique maximale."
  },
  {
    num: "03",
    title: "Pilotage du déploiement",
    description: "Suivi de chantier rigoureux, réglages fins et commissionnement des systèmes intelligents."
  }
];

export function Process() {
  return (
    <section id="approche" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-lumina-green mb-6">Notre Méthodologie</h2>
          <p className="text-lumina-green/70 max-w-2xl mx-auto text-lg font-light">
            Un processus rigoureux, de la première esquisse à la mise en lumière finale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-lumina-green/10"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-lumina-bg border border-lumina-green/10 flex items-center justify-center mb-8 shadow-sm">
                <span className="font-serif text-2xl text-lumina-blue">{step.num}.</span>
              </div>
              <h3 className="text-xl font-serif font-medium mb-4">{step.title}</h3>
              <p className="text-lumina-green/70 font-light leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
