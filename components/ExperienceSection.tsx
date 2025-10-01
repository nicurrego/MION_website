
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PlayCircle } from 'lucide-react';

const ExperienceSection: React.FC = () => {
  return (
    <SectionWrapper id="experience" className="bg-emerald-700 text-white">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Experimenta la Sensibilidad de MION-AI</h2>
        <p className="text-xl text-emerald-100 leading-relaxed mb-8">
          Ve más allá de la teoría. Inicia una simulación interactiva para descubrir cómo MION-AI interpreta tus necesidades y crea una experiencia de bienestar única para ti.
        </p>
        <a 
          href="/simulation.html" 
          className="inline-flex items-center gap-3 px-10 py-4 bg-white text-emerald-800 font-bold rounded-full shadow-lg transition-all duration-300 hover:bg-emerald-50 hover:scale-105"
        >
          <PlayCircle size={24} />
          Probar la Experiencia
        </a>
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;
