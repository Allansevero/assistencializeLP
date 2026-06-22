import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 bg-[#151719] text-white text-sm border-t border-white/10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-headings font-bold text-lg text-white">
          <img
            src="/images/assistencialize-logo-original.png"
            alt="Assistencialize"
            className="w-8 h-8 object-contain rounded-lg grayscale brightness-200"
          />
          <span>Assistencialize</span>
        </div>
        <p className="text-center md:text-left text-white/70">
          &copy; 2026 Assistencialize. Todos os direitos reservados. Feito para Assistentes Virtuais de Sucesso.
        </p>
        <ul className="flex gap-6 list-none font-medium">
          <li><a href="#termos" className="text-white/70 hover:text-white transition-colors">Termos</a></li>
          <li><a href="#privacidade" className="text-white/70 hover:text-white transition-colors">Privacidade</a></li>
        </ul>
      </div>
    </footer>
  );
}
