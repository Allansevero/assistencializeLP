import React, { useState, useEffect, useCallback } from 'react';

// ─── Dados dos depoimentos ───────────────────────────────
// Adicione mais objetos aqui quando tiver novos embeds
const TESTIMONIALS = [
  {
    mediaId: '1oukiik0dr',
    name: 'Janine Santos',
    designation: 'Assistente Virtual Sênior',
    quote:
      'Eu, que trabalho com vários clientes, sei quanto é complicado essa questão de organização e o Assistencialize consegue colocar todos os WhatsApps numa tela só.',
  },
];

// ─── Carrega scripts Wistia no <head> ────────────────────
function useWistia(mediaIds) {
  useEffect(() => {
    if (!document.querySelector('script[data-wistia-player]')) {
      const s = document.createElement('script');
      s.src = 'https://fast.wistia.com/player.js';
      s.async = true;
      s.setAttribute('data-wistia-player', '1');
      document.head.appendChild(s);
    }

    mediaIds.forEach(id => {
      const src = `https://fast.wistia.com/embed/${id}.js`;
      if (!document.querySelector(`script[src="${src}"]`)) {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.type = 'module';
        document.head.appendChild(s);
      }
      const styleId = `wistia-swatch-${id}`;
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          wistia-player[media-id='${id}']:not(:defined) {
            background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${id}/swatch');
            display: block;
            filter: blur(5px);
            padding-top: 133.33%;
          }`;
        document.head.appendChild(style);
      }
    });
  }, []);
}

// ─── Componente principal ────────────────────────────────
export default function Testimonials() {
  const [active, setActive]     = useState(0);
  const [animDir, setAnimDir]   = useState(null); // 'left' | 'right'
  const [isAnim, setIsAnim]     = useState(false);

  useWistia(TESTIMONIALS.map(t => t.mediaId));

  const navigate = useCallback((dir) => {
    if (isAnim || TESTIMONIALS.length <= 1) return;
    setAnimDir(dir);
    setIsAnim(true);
    setTimeout(() => {
      setActive(prev =>
        dir === 'right'
          ? (prev + 1) % TESTIMONIALS.length
          : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
      );
      setIsAnim(false);
    }, 350);
  }, [isAnim]);

  const current = TESTIMONIALS[active];

  // Cards "fantasma" empilhados atrás do vídeo (decorativos)
  const stackCards = [
    { rotate: '-6deg', x: '-12px', y: '14px', z: 1, opacity: 0.45, bg: '#dde8f8' },
    { rotate: '4deg',  x: '10px',  y: '10px', z: 2, opacity: 0.6,  bg: '#e8edf5' },
  ];

  return (
    <section id="depoimentos" className="py-20 md:py-32 px-6 border-t border-[#e4e7e9]" style={{ background: 'linear-gradient(to bottom, #FCF1E2 0%, #ffffff 100%)' }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-[40px] font-headings font-bold text-[#151719] leading-tight mb-4">
            O que as especialistas estão dizendo
          </h2>
          <p className="text-[#898d91] text-base md:text-lg max-w-[500px] mx-auto">
            Assistentes virtuais reais, resultados reais.
          </p>
        </div>

        {/* Layout principal: vídeo empilhado (esq) + texto (dir) */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

          {/* ── Esquerda: vídeo com stack effect ── */}
          <div className="relative flex-shrink-0" style={{ width: 280, height: 375 }}>

            {/* Cards fantasma empilhados atrás */}
            {stackCards.map((c, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: c.bg,
                  transform: `rotate(${c.rotate}) translate(${c.x}, ${c.y})`,
                  zIndex: c.z,
                  opacity: c.opacity,
                  borderRadius: 16,
                }}
              />
            ))}

            {/* Card ativo com o vídeo */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl"
              style={{
                zIndex: 10,
                transform: isAnim
                  ? `translateX(${animDir === 'right' ? '-60px' : '60px'}) scale(0.96)`
                  : 'translateX(0) scale(1)',
                opacity: isAnim ? 0 : 1,
                transition: 'transform 0.35s ease, opacity 0.35s ease',
              }}
            >
              <wistia-player
                media-id={current.mediaId}
                aspect="0.75"
                style={{ width: '100%', height: '100%', display: 'block' }}
              />
            </div>
          </div>

          {/* ── Direita: texto + nome + setas ── */}
          <div
            className="flex flex-col gap-6 flex-1"
            style={{
              opacity: isAnim ? 0 : 1,
              transform: isAnim
                ? `translateX(${animDir === 'right' ? '20px' : '-20px'})`
                : 'translateX(0)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            {/* Nome e cargo */}
            <div>
              <h3 className="text-xl font-headings font-bold text-[#151719] mb-1">
                {current.name}
              </h3>
              <p className="text-sm text-[#066dfe] font-medium">
                {current.designation}
              </p>
            </div>

            {/* Citação */}
            <p className="text-base md:text-lg text-[#272a2e] leading-relaxed">
              {current.quote}
            </p>

            {/* Setas de navegação */}
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() => navigate('left')}
                disabled={TESTIMONIALS.length <= 1}
                className="w-10 h-10 rounded-full border border-[#e4e7e9] flex items-center justify-center text-[#272a2e] hover:bg-[#f7f9fb] hover:border-[#066dfe] hover:text-[#066dfe] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                aria-label="Anterior"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                onClick={() => navigate('right')}
                disabled={TESTIMONIALS.length <= 1}
                className="w-10 h-10 rounded-full border border-[#e4e7e9] flex items-center justify-center text-[#272a2e] hover:bg-[#f7f9fb] hover:border-[#066dfe] hover:text-[#066dfe] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                aria-label="Próximo"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Indicadores de ponto */}
              {TESTIMONIALS.length > 1 && (
                <div className="flex items-center gap-1.5 ml-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { if (!isAnim) setActive(i); }}
                      className="transition-all duration-300 rounded-full"
                      style={{
                        width: i === active ? 20 : 7,
                        height: 7,
                        background: i === active ? '#066dfe' : '#d1d5db',
                      }}
                      aria-label={`Depoimento ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
