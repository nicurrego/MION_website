
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        poster="https://picsum.photos/seed/mion-hero/1920/1080"
      >
        {/* Using a placeholder video */}
        <source src="https://assets.mixkit.co/videos/preview/mixkit-hot-springs-in-a-forest-4335-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="relative z-20 px-4">
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          MION: Tu Ritual. Tu Armonía. Tu Onsen.
        </motion.h1>
        <motion.p 
          className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Redefiniendo el bienestar a través de la sensibilidad tecnológica, inspirado en el Japonismo.
        </motion.p>
        <motion.a 
          href="#concepto" 
          className="mt-12 inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-white/50 text-white rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Descubre la Experiencia
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
