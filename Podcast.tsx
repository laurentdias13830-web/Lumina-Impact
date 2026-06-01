import { motion } from 'motion/react';
import { Lightbulb, Sun, Wifi, Cpu, Zap } from 'lucide-react';

const expertises = [
  {
    title: "Muséographie",
    description: "Mise en valeur spectrale et conservation préventive. Révéler les textures tout en protégeant les pigments.",
    icon: Lightbulb,
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=1000",
    colSpan: "md:col-span-2",
  },
  {
    title: "Santé & Rythme",
    description: "Éclairage circadien (HCL) pour le bien-être biologique et la synchronisation hormonale.",
    icon: Sun,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/55/Circadian_rhythm_labeled.jpg",
    colSpan: "md:col-span-1",
  },
  {
    title: "Éclairage Public & Solaire",
    description: "Le conseil en management appliqué aux infrastructures à fort impact énergétique. Un accompagnement stratégique sur les solutions d'éclairage intelligent et solaire.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000",
    colSpan: "md:col-span-2",
  },
  {
    title: "Connectivité LiFi",
    description: "La data par la lumière. Une connectivité haut débit, sécurisée, souveraine et sans ondes radio.",
    icon: Wifi,
    image: "https://www.oledcomm.net/wp-content/uploads/2024/10/Install.webp",
    colSpan: "md:col-span-1",
  },
  {
    title: "Performance & IA",
    description: "Des analyses intuitives, pédagogiques et immédiatement actionnables, conçues pour rendre la donnée complexe accessible et stimulante.",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    colSpan: "md:col-span-3",
  }
];

export function Expertise() {
  return (
    <section id="expertises" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-lumina-green mb-6">L'Expertise Augmentée</h2>
          <p className="text-lumina-green/70 max-w-2xl text-lg font-light">
            Une approche multidisciplinaire alliant sensibilité architecturale et haute technologie pour des projets d'éclairage d'avant-garde.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertises.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-2xl p-8 md:p-10 border border-lumina-green/10 hover:border-lumina-green/30 transition-all group flex flex-col min-h-[360px] ${item.colSpan}`}
            >
              {/* Background Image */}
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Subtle gradient to ensure text readability while keeping the image vibrant and natural */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 shadow-sm text-white group-hover:bg-white group-hover:text-lumina-green transition-colors border border-white/20">
                  <item.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-serif font-medium mb-3 text-white">{item.title}</h3>
                <p className="text-white/80 font-light leading-relaxed mb-8 flex-grow">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
