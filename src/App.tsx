/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, User, Building2, Quote, Trophy, Calendar, Globe, Menu, X } from 'lucide-react';

type Persona = 'sankara' | 'hadid' | null;

const SANKARA_DATA = {
  name: "Thomas Sankara",
  title: "Le Capitaine",
  period: "1949 — 1987",
  initials: "TS",
  bio: "Figure emblématique du panafricanisme, Thomas Sankara a transformé la Haute-Volta en Burkina Faso, le 'Pays des Hommes Intègres'. Un visionnaire dont la frugalité et l'engagement radical pour la souveraineté résonnent encore aujourd'hui.",
  accomplishments: [
    { title: "Souveraineté Alimentaire", desc: "A fait passer le pays de l'importation à l'autosuffisance en deux ans seulement." },
    { title: "Droits des Femmes", desc: "Interdiction de l'excision, promotion de la planification familiale et nomination de femmes à des postes clés." },
    { title: "La Grande Muraille Verte", desc: "Lancement d'un programme massif de reboisement pour freiner l'avancée du désert." },
    { title: "Révolution de l'Éducation", desc: "Campagne massive d'alphabétisation passant de 13% à 73% de taux de scolarisation." }
  ],
  chronology: [
    { year: "1949", label: "Naissance à Yako, Haute-Volta." },
    { year: "1983", label: "Prend la tête de la révolution burkinabè." },
    { year: "1984", label: "La Haute-Volta devient le Burkina Faso." },
    { year: "1987", label: "Assassinat lors d'un coup d'État." }
  ],
  quote: "Celui qui nous nourrit nous commande.",
  theme: "bg-[#F9F8F6]"
};

const HADID_DATA = {
  name: "Zaha Hadid",
  title: "The Architect",
  period: "1950 — 2016",
  initials: "ZH",
  bio: "Architecte irako-britannique, elle a libéré la géométrie architecturale en lui donnant une expressivité fluide et dynamique. Première femme à recevoir le prix Pritzker, son travail défie la gravité et les conventions.",
  accomplishments: [
    { title: "Heydar Aliyev Center", desc: "Un chef-d'œuvre à Bakou, abolissant les angles droits au profit d'une fluidité organique." },
    { title: "Prix Pritzker", desc: "Première femme à remporter le 'Nobel de l'architecture' en 2004." },
    { title: "London Aquatics Centre", desc: "Conçu pour les JO de 2012, évoquant la fluidité de l'eau en mouvement." },
    { title: "Innovation Paramétrique", desc: "Pionnière dans l'utilisation d'outils numériques pour concevoir des structures complexes." }
  ],
  chronology: [
    { year: "1950", label: "Naissance à Bagdad, Irak." },
    { year: "1972", label: "Admission à l'Architectural Association à Londres." },
    { year: "2004", label: "Première femme à recevoir le Prix Pritzker." },
    { year: "2016", label: "Disparition soudaine à Miami." }
  ],
  quote: "Il n'y a pas 360 degrés, alors pourquoi s'en tenir à un seul ?",
  theme: "bg-white"
};

const Section = ({ persona, data, onSelect, isExpanded, index }: { persona: Persona, data: any, onSelect: (p: Persona) => void, isExpanded: boolean, index: string }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => !isExpanded && onSelect(persona)}
      className={`relative h-full overflow-hidden cursor-pointer selection:bg-brand-text selection:text-brand-bg
        ${isExpanded ? 'w-full' : 'w-1/2 md:flex-1'}
        ${data.theme} transition-all duration-700 ease-[0.22, 1, 0.36, 1]
        group border-r border-brand-text/10 last:border-r-0`}
    >
      {/* Background Motif */}
      <div className={`absolute select-none pointer-events-none italic font-serif text-[clamp(10rem,25vw,30rem)] text-brand-text/[0.03] leading-none transition-all duration-1000
        ${persona === 'sankara' ? 'bottom-20 right-0' : 'top-20 left-0'}
        ${isExpanded ? 'opacity-[0.05] scale-110' : 'opacity-[0.03]'}`}
      >
        {data.initials}
      </div>

      <div className={`relative h-full px-8 md:px-16 flex flex-col justify-between py-16 md:py-24 ${isExpanded ? 'overflow-y-auto' : 'items-start'}`}>
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="h-full flex flex-col justify-between w-full"
            >
              <div>
                <span className="text-[10px] tracking-[0.4em] uppercase opacity-40 font-bold mb-4 block">
                  {data.title}
                </span>
                <h2 className="text-5xl md:text-7xl font-serif tracking-tight leading-[0.9] group-hover:translate-x-2 transition-transform duration-700">
                  {persona === 'sankara' ? (
                    <>Thomas<br /><span className="italic">Sankara</span></>
                  ) : (
                    <>Zaha<br />Hadid</>
                  )}
                </h2>
                <p className="mt-8 text-xs leading-relaxed max-w-[200px] text-brand-text/50 font-medium md:opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {data.bio.split('.')[0]}.
                </p>
              </div>

              <div className="flex justify-between items-end pb-8 border-t border-brand-text/10 pt-4">
                <span className="text-[10px] font-mono opacity-40 uppercase tracking-tighter italic">{data.period}</span>
                <div className="w-8 h-8 rounded-full border border-brand-text/20 flex items-center justify-center text-[10px] font-semibold opacity-60 group-hover:bg-brand-text group-hover:text-brand-bg transition-colors duration-500">
                  {index}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl w-full mx-auto"
            >
              <header className="mb-20">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-6 font-bold"
                >
                  {data.period} — {data.title}
                </motion.span>
                <h1 className="text-7xl md:text-9xl font-serif tracking-tighter leading-[0.8] mb-12">
                  {persona === 'sankara' ? (
                    <>Thomas <span className="italic">Sankara</span></>
                  ) : (
                    <>Zaha Hadid</>
                  )}
                </h1>
                <p className="text-xl md:text-3xl font-light text-brand-text/70 leading-relaxed max-w-2xl font-serif italic">
                  {data.bio}
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 mb-24">
                {data.accomplishments.map((item: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + idx * 0.1 }}
                    className="group/item"
                  >
                    <div className="mb-4 border-b border-brand-text/10 pb-2">
                       <h3 className="text-xs uppercase tracking-widest font-bold text-brand-text/40">{item.title}</h3>
                    </div>
                    <p className="text-brand-text/60 text-sm leading-relaxed font-medium">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Chronology Section */}
              <div className="mb-24">
                <h3 className="text-[10px] tracking-[0.4em] uppercase opacity-30 font-bold mb-12 border-b border-brand-text/10 pb-4">Chronologie</h3>
                <div className="space-y-10">
                  {data.chronology.map((event: any, idx: number) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0 + idx * 0.1 }}
                      className="flex gap-12 items-baseline group"
                    >
                      <span className="text-3xl font-serif italic text-brand-text/20 group-hover:text-brand-text transition-colors duration-500 w-24 shrink-0">{event.year}</span>
                      <span className="text-lg font-light text-brand-text/60 group-hover:text-brand-text transition-colors duration-500">{event.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="relative pl-12 border-l border-brand-text/10 italic text-4xl font-serif text-brand-text/80 mb-20"
              >
                <Quote className="absolute left-0 top-0 text-brand-text/10" size={64} />
                "{data.quote}"
              </motion.blockquote>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [selected, setSelected] = useState<Persona>(null);

  return (
    <div className="fixed inset-0 overflow-hidden bg-brand-bg font-sans text-brand-text">
       {/* Floating Navigation Pill */}
       <AnimatePresence>
        {!selected && (
          <motion.nav 
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed top-1/2 left-1/2 z-50 bg-brand-accent text-brand-bg px-8 py-3 rounded-full flex gap-12 items-center shadow-2xl pointer-events-auto"
          >
            <span className="text-[9px] uppercase tracking-[0.5em] font-bold">Visionaries</span>
            <div className="h-4 w-[1px] bg-brand-bg/20"></div>
            <span className="text-[9px] uppercase tracking-[0.5em] font-bold opacity-50">Archives</span>
          </motion.nav>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center p-8 md:p-12 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto cursor-pointer" onClick={() => setSelected(null)}>
          <span className="text-[10px] tracking-[0.6em] uppercase font-bold opacity-60">Radical Visions</span>
        </div>
      </nav>

      {/* Back Button */}
      <AnimatePresence>
        {selected && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onClick={() => setSelected(null)}
            className="fixed top-24 left-8 z-50 p-4 rounded-full border border-brand-text/10 bg-brand-bg/40 backdrop-blur-md hover:bg-brand-text hover:text-brand-bg transition-all group scale-75 md:scale-100"
          >
            <ArrowLeft size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <main className="h-full flex flex-col md:flex-row relative">
        <AnimatePresence mode="popLayout">
          {(!selected || selected === 'sankara') && (
            <Section 
              key="sankara"
              persona="sankara" 
              data={SANKARA_DATA} 
              onSelect={setSelected} 
              isExpanded={selected === 'sankara'} 
              index="01"
            />
          )}
          {(!selected || selected === 'hadid') && (
            <Section 
              key="hadid"
              persona="hadid" 
              data={HADID_DATA} 
              onSelect={setSelected} 
              isExpanded={selected === 'hadid'} 
              index="02"
            />
          )}
        </AnimatePresence>
      </main>

      {/* Indicators */}
      {!selected && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20 pointer-events-none">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-text"></div>
          <div className="w-1.5 h-1.5 rounded-full border border-brand-text"></div>
          <div className="w-1.5 h-1.5 rounded-full border border-brand-text"></div>
        </div>
      )}
    </div>
  );
}

