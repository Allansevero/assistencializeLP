import React from 'react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section id="assinar" className="py-20 md:py-36 bg-gradient-to-b from-[#FAF9F6] to-[#edf6ff] text-center border-t border-[#e4e7e9] px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-[44px] font-headings font-bold text-[#151719] mb-6 leading-tight max-w-[780px] mx-auto">
          Pronta para profissionalizar seu atendimento e dobrar sua capacidade?
        </h2>
        <p className="text-lg md:text-[18px] text-[#272a2e] mb-10 max-w-[600px] mx-auto">
          Assuma o controle da sua rotina e prepare-se para crescer.
        </p>
        <Link
          to="/download"
          className="inline-flex items-center justify-center px-9 py-4 rounded-full font-semibold text-base bg-[#066dfe] text-white shadow-[0_4px_14px_rgba(6,109,254,0.2)] hover:bg-[#0e74e7] hover:scale-[1.03] transition-all duration-200"
        >
          Começar Gratuitamente
        </Link>
      </div>
    </section>
  );
}
