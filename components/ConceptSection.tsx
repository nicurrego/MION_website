
import React from 'react';
import SectionWrapper, { MotionDiv } from './SectionWrapper';

const ConceptSection: React.FC = () => {
  return (
    <SectionWrapper id="concepto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <MotionDiv>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">El Despertar del Bienestar</h2>
          <h3 className="text-2xl font-semibold text-emerald-700 mb-6">未来創造 (Creación del Futuro)</h3>
          <p className="text-lg text-slate-600 mb-4">
            El ritual diario de cuidado personal se ha vuelto una tarea mecánica. MION busca transformar esta rutina olvidada en una práctica de introspección y bienestar (和, Wa), un momento sagrado para reconectar contigo mismo.
          </p>
          <p className="text-slate-600">
            Presentado para el evento 未来創造 en el Coliseo del Yoyogi Park, MION es nuestra propuesta para fusionar la sensibilidad de la cultura japonesa con la tecnología del futuro, devolviendo el alma a nuestros hábitos diarios.
          </p>
        </MotionDiv>
        <MotionDiv className="relative h-96">
          <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-lg overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/seed/mion-cold/800/600" alt="Baño moderno y frío" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-lg overflow-hidden shadow-2xl border-4 border-white">
            <img src="https://picsum.photos/seed/mion-warm/800/600" alt="Onsen tradicional y cálido" className="w-full h-full object-cover" />
          </div>
        </MotionDiv>
      </div>
    </SectionWrapper>
  );
};

export default ConceptSection;
