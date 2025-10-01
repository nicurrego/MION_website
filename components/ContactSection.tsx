
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Download, Send } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <SectionWrapper id="contacto">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-2">Conecta con el Futuro del Bienestar</h2>
        <p className="text-lg text-slate-600 mb-12">
          ¿Interesado en saber más? Contáctanos o descarga nuestro documento técnico.
        </p>
        <div className="grid md:grid-cols-2 gap-12 text-left">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nombre</label>
              <input type="text" name="name" id="name" className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
              <input type="email" name="email" id="email" className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700">Mensaje</label>
              <textarea name="message" id="message" rows={4} className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"></textarea>
            </div>
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors">
              Enviar Mensaje <Send size={18} />
            </button>
          </form>
          <div className="flex flex-col justify-center items-start bg-stone-100 p-8 rounded-lg">
            <h4 className="text-xl font-bold text-slate-800">Para Evaluadores</h4>
            <p className="text-slate-600 mt-2 mb-6">
              Accede a la documentación técnica completa del proyecto, incluyendo diagramas de arquitectura, investigación de mercado y proyecciones.
            </p>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors">
              Descargar PDF <Download size={18} />
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
