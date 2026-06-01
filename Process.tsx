import { motion } from 'motion/react';
import { Layers, BarChart3, Smartphone } from 'lucide-react';

export function Stack() {
  return (
    <section className="py-24 px-6 bg-lumina-bg border-y border-lumina-green/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-lumina-green mb-6">Notre Stack & Livrables</h2>
            <p className="text-lumina-green/70 text-lg font-light leading-relaxed mb-8">
              Nous transformons la complexité technique en clarté décisionnelle. Nos études d'impact et de performance ne sont pas de simples rapports statiques : elles sont présentées via des <strong className="text-lumina-green font-medium">Dashboards interactifs (No-code)</strong> au design ludique et vulgarisé.
            </p>
            
            <ul className="space-y-6">
              {[
                { icon: BarChart3, title: "Visualisation de Données", desc: "Des graphiques interactifs pour comprendre l'impact énergétique en un coup d'œil." },
                { icon: Layers, title: "Outils No-Code", desc: "Des interfaces sur-mesure, accessibles sans compétence technique, pour piloter vos projets." },
                { icon: Smartphone, title: "Accessibilité Multi-supports", desc: "Consultez vos études de performance sur ordinateur, tablette ou smartphone avec la même fluidité." }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-lumina-green/10 flex items-center justify-center text-lumina-blue">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-medium text-lumina-green">{item.title}</h4>
                    <p className="text-sm text-lumina-green/60 mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Abstract representation of a dashboard */}
            <div className="aspect-square md:aspect-[4/3] rounded-2xl bg-white border border-lumina-green/10 shadow-xl overflow-hidden flex flex-col">
              <div className="h-12 border-b border-lumina-green/5 flex items-center px-4 gap-2 bg-gray-50/50">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col gap-4 bg-gray-50/20">
                <div className="flex gap-4 h-1/3">
                  <div className="w-2/3 bg-white rounded-xl border border-lumina-green/5 shadow-sm p-4 flex flex-col justify-between">
                    <div className="w-1/3 h-3 bg-gray-100 rounded-full"></div>
                    <div className="w-full h-16 bg-gradient-to-r from-lumina-blue/20 to-lumina-green/20 rounded-lg mt-auto"></div>
                  </div>
                  <div className="w-1/3 bg-white rounded-xl border border-lumina-green/5 shadow-sm p-4 flex flex-col items-center justify-center gap-2">
                    <div className="w-16 h-16 rounded-full border-4 border-lumina-blue/30 border-t-lumina-blue"></div>
                  </div>
                </div>
                <div className="w-full flex-grow bg-white rounded-xl border border-lumina-green/5 shadow-sm p-4 flex items-end gap-2">
                  {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                    <div key={i} className="flex-grow bg-lumina-green/10 rounded-t-md hover:bg-lumina-green/20 transition-colors" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating element */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-lumina-green/5 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-10 h-10 rounded-full bg-lumina-blue/10 flex items-center justify-center text-lumina-blue">
                <BarChart3 size={20} />
              </div>
              <div>
                <p className="text-xs text-lumina-green/50 font-medium uppercase tracking-wider">Économie d'énergie</p>
                <p className="font-serif text-xl font-semibold text-lumina-green">+42%</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
