import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  useEffect(() => {
    // Carrega os scripts do Wistia apenas uma vez
    const scriptPlayer = document.createElement('script');
    scriptPlayer.src = 'https://fast.wistia.com/player.js';
    scriptPlayer.async = true;
    document.head.appendChild(scriptPlayer);

    const scriptEmbed = document.createElement('script');
    scriptEmbed.src = 'https://fast.wistia.com/embed/sjdchuj7dr.js';
    scriptEmbed.async = true;
    scriptEmbed.type = 'module';
    document.head.appendChild(scriptEmbed);

    const style = document.createElement('style');
    style.textContent = `wistia-player[media-id='sjdchuj7dr']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/sjdchuj7dr/swatch'); display: block; filter: blur(5px); padding-top:56.25%; }`;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(scriptPlayer);
      document.head.removeChild(scriptEmbed);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section className="relative pt-16 md:pt-24 pb-0 bg-[#FCF1E2] overflow-hidden px-4 md:px-8">
      {/* Container do Conteúdo Superior (Texto e CTA) com z-30 para ficar acima do mockup */}
      <div className="w-full max-w-[1400px] mx-auto text-center relative z-20">
        {/* Tag clicável */}
        <Link 
          to="/download" 
          className="inline-flex flex-wrap md:flex-nowrap items-center justify-center gap-1 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs font-semibold bg-[#e7f6e0] text-[#3f8049] hover:bg-[#dbf3d2] hover:scale-[1.02] transition-all duration-200 mb-6 text-center max-w-full leading-normal border border-[#3f8049]/10"
        >
          <span>Agora secretárias e assistentes podem começar a gerenciar vários WhatsApp na mesma tela gratuitamente.</span>
          <span className="underline font-bold whitespace-nowrap">Clique aqui.</span>
        </Link>

        {/* Novo Título (Aumentado para 64px e usando a fonte CircularXX TT Black) */}
        <h1 
          className="text-4xl md:text-[64px] font-black max-w-[950px] mx-auto mb-6 leading-tight tracking-tight text-[#151719]"
          style={{ fontFamily: "'CircularXX TT Black', sans-serif" }}
        >
          O Primeiro Navegador Criado Exclusivamente para Assistentes Virtuais.
        </h1>

        {/* Subheadline (Garantido z-30 para não ser ocultada) */}
        <p className="text-base md:text-[19px] max-w-[760px] mx-auto mb-8 text-[#272a2e] leading-relaxed relative z-30">
          Diga adeus às múltiplas janelas de navegadores abertas. O Assistencialize centraliza todos os perfis dos seus clientes em uma única tela. Acesse múltiplos WhatsApps, contas Google e outros sites, alternando rapidamente entre cada cliente dentro do mesmo aplicativo.
        </p>
        
        {/* Botão de Ação (CTA) */}
        <div className="relative z-30 mb-16 md:mb-24">
          <Link to="/download" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-base bg-[#066dfe] text-white shadow-[0_4px_14px_rgba(6,109,254,0.2)] hover:bg-[#0e74e7] hover:scale-[1.03] transition-all duration-200">
            Começar Gratuitamente
          </Link>
        </div>
      </div>
        
      {/* Container principal do Mockup com z-0 para ficar sob os textos */}
      <div className="w-full max-w-[1400px] mx-auto relative bg-transparent overflow-hidden md:-mt-[6%] z-0 px-4 md:px-0">
        {/* Imagem de Fundo (Cenário da Assistente + Estante) - oculta no mobile */}
        <img 
          src="/images/1223552.png" 
          alt="Ambiente de trabalho integrado do Assistencialize" 
          className="hidden md:block w-full h-auto object-cover"
        />
        
        {/* Container do Vídeo: relativo/100% no mobile, absoluto/centralizado no desktop */}
        <div className="relative md:absolute md:top-[18.5%] md:left-[24.5%] w-full md:w-[52%] aspect-video overflow-hidden rounded-xl md:rounded-none shadow-2xl border-[4px] md:border-[6px] border-[#cfd4da] mx-auto mb-10 md:mb-0">
          {/* Player Wistia: aspect ratio 16:9 */}
          <wistia-player
            media-id="sjdchuj7dr"
            aspect="1.7777777777777777"
            style={{ width: '100%', height: '100%', display: 'block', borderRadius: '0px', '--wistia-player-border-radius': '0px' }}
          />
        </div>
      </div>

      {/* Gradiente inferior (z-30) para suavizar a transição com a próxima seção, sobrepondo a imagem */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-30" />
    </section>
  );
}
