
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { BrainCircuit } from 'lucide-react';

const PhilosophySection: React.FC = () => {
  return (
    <SectionWrapper id="filosofia" className="bg-slate-900 text-white">
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-block p-4 bg-emerald-700/20 rounded-full mb-6">
          <BrainCircuit className="w-10 h-10 text-emerald-400" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">El Alma de MION</h2>
        <h3 className="text-3xl font-semibold text-emerald-400 mb-6">Kansei (感性): La IA con Sensibilidad</h3>
        <p className="text-xl text-slate-300 leading-relaxed">
          No se trata solo de datos, se trata de sentir. Nuestra IA no solo mide tu estado físico, sino que interpreta tu necesidad de calma, energía o equilibrio para crear una experiencia estética y emocional única. Es la tecnología al servicio de tu armonía interior.
        </p>
      </div>
      <div className="relative h-48 mt-16 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Simple visual representation of flowing data */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse"></div>
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse delay-500 absolute top-1/2 left-0 transform -translate-y-1/2 scale-x-75"></div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default PhilosophySection;
