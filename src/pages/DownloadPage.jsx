import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowLeft, Download, Check, Shield, UserPlus, MonitorDown, Apple } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

/* ─── Utilitário de detecção de SO ─────────────────────────── */
function detectOS() {
  const ua = navigator.userAgent || '';
  if (/Mac|iPhone|iPad|iPod/.test(ua) && !/Windows/.test(ua)) return 'mac';
  return 'windows';
}

/* ─── Configuração do GitHub Releases ──────────────────────── */
// Caso precise alterar o repositório ou o proprietário, basta mudar aqui:
const GITHUB_REPO_CONFIG = {
  owner: 'grupoteaser',
  repo: 'assistencialize',
};

// URLs de fallback caso a chamada da API do GitHub falhe ou atinja limite de requisições
const FALLBACK_DOWNLOAD_URLS = {
  windows: '/release/Assistencialize Setup 1.0.3.exe',
  mac:     'https://github.com/grupoteaser/assistencialize/releases/latest',
};
import imgRemota from '../../assets/6546510.png';
import imgPresencial from '../../assets/25465015.png';
import imgClinica from '../../assets/123651056.png';

/* ─── Dados ─────────────────────────────────────────────────── */
const profiles = [
  { id: 'remota',     label: 'Secretária Remota',    image: imgRemota },
  { id: 'presencial', label: 'Secretária Presencial', image: imgPresencial },
  { id: 'clinica',    label: 'Clínica / Suporte',     image: imgClinica },
];

const installStepsWindows = [
  {
    icon: Shield,
    title: 'Aceite o alerta do Windows',
    desc: 'Ao abrir o instalador, o Windows exibirá um aviso de segurança. Clique em "Executar assim mesmo" para continuar a instalação.',
    tag: 'Alerta de segurança',
    tagColor: 'bg-amber-100 text-amber-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-[12px] font-bold text-[#151719] mb-0.5">Windows protegeu seu computador</p>
            <p className="text-[11px] text-[#646a70] leading-snug">O Windows SmartScreen impediu a inicialização de um aplicativo não reconhecido.</p>
            <div className="flex gap-2 mt-3">
              <button className="px-3 py-1.5 bg-[#066dfe] text-white text-[11px] font-semibold rounded-md">Executar assim mesmo</button>
              <button className="px-3 py-1.5 bg-[#e4e7e9] text-[#272a2e] text-[11px] font-semibold rounded-md">Não executar</button>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: MonitorDown,
    title: 'Instale o Assistencialize',
    desc: 'Siga o assistente de instalação. Clique em "Avançar" em cada etapa e depois em "Instalar". O processo leva menos de 1 minuto.',
    tag: 'Instalação',
    tagColor: 'bg-blue-100 text-blue-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-md bg-[#066dfe] flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">A</span>
          </div>
          <span className="text-[12px] font-bold text-[#151719]">Instalador do Assistencialize</span>
        </div>
        <div className="space-y-1.5 mb-3">
          <div className="h-2 bg-[#e4e7e9] rounded-full overflow-hidden">
            <div className="h-full bg-[#066dfe] rounded-full" style={{ width: '75%' }} />
          </div>
          <p className="text-[10px] text-[#898d91]">Instalando… 75%</p>
        </div>
        <div className="flex justify-end gap-2">
          <button className="px-3 py-1.5 bg-[#e4e7e9] text-[#898d91] text-[11px] font-semibold rounded-md">Cancelar</button>
          <button className="px-3 py-1.5 bg-[#066dfe] text-white text-[11px] font-semibold rounded-md">Instalar</button>
        </div>
      </div>
    ),
  },
  {
    icon: UserPlus,
    title: 'Crie sua conta',
    desc: 'Após a instalação, o Assistencialize abrirá automaticamente. Crie sua conta com o e-mail que você cadastrou e comece a usar.',
    tag: 'Cadastro',
    tagColor: 'bg-green-100 text-green-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <p className="text-[11px] font-bold text-[#151719] mb-2">Criar conta</p>
        <div className="space-y-2">
          <div className="h-7 bg-white border border-[#e4e7e9] rounded-md flex items-center px-2.5">
            <span className="text-[10px] text-[#adb5bd]">seu@email.com</span>
          </div>
          <div className="h-7 bg-white border border-[#e4e7e9] rounded-md flex items-center px-2.5">
            <span className="text-[10px] text-[#adb5bd]">Senha</span>
          </div>
          <button className="w-full h-7 bg-[#066dfe] rounded-md text-white text-[11px] font-semibold">Entrar →</button>
        </div>
      </div>
    ),
  },
];

const installStepsMac = [
  {
    icon: Shield,
    title: 'Abra o arquivo .dmg',
    desc: 'Após o download, abra o arquivo .dmg. Uma janela aparecerá pedindo para arrastar o Assistencialize para a pasta Aplicativos.',
    tag: 'Instalação',
    tagColor: 'bg-blue-100 text-blue-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <div className="flex items-center justify-center gap-6 py-2">
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl bg-[#066dfe] flex items-center justify-center shadow-sm">
              <span className="text-white text-lg font-bold">A</span>
            </div>
            <span className="text-[10px] text-[#646a70]">Assistencialize</span>
          </div>
          <span className="text-2xl text-[#646a70]">→</span>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-xl bg-[#e4e7e9] flex items-center justify-center shadow-sm">
              <span className="text-2xl">📁</span>
            </div>
            <span className="text-[10px] text-[#646a70]">Aplicativos</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Shield,
    title: 'Libere no Gatekeeper',
    desc: 'No Mac, vá em Ajustes > Privacidade e Segurança e clique em "Abrir assim mesmo" para liberar o Assistencialize.',
    tag: 'Segurança',
    tagColor: 'bg-amber-100 text-amber-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-[12px] font-bold text-[#151719] mb-0.5">"Assistencialize" foi bloqueado</p>
            <p className="text-[11px] text-[#646a70] leading-snug">O macOS não conseguiu verificar o desenvolvedor deste app.</p>
            <div className="flex gap-2 mt-3">
              <button className="px-3 py-1.5 bg-[#066dfe] text-white text-[11px] font-semibold rounded-md">Abrir assim mesmo</button>
              <button className="px-3 py-1.5 bg-[#e4e7e9] text-[#272a2e] text-[11px] font-semibold rounded-md">Cancelar</button>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: UserPlus,
    title: 'Crie sua conta',
    desc: 'Após a instalação, o Assistencialize abrirá automaticamente. Crie sua conta com o e-mail que você cadastrou e comece a usar.',
    tag: 'Cadastro',
    tagColor: 'bg-green-100 text-green-700',
    visual: (
      <div className="bg-[#f0f4f8] border border-[#d8dee4] rounded-xl p-4 text-left shadow-sm">
        <p className="text-[11px] font-bold text-[#151719] mb-2">Criar conta</p>
        <div className="space-y-2">
          <div className="h-7 bg-white border border-[#e4e7e9] rounded-md flex items-center px-2.5">
            <span className="text-[10px] text-[#adb5bd]">seu@email.com</span>
          </div>
          <div className="h-7 bg-white border border-[#e4e7e9] rounded-md flex items-center px-2.5">
            <span className="text-[10px] text-[#adb5bd]">Senha</span>
          </div>
          <button className="w-full h-7 bg-[#066dfe] rounded-md text-white text-[11px] font-semibold">Entrar →</button>
        </div>
      </div>
    ),
  },
];

/* ─── Animação de Check SVG ─────────────────────────────────── */
function AnimatedCheck() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
      className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto shadow-[0_8px_32px_rgba(34,197,94,0.35)]"
    >
      <motion.svg
        viewBox="0 0 52 52"
        className="w-12 h-12"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
      >
        <motion.path
          d="M14 27 L23 36 L38 19"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
        />
      </motion.svg>
    </motion.div>
  );
}

/* ─── Step 3: Sucesso + Instruções ──────────────────────────── */
function StepSuccess({ profileId }) {
  const profileLabel = profiles.find(p => p.id === profileId)?.label || '';
  const [activeStep, setActiveStep] = useState(0);
  const confettiFired = useRef(false);
  const os = useMemo(() => detectOS(), []);
  const installSteps = os === 'mac' ? installStepsMac : installStepsWindows;
  
  // URLs dinâmicas dos instaladores buscadas diretamente da API do GitHub
  const [downloadUrls, setDownloadUrls] = useState(FALLBACK_DOWNLOAD_URLS);
  const [isFetchingUrl, setIsFetchingUrl] = useState(true);

  useEffect(() => {
    async function fetchLatestRelease() {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO_CONFIG.owner}/${GITHUB_REPO_CONFIG.repo}/releases/latest`
        );
        if (!response.ok) throw new Error('Falha ao consultar API do GitHub');
        const data = await response.json();
        
        let exeUrl = '';
        let dmgUrl = '';
        
        if (data.assets && Array.isArray(data.assets)) {
          data.assets.forEach(asset => {
            const name = asset.name.toLowerCase();
            if (name.endsWith('.exe')) {
              exeUrl = asset.browser_download_url;
            } else if (name.endsWith('.dmg')) {
              dmgUrl = asset.browser_download_url;
            }
          });
        }
        
        setDownloadUrls({
          windows: exeUrl || FALLBACK_DOWNLOAD_URLS.windows,
          mac: dmgUrl || FALLBACK_DOWNLOAD_URLS.mac,
        });
      } catch (err) {
        console.warn('Usando URLs de download de fallback:', err);
      } finally {
        setIsFetchingUrl(false);
      }
    }
    fetchLatestRelease();
  }, []);

  const downloadUrl = downloadUrls[os];
  const osLabel = os === 'mac' ? 'macOS (.dmg)' : 'Windows 10 / 11 · 64-bit';

  useEffect(() => {
    if (confettiFired.current) return;
    confettiFired.current = true;

    const fire = (particleRatio, opts) =>
      confetti({
        origin: { y: 0.5 },
        ...opts,
        particleCount: Math.floor(300 * particleRatio),
      });

    setTimeout(() => {
      fire(0.25, { spread: 26, startVelocity: 55, colors: ['#066dfe', '#22c55e', '#f59e0b'] });
      fire(0.2,  { spread: 60,  colors: ['#066dfe', '#a855f7'] });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ['#22c55e', '#f59e0b', '#ef4444'] });
      fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1,  { spread: 120, startVelocity: 45 });
    }, 400);
  }, []);

  return (
    <>
      <ProgressBar pct={100} />
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-14">

        {/* Check + título */}
        <div className="text-center mb-10">
          <AnimatedCheck />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h1 className="text-3xl md:text-4xl font-headings font-bold text-[#151719] mt-6 mb-2">
              Tudo certo, {profileLabel}! 🎉
            </h1>
            <p className="text-[#646a70] text-base max-w-md mx-auto leading-relaxed">
              Seus dados foram recebidos. Agora siga os passos abaixo para instalar e começar a usar o Assistencialize.
            </p>
          </motion.div>

          {/* Botão de Download com detecção de SO */}
          <motion.a
            href={downloadUrl}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="inline-flex items-center gap-2 mt-6 px-8 py-3.5 bg-[#066dfe] text-white font-semibold rounded-full shadow-[0_4px_16px_rgba(6,109,254,0.3)] hover:bg-[#0e74e7] hover:scale-[1.03] transition-all duration-200 text-base"
          >
            {os === 'mac' ? <Apple size={18} /> : <Download size={18} />}
            Baixar para {os === 'mac' ? 'Mac' : 'Windows'}
          </motion.a>
          <p className="text-[11px] text-[#adb5bd] mt-2">{osLabel}</p>
        </div>

        {/* Instrução de passos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="w-full max-w-3xl"
        >
          <p className="text-center text-sm font-semibold text-[#898d91] uppercase tracking-wider mb-6">
            Siga estes 3 passos para instalar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {installSteps.map((step, i) => {
              const Icon = step.icon;
              const isActive = activeStep === i;
              return (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`flex flex-col text-left rounded-2xl border-2 p-5 transition-all duration-200 focus:outline-none ${
                    isActive
                      ? 'border-[#066dfe] bg-white shadow-[0_4px_20px_rgba(6,109,254,0.1)] scale-[1.02]'
                      : 'border-[#e4e7e9] bg-white hover:border-[#066dfe]/40 hover:shadow-md'
                  }`}
                >
                  {/* Número + badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isActive ? 'bg-[#066dfe] text-white' : 'bg-[#f0f4f8] text-[#898d91]'}`}>
                      {i + 1}
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${step.tagColor}`}>
                      {step.tag}
                    </span>
                  </div>

                  {/* Visual mockup */}
                  <div className="mb-4">
                    {step.visual}
                  </div>

                  {/* Texto */}
                  <h3 className={`font-headings font-bold text-[14px] mb-1.5 ${isActive ? 'text-[#066dfe]' : 'text-[#151719]'}`}>
                    {step.title}
                  </h3>
                  <p className="text-[12px] text-[#646a70] leading-relaxed">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Barra de progresso dos passos */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {installSteps.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === activeStep ? 'w-6 h-2 bg-[#066dfe]' : 'w-2 h-2 bg-[#e4e7e9] hover:bg-[#b0bec5]'
                }`}
              />
            ))}
          </div>

          <p className="text-center text-xs text-[#adb5bd] mt-6">
            Dúvidas? Entre em contato: <a href="https://wa.me/5551993527271?text=Oi%2C%20tenho%20d%C3%BAvida%20sobre%20o%20Assistencialize.%20Poderia%20me%20ajudar%3F" target="_blank" rel="noopener noreferrer" className="text-[#066dfe] hover:underline">(51) 9 9352-7271</a>
          </p>
        </motion.div>
      </main>
    </>
  );
}

/* ─── Header ────────────────────────────────────────────────── */
function PageHeader() {
  return (
    <header className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-[#e4e7e9]">
      <a href="/" className="flex items-center gap-2 text-[#151719] font-headings font-bold text-base hover:opacity-80 transition-opacity">
        <img
          src="/images/assistencialize-logo-original.png"
          alt="Assistencialize"
          className="w-8 h-8 object-contain rounded-lg"
        />
        Assistencialize
      </a>
      <a
        href="https://wa.me/5551993527271?text=Oi%2C%20tenho%20d%C3%BAvida%20sobre%20o%20Assistencialize.%20Poderia%20me%20ajudar%3F"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs text-[#066dfe] border border-[#066dfe]/30 hover:bg-[#066dfe]/5 hover:scale-[1.03] transition-all duration-200"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="#066dfe" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        (51) 9 9352-7271
      </a>
    </header>
  );
}

/* ─── Progress Bar ──────────────────────────────────────────── */
function ProgressBar({ pct }) {
  return (
    <div className="flex justify-center mt-5 px-6">
      <div className="w-full max-w-lg h-1.5 bg-[#e4e7e9] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#066dfe] rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ─── Step 1: Perfil ────────────────────────────────────────── */
function StepProfile({ onSelect }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
    setTimeout(() => onSelect(id), 320);
  };

  return (
    <>
      <ProgressBar pct={33} />
      <main className="flex-1 flex flex-col items-center px-6 pt-8 pb-10">
        <div className="text-center mb-8 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-headings font-bold text-[#151719] leading-tight mb-3">
            Vamos criar a experiência ideal<br className="hidden md:block" /> para você.
          </h1>
          <p className="text-[#898d91] text-base leading-relaxed">
            Mostraremos exatamente como o Assistencialize se encaixa<br className="hidden md:block" /> para um perfil como o seu.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
          {profiles.map((profile) => {
            const isSelected = selected === profile.id;
            return (
              <button
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                className={`relative flex flex-col text-left rounded-xl border-2 overflow-hidden focus:outline-none transition-all duration-200 ${
                  isSelected
                    ? 'border-[#066dfe] shadow-[0_0_0_4px_rgba(6,109,254,0.12)] scale-[1.02]'
                    : 'border-[#e4e7e9] hover:border-[#066dfe]/50 hover:shadow-lg hover:scale-[1.01]'
                }`}
                style={{ backgroundColor: '#FBF6ED' }}
              >
                <div className="px-5 py-4" style={{ backgroundColor: '#FBF6ED' }}>
                  <h3 className={`font-headings font-semibold text-[15px] transition-colors ${isSelected ? 'text-[#066dfe]' : 'text-[#272a2e]'}`}>
                    {profile.label}
                  </h3>
                </div>
                <div className="w-full flex-1 overflow-hidden" style={{ minHeight: '280px', backgroundColor: '#FBF6ED' }}>
                  <img src={profile.image} alt={profile.label} className="w-full h-full object-cover object-bottom" draggable={false} />
                </div>
                {isSelected && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#066dfe]" />}
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
}

/* ─── Step 2: Formulário ────────────────────────────────────── */
function StepForm({ profileId, onBack, onSubmit }) {
  const profileLabel = profiles.find(p => p.id === profileId)?.label || '';
  const [form, setForm] = useState({ nome: '', sobrenome: '', email: '', contato: '', perfis: '' });
  const [loading, setLoading] = useState(false);

  const handle = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const isValid = Object.values(form).every(Boolean);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onSubmit(); }, 1600);
  };

  const inputBase = 'w-full bg-[#f4f5f7] border border-[#e4e7e9] rounded-lg px-4 py-3 text-[14px] text-[#151719] placeholder-[#adb5bd] focus:outline-none focus:border-[#066dfe] focus:ring-2 focus:ring-[#066dfe]/15 transition-all';

  return (
    <>
      <ProgressBar pct={66} />
      <main className="flex-1 flex flex-col items-center px-6 pt-8 pb-12">
        <div className="text-center mb-8 max-w-xl">
          <h1 className="text-4xl md:text-[42px] font-headings font-bold text-[#151719] leading-tight mb-3">
            Conte-nos um pouco<br className="hidden md:block" /> sobre você.
          </h1>
          <p className="text-[#898d91] text-base leading-relaxed">
            Compartilhe alguns detalhes e prepararemos o Assistencialize<br className="hidden md:block" /> para o perfil <strong className="text-[#272a2e]">{profileLabel}</strong>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input className={inputBase} placeholder="Primeiro nome" value={form.nome} onChange={handle('nome')} required />
            <input className={inputBase} placeholder="Sobrenome" value={form.sobrenome} onChange={handle('sobrenome')} required />
          </div>
          <input className={inputBase} type="email" placeholder="seu@email.com" value={form.email} onChange={handle('email')} required />
          <div className="flex gap-2">
            <div className="flex items-center bg-[#f4f5f7] border border-[#e4e7e9] rounded-lg px-3 text-sm text-[#272a2e] font-medium shrink-0 gap-1 select-none">
              🇧🇷 +55
            </div>
            <input className={`${inputBase} flex-1`} type="tel" placeholder="(11) 9 9999-9999" value={form.contato} onChange={handle('contato')} required />
          </div>
          <select className={`${inputBase} appearance-none cursor-pointer`} value={form.perfis} onChange={handle('perfis')} required>
            <option value="" disabled>Quantos perfis de clientes você precisa?</option>
            <option value="1">1 perfil</option>
            <option value="2-5">2 a 5 perfis</option>
            <option value="6-10">6 a 10 perfis</option>
            <option value="11+">Mais de 10 perfis</option>
          </select>

          <p className="text-[11px] text-[#adb5bd] text-center leading-relaxed pt-1">
            Ao enviar, você concorda com nossa{' '}
            <a href="#" className="text-[#066dfe] underline hover:opacity-80">política de privacidade</a>.
          </p>

          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-3.5 rounded-xl font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 ${
              isValid && !loading
                ? 'bg-[#066dfe] text-white hover:bg-[#0e74e7] hover:scale-[1.01] shadow-[0_4px_14px_rgba(6,109,254,0.25)]'
                : 'bg-[#e4e7e9] text-[#adb5bd] cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Enviando…
              </>
            ) : (
              <>
                <Download size={16} />
                Enviar e Baixar
              </>
            )}
          </button>

          <button type="button" onClick={onBack} className="flex items-center gap-1.5 text-sm text-[#898d91] hover:text-[#272a2e] transition-colors mx-auto pt-1">
            <ArrowLeft size={14} />
            Anterior
          </button>
        </form>
      </main>
    </>
  );
}

/* ─── Componente principal ──────────────────────────────────── */
export default function DownloadPage() {
  const [step, setStep] = useState(1);
  const [profileId, setProfileId] = useState(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans">
      <PageHeader />
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" className="flex flex-col flex-1"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}>
            <StepProfile onSelect={(id) => { setProfileId(id); setStep(2); }} />
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="step2" className="flex flex-col flex-1"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}>
            <StepForm profileId={profileId} onBack={() => setStep(1)} onSubmit={() => setStep(3)} />
          </motion.div>
        )}
        {step === 3 && (
          <motion.div key="step3" className="flex flex-col flex-1"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}>
            <StepSuccess profileId={profileId} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
