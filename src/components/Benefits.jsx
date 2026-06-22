import React from 'react';

const CARD_BG = '#f7f6f5';

/* ── Mockup: Produtividade ── */
function MockProductivity() {
  return (
    <div className="w-full mt-auto pt-4 flex gap-3 items-end justify-center">
      {[
        { label: 'Antes', val: 35, color: 'bg-gray-200', h: 'h-16' },
        { label: 'Depois', val: 82, color: 'bg-[#066dfe]', h: 'h-32' },
      ].map((b, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <span className="text-[10px] font-bold text-[#151719]">{b.val}%</span>
          <div className={`w-12 ${b.h} ${b.color} rounded-t-lg`} />
          <span className="text-[9px] text-[#898d91]">{b.label}</span>
        </div>
      ))}
      <div className="ml-2 text-left">
        <div className="text-[9px] text-[#898d91] mb-1">Tempo recuperado</div>
        <div className="text-xs font-bold text-[#151719]">+3h/dia</div>
        <div className="text-[9px] text-green-600 font-semibold mt-0.5">▲ 134%</div>
      </div>
    </div>
  );
}

/* ── Mockup: Novos Contratos ── */
function MockContracts() {
  return (
    <div className="w-full mt-auto pt-4">
      <div className="bg-white rounded-xl border border-[#e4e7e9] shadow-sm p-3 space-y-2">
        <div className="text-[8px] font-bold text-[#898d91] uppercase tracking-wider">Novos contratos</div>
        {['Mariana Costa', 'Bruno Melo', 'Carla Duarte'].map((name, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-5 h-5 rounded-full text-[8px] font-bold text-white flex items-center justify-center ${ ['bg-orange-400','bg-[#066dfe]','bg-green-500'][i] }`}>
              {name[0]}
            </div>
            <div className="flex-1">
              <div className="text-[9px] font-semibold text-[#151719]">{name}</div>
              <div className="text-[8px] text-[#898d91]">Contrato assinado ✓</div>
            </div>
            <div className="text-[9px] font-bold text-green-600">+R$1.2k</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Mockup: Zero Erros ── */
function MockZeroErrors() {
  return (
    <div className="w-full mt-auto pt-4">
      <div className="space-y-2">
        {[
          { label: 'Mensagem enviada para cliente errado', ok: false },
          { label: 'Conta deslogada inesperadamente', ok: false },
          { label: 'Trocou de perfil sem querer', ok: false },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-2 bg-white rounded-lg px-3 py-2 border border-[#e4e7e9] shadow-sm">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold mt-0.5 flex-shrink-0 ${item.ok ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
              {item.ok ? '✓' : '✗'}
            </div>
            <span className={`text-[9px] leading-snug ${item.ok ? 'text-[#272a2e]' : 'text-[#898d91] line-through'}`}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const benefits = [
  {
    title: 'Recupere horas do seu dia',
    desc: 'Chega de procurar abas e logar em contas repetidamente. As assistentes ganham em média 3h por dia de produtividade real.',
    mockup: <MockProductivity />,
  },
  {
    title: 'Feche mais contratos',
    desc: 'Com mais organização e tempo, você consegue atender mais clientes — e prospectar novos sem aumentar a bagunça.',
    mockup: <MockContracts />,
  },
  {
    title: 'Zero erros de atendimento',
    desc: 'O isolamento de perfis elimina os erros mais comuns do trabalho multi-cliente: mensagem errada, conta trocada e sessão perdida.',
    mockup: <MockZeroErrors />,
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 md:py-32 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-[40px] font-headings font-bold text-[#151719] mb-12 leading-tight max-w-[600px]">
          O que muda na prática com o Assistencialize?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col"
              style={{ backgroundColor: CARD_BG, minHeight: 280 }}
            >
              <h3 className="text-[15px] font-headings font-bold text-[#151719] mb-2 leading-snug">{b.title}</h3>
              <p className="text-[13px] text-[#555] leading-relaxed">{b.desc}</p>
              {b.mockup}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
