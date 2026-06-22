import React from 'react';
import AppEliminationAnimation from './AppEliminationAnimation';

export default function Problem() {
  return (
    <section className="py-20 md:py-36 bg-white text-center border-b border-[#e4e7e9] px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-headings font-bold text-[#151719] mb-6 leading-tight">
          O segredo das assistentes que têm 12 clientes e trabalham sem estresse
        </h2>
        <p className="text-lg md:text-[18px] text-[#272a2e] leading-relaxed max-w-[720px] mx-auto mb-16">
          Elas gerenciam todos os perfis, WhatsApps e sistemas de cada cliente numa tela só — sem navegador extra, sem conta deslogando, sem mensagem no cliente errado. Por isso conseguem pegar mais contratos sem aumentar a bagunça.
        </p>

        <AppEliminationAnimation />
      </div>
    </section>
  );
}
