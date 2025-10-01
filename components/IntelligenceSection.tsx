
import React from 'react';
import SectionWrapper, { MotionDiv } from './SectionWrapper';
import { Scale, Hand, Wifi, BrainCircuit, Monitor, Droplets, ArrowRight } from 'lucide-react';
import { Origami } from './icons';


const FlowStep = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="group relative flex flex-col items-center text-center p-4">
    <div className="mb-4 text-emerald-700">{icon}</div>
    <h5 className="font-bold text-slate-800">{title}</h5>
    <p className="text-sm text-slate-500 mt-1">{description}</p>
  </div>
);

const IntelligenceSection = () => {
  return (
    <SectionWrapper id="inteligencia" className="bg-stone-100">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-2">La Arquitectura MION-AI</h2>
        <h3 className="text-3xl font-semibold text-emerald-700">El Cerebro del Bienestar</h3>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 items-start justify-center gap-8 mb-20">
        <FlowStep icon={<Scale size={40} />} title="1. Captura" description="Báscula y escáner de manos recopilan datos biométricos." />
        <FlowStep icon={<BrainCircuit size={40} />} title="2. Procesamiento" description="El núcleo Kansei traduce datos brutos en insights de bienestar." />
        <FlowStep icon={<Monitor size={40} />} title="3. Visualización" description="La información se presenta de forma intuitiva en el espejo inteligente." />
        <FlowStep icon={<Droplets size={40} />} title="4. Acción" description="El sistema ajusta el entorno (agua, luz, sonido) para una experiencia perfecta." />
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center mt-20">
        <MotionDiv>
           <a href="/simulation.html" className="group block h-96 rounded-lg bg-gradient-to-br from-slate-300 to-slate-100 shadow-xl p-4 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105">
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <span className="text-white text-xl font-bold border-2 border-white rounded-full px-6 py-2">Try Me</span>
              </div>
              <div className="text-right text-xs text-slate-500">
                <p>10:23 AM</p>
                <p>24°C</p>
              </div>
              <MotionDiv 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, delay: 0.5, type: "spring" }}
              >
                <Origami className="w-24 h-24" />
              </MotionDiv>
              <div className="text-center text-slate-600">
                <p className="font-semibold">Estado de Armonía: Equilibrado</p>
                <div className="w-full bg-slate-300 rounded-full h-1.5 mt-2">
                  <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-1.5 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
          </a>
        </MotionDiv>
        <MotionDiv>
          <h4 className="text-2xl font-bold text-slate-800 mb-2">La Interfaz de Próxima Generación</h4>
          <p className="text-slate-600">
            El espejo inteligente es tu ventana al bienestar. Siguiendo el principio de Ma (間), la información aparece solo cuando es necesaria, manteniendo una superficie limpia y reflectante. Tu estado de armonía se visualiza a través de un Orizuru (grulla de origami), que se forma y colorea sutilmente para reflejar tu equilibrio interior sin necesidad de números ni gráficos complejos.
          </p>
        </MotionDiv>
      </div>
    </SectionWrapper>
  );
};

export default IntelligenceSection;