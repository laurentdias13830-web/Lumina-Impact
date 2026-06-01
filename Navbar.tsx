import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;
    const company = (form.elements.namedItem('company') as HTMLInputElement).value;
    const poste = (form.elements.namedItem('poste') as HTMLSelectElement).value;
    const projectTitle = (form.elements.namedItem('projectTitle') as HTMLInputElement).value;
    const project = (form.elements.namedItem('project') as HTMLSelectElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    try {
      const response = await fetch('https://hook.eu2.make.com/t2by8g573ig044dxh7yl64m8wmj7j6v9', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, company, poste, projectTitle, project, message }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi');
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors de l'envoi. Veuillez réessayer plus tard.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 md:p-16 shadow-xl shadow-lumina-green/5 border border-lumina-green/5 relative overflow-hidden"
        >
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center py-12"
            >
              <div className="w-20 h-20 bg-lumina-green/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-lumina-green" />
              </div>
              <h3 className="text-3xl font-serif text-lumina-green mb-4">Demande envoyée avec succès</h3>
              <p className="text-lumina-green/70 text-lg max-w-md mx-auto">
                Merci pour votre confiance. Un expert Lumina Impact va analyser votre demande et vous recontactera sous 48 heures.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-8 text-sm font-medium text-lumina-blue hover:text-lumina-green transition-colors"
              >
                Envoyer une autre demande
              </button>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-serif text-lumina-green mb-4">Initier un projet</h2>
                <p className="text-lumina-green/70 font-light">
                  Parlez-nous de vos enjeux d'éclairage. Nos experts vous répondront sous 48h.
                </p>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input 
                      type="text" 
                      id="name"
                      required
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent"
                      placeholder="Nom complet"
                    />
                    <label htmlFor="name" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                      Nom complet
                    </label>
                  </div>
                  <div className="relative">
                    <input 
                      type="email" 
                      id="email"
                      required
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent"
                      placeholder="Email professionnel"
                    />
                    <label htmlFor="email" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                      Email professionnel
                    </label>
                  </div>
                  <div className="relative">
                    <input 
                      type="tel" 
                      id="phone"
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent"
                      placeholder="Téléphone"
                    />
                    <label htmlFor="phone" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                      Téléphone
                    </label>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      id="company"
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent"
                      placeholder="Entreprise"
                    />
                    <label htmlFor="company" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                      Entreprise
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <select 
                      id="poste"
                      required
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled>Poste</option>
                      <option value="Direction Commerciale">Direction Commerciale</option>
                      <option value="Responsable commercial(e)">Responsable commercial(e)</option>
                      <option value="Ingénieur">Ingénieur</option>
                      <option value="Direction Technique">Direction Technique</option>
                      <option value="Conception lumière">Conception lumière</option>
                    </select>
                  </div>
                  <div className="relative">
                    <select 
                      id="project"
                      required
                      className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled>Type de projet</option>
                      <option value="museography">Muséographie & Exposition</option>
                      <option value="health">Santé & Éclairage Circadien</option>
                      <option value="lifi">Connectivité LiFi</option>
                      <option value="public">Éclairage Public & Solaire</option>
                      <option value="other">Autre expertise</option>
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <input 
                    type="text" 
                    id="projectTitle"
                    required
                    className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent"
                    placeholder="Intitulé du Projet"
                  />
                  <label htmlFor="projectTitle" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                    Intitulé du Projet
                  </label>
                </div>

                <div className="relative">
                  <textarea 
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-lumina-green/20 py-3 text-lumina-green focus:border-lumina-green outline-none transition-colors peer placeholder-transparent resize-none"
                    placeholder="Votre message"
                  ></textarea>
                  <label htmlFor="message" className="absolute left-0 -top-3.5 text-sm text-lumina-green/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-lumina-green">
                    Détails du projet
                  </label>
                </div>

                <div className="pt-4 text-center">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 bg-lumina-green text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-lumina-green-light transition-all hover:shadow-lg hover:shadow-lumina-green/20 group w-full md:w-auto justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
                    {!isSubmitting && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
