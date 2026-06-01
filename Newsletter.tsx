import { motion } from 'motion/react';

const partners = [
  { name: "GROUPE BPCE", color: "#8C1546", font: "font-sans", weight: "font-bold", tracking: "tracking-normal", transform: "uppercase" },
  { name: "Schneider Electric", color: "#3DCD58", font: "font-sans", weight: "font-bold", tracking: "tracking-tight", transform: "none" },
  { name: "LVMH", color: "#000000", font: "font-serif", weight: "font-normal", tracking: "tracking-[0.3em]", transform: "uppercase" },
  { name: "nexity", color: "#000000", font: "font-sans", weight: "font-black", tracking: "tracking-tighter", transform: "lowercase" },
  { name: "LOUVRE", color: "#333333", font: "font-serif", weight: "font-light", tracking: "tracking-[0.4em]", transform: "uppercase" },
  { name: "M U S É E  D ' O R S A Y", color: "#222222", font: "font-sans", weight: "font-medium", tracking: "tracking-widest", transform: "uppercase" },
  { name: "Centre Pompidou", color: "#000000", font: "font-sans", weight: "font-bold", tracking: "tracking-tighter", transform: "none" },
  { name: "CHALUCET", color: "#4A4A4A", font: "font-sans", weight: "font-semibold", tracking: "tracking-widest", transform: "uppercase" },
  { name: "LA VIEILLE CHARITÉ", color: "#555555", font: "font-serif", weight: "font-medium", tracking: "tracking-widest", transform: "uppercase" },
];

export function Partners() {
  return (
    <section className="py-16 bg-white border-b border-lumina-green/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-medium tracking-widest uppercase text-lumina-green/50"
        >
          Ils nous ont fait confiance
        </motion.p>
      </div>

      <div className="relative flex overflow-hidden group">
        {/* Gradient masks for smooth fade effect on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* First Marquee Track */}
        <div className="flex space-x-16 md:space-x-24 animate-marquee min-w-full shrink-0 items-center justify-around px-8">
          {partners.map((partner, index) => (
            <div key={`partner-1-${index}`} className="flex items-center justify-center min-w-[120px]">
              <span 
                className={`${partner.font} ${partner.weight} ${partner.tracking} ${partner.transform} text-xl md:text-2xl opacity-60 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap`}
                style={{ color: partner.color }}
              >
                {partner.name}
              </span>
            </div>
          ))}
        </div>

        {/* Second Marquee Track (Duplicate for infinite loop) */}
        <div className="flex space-x-16 md:space-x-24 animate-marquee min-w-full shrink-0 items-center justify-around px-8" aria-hidden="true">
          {partners.map((partner, index) => (
            <div key={`partner-2-${index}`} className="flex items-center justify-center min-w-[120px]">
              <span 
                className={`${partner.font} ${partner.weight} ${partner.tracking} ${partner.transform} text-xl md:text-2xl opacity-60 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap`}
                style={{ color: partner.color }}
              >
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
