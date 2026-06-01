import { motion } from 'motion/react';
import { Mic } from 'lucide-react';
import { useState, useRef } from 'react';

export function Podcast() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden bg-lumina-green text-white shadow-2xl"
        >
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1600" 
              alt="Podcast Microphone" 
              className="w-full h-full object-cover opacity-30 mix-blend-overlay"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-lumina-green via-lumina-green/90 to-transparent"></div>
          </div>
          
          <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
                <Mic size={16} className="text-lumina-blue" />
                <span className="text-sm font-medium tracking-wide uppercase">Nouveau Podcast</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif mb-4 leading-tight">
                Écoutez la lumière. <br/>
                <span className="text-lumina-blue">Vivez l'innovation.</span>
              </h2>
              <p className="text-white/80 text-lg font-light max-w-xl mb-8 mx-auto md:mx-0">
                Rejoignez nos experts pour des discussions passionnantes sur l'avenir de l'éclairage, l'impact circadien et les nouvelles technologies.
              </p>
              
              <button 
                onClick={toggleAudio}
                className="inline-flex items-center gap-3 bg-white text-lumina-green px-8 py-4 rounded-full font-medium hover:bg-lumina-blue hover:text-white transition-all hover:shadow-lg"
              >
                {isPlaying ? "⏸️ Pause" : "▶️ Bande-annonce"}
              </button>
              
              <audio 
                ref={audioRef}
                src="/Bande-annonce.m4a"
                onEnded={handleAudioEnded}
                className="hidden"
              />
            </div>
            
            <div className="hidden md:block w-1/3">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://i.ibb.co/p6jTShXY/podcast-jpg.png" 
                  alt="Podcast Laurent Dias" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
