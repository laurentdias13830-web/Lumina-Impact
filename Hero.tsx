import { motion } from 'motion/react';

export function Human() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl shadow-lumina-green/5">
          {/* Text Block */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-lumina-green text-white p-12 md:p-20 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
              L'exigence d'un expert, <br/>
              <span className="italic text-white/80">l'agilité d'un collectif.</span>
            </h2>
            <blockquote className="border-l-2 border-lumina-blue pl-6 my-8">
              <p className="text-lg md:text-xl font-light text-white/90 leading-relaxed">
                "Chaque projet est une rencontre entre la physique de la lumière et la physiologie humaine. Notre collectif s'engage personnellement à concevoir des espaces qui résonnent avec le vivant."
              </p>
            </blockquote>
            <div className="mt-4">
              <p className="font-medium">Fondateur & Directeur de conception</p>
              <p className="text-white/60 text-sm">Lumina Impact</p>
            </div>
          </motion.div>

          {/* Image Block */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white relative min-h-[400px] lg:min-h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
              alt="Portrait professionnel" 
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-lumina-green/10 mix-blend-multiply"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
