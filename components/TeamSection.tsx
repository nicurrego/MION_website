
import React from 'react';
import SectionWrapper from './SectionWrapper';

const TeamSection: React.FC = () => {
  return (
    <SectionWrapper id="equipo" className="bg-stone-100">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <div className="w-full aspect-square max-w-sm mx-auto rounded-lg overflow-hidden shadow-xl">
          <img src="https://picsum.photos/seed/mion-creator/500/500" alt="Creador del proyecto" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Creado para 未来創造</h2>
          <p className="text-lg text-slate-600 mb-4">
            MION nace de una pasión por combinar la herencia cultural japonesa con la tecnología del futuro. Nuestro equipo está compuesto por diseñadores, ingenieros y soñadores que creen que la tecnología no debe ser fría ni distante, sino una extensión de nuestra propia sensibilidad.
          </p>
          <p className="text-slate-600">
            Buscamos crear experiencias que no solo sean funcionales, sino que enriquezcan el espíritu y promuevan una vida más consciente y armoniosa.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TeamSection;
