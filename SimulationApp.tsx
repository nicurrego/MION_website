
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse, Waves, Leaf, Zap, BarChart, BrainCircuit, Sparkles } from 'lucide-react';
import { Origami } from './components/icons';

type SimulationStep = 'intro' | 'scanning' | 'processing' | 'results';

const StepWrapper: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.7, ease: 'easeInOut' }}
    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
  >
    {children}
  </motion.div>
);

const SimulationApp: React.FC = () => {
  const [step, setStep] = useState<SimulationStep>('intro');

  useEffect(() => {
    if (step === 'scanning') {
      const timer = setTimeout(() => setStep('processing'), 4000);
      return () => clearTimeout(timer);
    }
    if (step === 'processing') {
      const timer = setTimeout(() => setStep('results'), 4000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const renderStep = () => {
    switch (step) {
      case 'intro':
        return (
          <StepWrapper>
            <h1 className="text-5xl font-bold text-white mb-4">Bienvenido a la Experiencia MION</h1>
            <p className="text-xl text-slate-300 mb-8">Prepárate para descubrir tu estado de armonía interior.</p>
            <button
              onClick={() => setStep('scanning')}
              className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-full shadow-lg transition-all duration-300 hover:bg-emerald-500 hover:scale-105"
            >
              Iniciar Simulación
            </button>
          </StepWrapper>
        );
      case 'scanning':
        return (
          <StepWrapper>
            <h2 className="text-4xl font-bold text-white mb-8">Capturando tus Datos Biométricos...</h2>
            <div className="flex space-x-8 text-emerald-400">
              <motion.div animate={{ scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1.5} }}><HeartPulse size={64} /></motion.div>
              <motion.div animate={{ scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1.5, delay: 0.3} }}><Waves size={64} /></motion.div>
              <motion.div animate={{ scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1.5, delay: 0.6} }}><Zap size={64} /></motion.div>
            </div>
            <p className="text-slate-400 mt-8">Analizando ritmo cardíaco, hidratación y niveles de energía.</p>
          </StepWrapper>
        );
      case 'processing':
        return (
          <StepWrapper>
            <h2 className="text-4xl font-bold text-white mb-8">El Núcleo Kansei está Interpretando...</h2>
            <BrainCircuit size={80} className="text-emerald-400 animate-pulse" />
            <p className="text-slate-400 mt-8">Traduciendo datos brutos en insights de bienestar emocional y físico.</p>
          </StepWrapper>
        );
      case 'results':
        return (
          <StepWrapper>
            <div className="w-full max-w-lg h-[600px] rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl p-6 flex flex-col justify-between relative ring-1 ring-white/10">
              <div className="text-right text-xs text-slate-400">
                <p>10:28 AM</p>
                <p>24°C</p>
              </div>
              <div className="text-center">
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { duration: 1, delay: 0.5, type: 'spring'} }}>
                  <Origami className="w-24 h-24 text-emerald-500 mx-auto" />
                </motion.div>
                <h3 className="text-2xl text-white font-bold mt-4">Estado de Armonía: Calma y Equilibrio</h3>
                <p className="text-slate-300 mt-2">Nivel de estrés bajo y energía estable.</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded-lg text-left">
                <h4 className="font-bold text-white flex items-center gap-2"><Sparkles size={18} className="text-emerald-400"/> Sugerencia de Experiencia:</h4>
                <p className="text-slate-300 mt-2 text-sm">
                  Recomendamos un baño de inmersión a 38°C con sales minerales de magnesio y aroma a <span className="text-emerald-400">Hinoki</span>. La iluminación simulará un atardecer en un bosque de bambú para una relajación profunda.
                </p>
              </div>
            </div>
            <button
                onClick={() => setStep('intro')}
                className="mt-8 px-6 py-3 bg-transparent border border-emerald-600 text-emerald-500 font-bold rounded-full transition-all duration-300 hover:bg-emerald-600 hover:text-white"
            >
              Reiniciar Simulación
            </button>
          </StepWrapper>
        );
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-white antialiased">
        <div className="absolute inset-0 bg-grid-slate-700/40 [mask-image:linear-gradient(to_bottom,white_20%,transparent_75%)]"></div>
        <AnimatePresence mode="wait">
            {renderStep()}
        </AnimatePresence>
        <a href="/" className="absolute bottom-4 left-4 text-xs text-slate-500 hover:text-white transition-colors">← Volver a MION</a>
    </div>
  );
};

export default SimulationApp;
