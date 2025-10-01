
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PlayCircle, Layers, MonitorSmartphone, DraftingCompass } from 'lucide-react';

const GalleryItem = ({ image, title, icon, span }: { image: string, title: string, icon: React.ReactNode, span: string }) => (
  <div className={`group relative rounded-lg overflow-hidden shadow-lg ${span}`}>
    <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div className="text-white mb-2">{icon}</div>
      <h4 className="text-white text-lg font-bold text-center">{title}</h4>
    </div>
  </div>
);

const VisionSection: React.FC = () => {
  return (
    <SectionWrapper id="vision">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-2">Visión en Acción</h2>
        <h3 className="text-3xl font-semibold text-emerald-700">MION: La Experiencia</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
        <GalleryItem image="https://picsum.photos/seed/mion-promo/900/900" title="Video Promocional" icon={<PlayCircle size={40} />} span="col-span-2 row-span-2" />
        <GalleryItem image="https://picsum.photos/seed/mion-sim/900/600" title="Simulación 3D" icon={<Layers size={40} />} span="col-span-2" />
        <GalleryItem image="https://picsum.photos/seed/mion-ui/600/900" title="Mockups de Interfaz" icon={<MonitorSmartphone size={40} />} span="row-span-1" />
        <GalleryItem image="https://picsum.photos/seed/mion-plans/600/900" title="Planos y Diseños" icon={<DraftingCompass size={40} />} span="row-span-1" />
      </div>
    </SectionWrapper>
  );
};

export default VisionSection;
