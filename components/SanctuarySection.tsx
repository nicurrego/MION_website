
import React, { useState } from 'react';
import SectionWrapper, { MotionDiv } from './SectionWrapper';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  "https://picsum.photos/seed/mion-box1/1200/800",
  "https://picsum.photos/seed/mion-box2/1200/800",
  "https://picsum.photos/seed/mion-box3/1200/800",
];

const SanctuarySection: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([ (page + newDirection + images.length) % images.length, newDirection]);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <SectionWrapper id="santuario">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-2">El Entorno Físico</h2>
        <h3 className="text-3xl font-semibold text-emerald-700">Un Santuario Personal</h3>
      </div>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative h-96 flex justify-center items-center overflow-hidden rounded-lg shadow-2xl bg-slate-200">
          <AnimatePresence initial={false} custom={direction}>
            <MotionDiv
              key={page}
              className="absolute w-full h-full"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
            >
              <img src={images[page]} alt="MION-Box" className="w-full h-full object-cover"/>
            </MotionDiv>
          </AnimatePresence>
          <button onClick={() => paginate(-1)} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/50 p-2 rounded-full text-slate-800 hover:bg-white z-10">
            <ChevronLeft />
          </button>
          <button onClick={() => paginate(1)} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/50 p-2 rounded-full text-slate-800 hover:bg-white z-10">
            <ChevronRight />
          </button>
        </div>
        <div className="space-y-8">
          <MotionDiv>
            <h4 className="text-2xl font-bold text-slate-800 mb-2">Diseño y Dualidad</h4>
            <p className="text-slate-600">
              Inspirado en la estética japonesa, el exterior cuenta con paneles que evocan las puertas shōji. Su diseño inteligente permite una doble función: una ducha revitalizante o un onsen de inmersión total para una relajación profunda.
            </p>
          </MotionDiv>
          <MotionDiv>
            <h4 className="text-2xl font-bold text-slate-800 mb-2">Hidroterapia e Inmersión Total</h4>
            <p className="text-slate-600">
              La experiencia se personaliza por completo. MION-AI ajusta la temperatura y mineralización del agua, mientras que las pantallas de alta resolución, el sonido envolvente y los aromas sutiles te transportan a paisajes serenos, desde un bosque de bambú hasta la cima del Monte Fuji.
            </p>
          </MotionDiv>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SanctuarySection;
