import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pin, Lock, Plus, Search, MoreVertical, MessageSquare, User, RefreshCcw, MessageCircle, LayoutDashboard, FileText, ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';

const tabsData = [
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    url: 'https://web.whatsapp.com/',
    icon: <MessageCircle size={14} className="text-[#25D366]" />,
    content: (
      <div className="h-full flex flex-col bg-[#ece5dd]">
        <div className="h-10 bg-[#f0f2f5] flex items-center px-3 border-b border-gray-200 gap-3">
          <div className="w-6 h-6 rounded-full bg-gray-300"></div>
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-24 bg-gray-300 rounded"></div>
            <div className="h-1.5 w-16 bg-gray-200 rounded"></div>
          </div>
          <Search size={14} className="text-gray-500" />
          <MoreVertical size={14} className="text-gray-500" />
        </div>
        <div className="flex-1 p-4 space-y-3 flex flex-col justify-end">
          <div className="w-max max-w-[70%] bg-white p-2 rounded-lg rounded-tl-none shadow-sm text-[10px] text-gray-700">
            Olá! Preciso de ajuda com a NFe.
          </div>
          <div className="w-max max-w-[70%] self-end bg-[#dcf8c6] p-2 rounded-lg rounded-tr-none shadow-sm text-[10px] text-gray-700">
            Claro! Estou abrindo o sistema.
          </div>
        </div>
        <div className="h-10 bg-[#f0f2f5] px-3 flex items-center gap-2">
          <div className="flex-1 h-7 bg-white rounded-md border border-gray-200"></div>
        </div>
      </div>
    )
  },
  {
    id: 'crm',
    title: 'TribeMD Assist',
    url: 'https://crm.tribemd.com/dashboard',
    icon: <LayoutDashboard size={14} className="text-[#00a4a6]" />,
    content: (
      <div className="h-full bg-slate-50 p-4 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="h-4 w-24 bg-slate-200 rounded"></div>
          <div className="h-5 w-16 bg-[#00a4a6] rounded opacity-80"></div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-2 rounded-md border border-slate-100 shadow-sm h-12 flex flex-col justify-between">
              <div className="h-1.5 w-8 bg-slate-100 rounded"></div>
              <div className="h-3 w-12 bg-slate-200 rounded"></div>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-white rounded-md border border-slate-100 shadow-sm p-3">
          <div className="h-2 w-20 bg-slate-100 rounded mb-2"></div>
          <div className="space-y-1.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-6 bg-slate-50 rounded border border-slate-100"></div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'nfe',
    title: 'Emissor NFe',
    url: 'https://nfe.sistema.gov.br/emissao',
    icon: <FileText size={14} className="text-[#f59e0b]" />,
    content: (
      <div className="h-full bg-white p-4 flex flex-col gap-3">
        <div className="h-6 w-32 bg-amber-100 rounded flex items-center px-2 gap-1.5">
          <FileText size={12} className="text-amber-600" />
          <div className="h-2 w-16 bg-amber-200 rounded"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="h-2 w-16 bg-gray-200 rounded"></div>
            <div className="h-6 border border-gray-200 rounded"></div>
            <div className="h-6 border border-gray-200 rounded"></div>
          </div>
          <div className="bg-gray-50 rounded-md p-3 border border-gray-200 space-y-2">
            <div className="h-2 w-20 bg-gray-300 rounded mb-3"></div>
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <div className="h-1.5 w-12 bg-gray-200 rounded"></div>
              <div className="h-1.5 w-8 bg-gray-300 rounded"></div>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <div className="h-1.5 w-16 bg-gray-200 rounded"></div>
              <div className="h-1.5 w-10 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }
];

const profiles = [
  {
    id: 1,
    name: 'Allan Severo',
    status: 'Active',
    statusColor: 'text-green-500',
    avatar: 'https://i.pravatar.cc/150?u=allan',
    theme: 'bg-[#f0f2f5]'
  },
  {
    id: 2,
    name: 'Alice Xavier',
    status: 'Inativo',
    statusColor: 'text-gray-400',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    theme: 'bg-[#e9edef]'
  },
  {
    id: 3,
    name: 'Laura',
    status: 'Inativo',
    statusColor: 'text-gray-400',
    avatar: 'https://i.pravatar.cc/150?u=laura',
    theme: 'bg-[#f0f2f5]'
  },
  {
    id: 4,
    name: 'Vendas SP',
    status: 'Active',
    statusColor: 'text-green-500',
    avatar: 'https://i.pravatar.cc/150?u=vendas',
    theme: 'bg-[#e9edef]'
  },
];

const initialNotifProfiles = [
  { id: 1, name: 'Alice Xavier', meta: '1 ano • Plano Pro',        avatar: 'https://i.pravatar.cc/150?u=alice',   unreadCount: 0 },
  { id: 2, name: 'Allan Severo', meta: '2 anos • Plano Lite',      avatar: 'https://i.pravatar.cc/150?u=allan',   unreadCount: 0 },
  { id: 3, name: 'Suporte N1',   meta: 'Equipe • Compartilhado',   avatar: 'https://i.pravatar.cc/150?u=suporte', unreadCount: 0 },
];

export default function Features() {
  // ── State do card esquerdo (ciclo de perfis WhatsApp) ──
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % profiles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const activeProfile = profiles[activeIndex];

  // ── State do card direito (notificações em background) ──
  const [notifProfiles, setNotifProfiles] = useState(initialNotifProfiles);
  const [activeProfileId, setActiveProfileId] = useState(2);
  const activeProfileIdRef = useRef(activeProfileId);
  const notifProfilesRef  = useRef(notifProfiles);

  useEffect(() => { activeProfileIdRef.current = activeProfileId; }, [activeProfileId]);
  useEffect(() => { notifProfilesRef.current   = notifProfiles;   }, [notifProfiles]);

  useEffect(() => {
    let switchTimer;

    const runCycle = () => {
      const currentActive = activeProfileIdRef.current;
      const inactive = notifProfilesRef.current.filter(p => p.id !== currentActive);
      const target   = inactive[Math.floor(Math.random() * inactive.length)];

      // Dispara notificação
      setNotifProfiles(cur => cur.map(p =>
        p.id === target.id ? { ...p, unreadCount: Math.floor(Math.random() * 3) + 1 } : p
      ));

      // Após 2.5 s, muda perfil ativo e zera badge
      switchTimer = setTimeout(() => {
        setActiveProfileId(target.id);
        setNotifProfiles(cur => cur.map(p =>
          p.id === target.id ? { ...p, unreadCount: 0 } : p
        ));
      }, 2500);
    };

    const interval = setInterval(runCycle, 4500);
    const initial  = setTimeout(runCycle, 1000);

    return () => { clearInterval(interval); clearTimeout(initial); clearTimeout(switchTimer); };
  }, []);

  // ── State do card inferior (abas do navegador) ──
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTabIndex((prev) => (prev + 1) % tabsData.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const activeTab = tabsData[activeTabIndex];

  return (
    <section id="como-funciona" className="py-20 md:py-32 bg-white px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── Card Esquerdo (lg:col-span-7) ── */}
        <div className="lg:col-span-7 bg-[#F9F9F8] rounded-[32px] pl-10 pt-10 pb-10 md:pl-12 md:pt-12 md:pb-12 overflow-hidden relative min-h-[520px]">

          {/* Grid interno: texto à esquerda, mockup à direita */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">

            {/* Coluna esquerda: título + post-it */}
            <div className="flex flex-col justify-between">
              {/* Header */}
              <div>
                <h3 className="text-2xl font-headings font-bold text-[#151719] mb-4 leading-tight">
                  Múltiplos perfis, <br />
                  <span className="text-[#066dfe]">uma única tela.</span>
                </h3>
                <p className="text-[#646a70] text-sm leading-relaxed">
                  Esqueça a bagunça de usar vários navegadores ou guias anônimas. Centralize todos os seus números e gerencie seus atendimentos de forma unificada e ágil.
                </p>
              </div>

              {/* Post-it */}
              <div className="relative mt-8">
                <div className="absolute -top-4 -left-2 z-10 bg-red-400 text-white p-2 rounded-full shadow-md">
                  <Pin size={18} className="transform -rotate-45" />
                </div>
                <div className="bg-[#fbf7ee] p-6 rounded-sm shadow-xl transform -rotate-2 relative">
                  <p className="text-base font-medium italic text-gray-800 mb-5 font-serif leading-snug">
                    "Dei adeus à confusão de múltiplos navegadores abertos. Agora eu controlo todos os clientes em uma tela só."
                  </p>
                  <div>
                    <p className="font-semibold text-gray-700 text-sm">Carlos Mendes</p>
                    <p className="text-xs text-gray-500">Gestor de Atendimento</p>
                  </div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-[#e5dfd3] to-transparent rounded-tl-sm border-t border-l border-[#e5dfd3] transform translate-y-[1px] translate-x-[1px]"></div>
                </div>
              </div>
            </div>

            {/* Coluna direita: Mockup de Navegador/App */}
            <div className="relative">
            <div className="bg-white rounded-l-xl shadow-2xl border border-gray-200 h-full min-h-[400px] flex overflow-hidden">

              {/* BARRA LATERAL */}
              <div className="w-[240px] bg-white border-r border-gray-200 flex flex-col z-20 shrink-0">
                {/* Header da Sidebar */}
                <div className="h-14 bg-gray-50 border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
                  <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    <User size={20} className="text-gray-400 mt-1.5" />
                  </div>
                  <div className="flex space-x-3 text-gray-500">
                    <MessageSquare size={16} />
                    <MoreVertical size={16} />
                  </div>
                </div>

                {/* Lista de Perfis */}
                <div className="flex-1 overflow-y-auto py-2">
                  {profiles.map((profile, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <div key={profile.id} className="px-2 py-0.5 relative">
                        {isActive && (
                          <motion.div
                            layoutId="active-bg"
                            className="absolute inset-0 bg-[#f0f4f8] rounded-lg mx-2 z-0 border border-blue-100"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          />
                        )}
                        <div className="relative z-10 flex items-center p-2 rounded-lg cursor-default">
                          <div className="relative shrink-0">
                            <img
                              src={profile.avatar}
                              alt={profile.name}
                              className="w-9 h-9 rounded-full border border-gray-200"
                            />
                            {profile.status === 'Active' && (
                              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                            )}
                          </div>
                          <div className="ml-3 flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`font-medium text-xs truncate ${isActive ? 'text-blue-900' : 'text-gray-800'}`}>
                                {profile.name}
                              </span>
                              {isActive && (
                                <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></div>
                              )}
                            </div>
                            <span className={`text-[10px] ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                              {profile.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Botão Adicionar Perfil */}
                <div className="p-3 border-t border-gray-100 bg-white">
                  <button className="flex items-center justify-center w-full py-2 px-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                    <Plus size={14} className="mr-1.5" />
                    Adicionar perfil
                  </button>
                </div>
              </div>

              {/* ÁREA PRINCIPAL (Fake WhatsApp) */}
              <div className={`flex-1 relative transition-colors duration-500 ${activeProfile.theme}`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProfile.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col"
                  >
                    {/* Header Fake */}
                    <div className="h-14 bg-[#f0f2f5] border-b border-gray-300 flex items-center px-4 justify-between shrink-0">
                      <div className="flex items-center">
                        <img src={activeProfile.avatar} alt="Active Avatar" className="w-9 h-9 rounded-full" />
                        <div className="ml-3">
                          <h2 className="text-gray-800 font-medium text-sm">{activeProfile.name}</h2>
                          <p className="text-[10px] text-gray-500">Conectado e sincronizado</p>
                        </div>
                      </div>
                      <div className="flex space-x-3 text-gray-500">
                        <Search size={16} />
                        <MoreVertical size={16} />
                      </div>
                    </div>

                    {/* Conteúdo Central Fake */}
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#f0f2f5]">
                      <div className="w-28 h-28 mb-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <MessageSquare size={40} className="text-[#d1d7db]" strokeWidth={1} />
                      </div>
                      <h2 className="text-lg font-light text-[#41525d] mb-2">WhatsApp para Web</h2>
                      <p className="text-xs text-[#8696a0] max-w-[240px] mb-5">
                        Envie e receba mensagens sem precisar manter seu celular conectado.
                      </p>
                      <div className="flex items-center text-[10px] text-[#8696a0]">
                        <Lock size={10} className="mr-1" />
                        Protegido com criptografia de ponta a ponta
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Brilho de fundo */}
            <div className="absolute -inset-4 bg-blue-500/5 blur-xl -z-10 rounded-3xl"></div>
            </div>{/* fim coluna direita */}

          </div>{/* fim grid interno */}

        </div>

        {/* ── Card Direito (lg:col-span-5) ── */}
        <div className="lg:col-span-5 bg-[#F9F9F8] rounded-[32px] p-10 md:p-12 overflow-hidden flex flex-col relative min-h-[520px]">

          {/* Header */}
          <div className="mb-8">
            <h3 className="text-2xl font-headings font-bold text-[#151719] mb-4 leading-tight">
              Notificações em Background
            </h3>
            <p className="text-[#646a70] text-sm leading-relaxed">
              Saiba instantaneamente quando qualquer perfil recebe uma nova mensagem no WhatsApp, mesmo que a sessão esteja inativa. Nunca deixe um cliente esperando por falta de aviso.
            </p>
          </div>

          {/* Lista de Perfis com Animação */}
          <div className="space-y-4 flex-1">
            {notifProfiles.map((profile) => {
              const isActive = profile.id === activeProfileId;
              const hasUnread = profile.unreadCount > 0;
              const isDimmed = !isActive && !hasUnread;

              return (
                <motion.div
                  key={profile.id}
                  layout
                  className={`flex items-center p-4 bg-white rounded-2xl transition-all duration-500 relative ${
                    isActive ? 'shadow-md border border-gray-100' : 'shadow-sm border border-gray-50'
                  } ${
                    isDimmed ? 'opacity-40 grayscale-[30%] scale-[0.98]' : 'opacity-100'
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>

                  {/* Textos */}
                  <div className="ml-4 flex-1 min-w-0">
                    <h3 className="text-[15px] font-bold text-gray-900 truncate">{profile.name}</h3>
                    <p className="text-[13px] text-gray-400 font-medium mt-0.5">{profile.meta}</p>
                  </div>

                  {/* Ícone/Badge */}
                  <div className="ml-3 flex items-center justify-center min-w-[32px] h-8 shrink-0">
                    <AnimatePresence mode="wait">
                      {isActive ? (
                        <motion.div
                          key="active-icon"
                          initial={{ opacity: 0, scale: 0, rotate: -90 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{ type: 'spring', bounce: 0.5 }}
                          className="text-[#e25d48]"
                        >
                          <RefreshCcw size={18} strokeWidth={2.5} />
                        </motion.div>
                      ) : hasUnread ? (
                        <motion.div
                          key="notification-badge"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="relative flex items-center justify-center"
                        >
                          {/* Pulse 1 */}
                          <motion.div
                            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute inset-0 bg-[#25D366] rounded-full"
                          />
                          {/* Pulse 2 */}
                          <motion.div
                            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                            transition={{ duration: 1.5, delay: 0.75, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute inset-0 bg-[#25D366] rounded-full"
                          />
                          {/* Badge */}
                          <div className="relative z-10 bg-[#25D366] text-white text-[11px] font-bold h-5 min-w-[20px] px-1.5 rounded-full flex items-center justify-center shadow-sm">
                            {profile.unreadCount}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* ── Card Inferior Full-Width (lg:col-span-12) ── */}
        <div className="lg:col-span-12 bg-[#F9F9F8] rounded-[32px] overflow-hidden">

          {/* Texto com padding interno */}
          <div className="px-10 pt-10 md:px-12 md:pt-12 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Título e descrição */}
              <div className="lg:col-span-7">
                <h3 className="text-2xl font-headings font-bold text-[#151719] mb-4 leading-tight">
                  Navegação ilimitada em um único ambiente
                </h3>
                <p className="text-[#646a70] text-sm leading-relaxed">
                  Acesse WhatsApp, sistemas de NFe, CRMs e qualquer outro site de forma nativa e isolada para cada perfil. Sem outros navegadores, sem abas anônimas.
                </p>
              </div>
              {/* Bullets */}
              <div className="lg:col-span-5 pt-1">
                <ul className="space-y-3">
                  {['Abas 100% isoladas por sessão', 'Navegação fluida como no Chrome', 'Trabalhe sem trocar de janela'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm font-medium text-[#272a2e]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#066dfe] mr-3 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Animação — margem esquerda alinhada ao texto, sangra direita e inferior */}
          <div className="ml-10 md:ml-12 relative bg-white border-t border-gray-100 flex flex-col overflow-hidden h-[340px]">

            {/* Barra do Navegador */}
            <div className="bg-[#dee1e6] flex flex-col select-none">

              {/* Abas */}
              <div className="flex items-end px-2 pt-2 gap-1 overflow-hidden">
                {tabsData.map((tab, index) => {
                  const isActive = index === activeTabIndex;
                  return (
                    <div
                      key={tab.id}
                      onClick={() => setActiveTabIndex(index)}
                      className={`relative flex items-center px-3 py-1.5 max-w-[160px] flex-1 rounded-t-lg transition-all duration-200 cursor-pointer ${
                        isActive ? 'bg-white text-gray-800' : 'bg-transparent text-gray-600 hover:bg-[#d0d3d8]'
                      }`}
                    >
                      {isActive && (
                        <>
                          <div className="absolute -left-2 bottom-0 w-2 h-2 bg-transparent rounded-br-[8px] shadow-[4px_4px_0_4px_white]"></div>
                          <div className="absolute -right-2 bottom-0 w-2 h-2 bg-transparent rounded-bl-[8px] shadow-[-4px_4px_0_4px_white]"></div>
                        </>
                      )}
                      <div className="mr-1.5 flex-shrink-0">{tab.icon}</div>
                      <span className="text-[11px] font-medium truncate flex-1">{tab.title}</span>
                      {!isActive && index !== activeTabIndex - 1 && index !== tabsData.length - 1 && (
                        <div className="absolute right-0 top-2 bottom-2 w-px bg-gray-400"></div>
                      )}
                    </div>
                  );
                })}
                <div className="h-6 w-6 ml-1 rounded-full flex items-center justify-center hover:bg-[#d0d3d8] transition-colors cursor-pointer text-gray-600">
                  <Plus size={14} />
                </div>
              </div>

              {/* Barra de URL */}
              <div className="bg-white px-3 py-1.5 flex items-center gap-2 border-b border-gray-200">
                <div className="flex gap-0.5 text-gray-400">
                  <div className="p-1 rounded-full hover:bg-gray-100"><ArrowLeft size={14} /></div>
                  <div className="p-1 rounded-full hover:bg-gray-100"><ArrowRight size={14} /></div>
                  <div className="p-1 rounded-full hover:bg-gray-100"><RotateCw size={14} /></div>
                </div>
                <div className="flex-1 bg-[#f1f3f4] rounded-full h-6 flex items-center px-3">
                  <Lock size={10} className="text-gray-400 mr-2 flex-shrink-0" />
                  <div className="overflow-hidden flex-1 relative h-full flex items-center">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={activeTab.url}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-[11px] text-gray-700 truncate absolute w-full"
                      >
                        {activeTab.url}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Corpo: sidebar + conteúdo */}
            <div className="flex flex-1 bg-white overflow-hidden">

              {/* Sidebar fixa */}
              <div className="w-44 bg-[#f8f9fa] border-r border-gray-200 flex flex-col flex-shrink-0">
                <div className="p-2 space-y-1.5">
                  <div className="flex items-center p-2 bg-white rounded-lg shadow-sm border border-blue-100 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500"></div>
                    <div className="relative">
                      <img src="https://i.pravatar.cc/150?u=allan" alt="Allan Severo" className="w-8 h-8 rounded-full object-cover" />
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border border-white"></div>
                    </div>
                    <div className="ml-2">
                      <h3 className="text-[11px] font-semibold text-gray-900 leading-tight">Allan Severo</h3>
                      <p className="text-[9px] text-gray-500">Sessão Ativa</p>
                    </div>
                  </div>
                  <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 opacity-60">
                    <img src="https://i.pravatar.cc/150?u=alice" alt="Alice Xavier" className="w-8 h-8 rounded-full object-cover grayscale" />
                    <div className="ml-2">
                      <h3 className="text-[11px] font-medium text-gray-900 leading-tight">Alice Xavier</h3>
                      <p className="text-[9px] text-gray-500">Inativo</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Área de conteúdo das abas */}
              <div className="flex-1 relative overflow-hidden bg-gray-50">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    {activeTab.content}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
