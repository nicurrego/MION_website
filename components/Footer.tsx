
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} MION. Todos los derechos reservados.</p>
        <p className="text-sm mt-2">Un concepto para 未来創造 (Creación del Futuro).</p>
      </div>
    </footer>
  );
};

export default Footer;
