import React, { useState, useEffect } from 'react';

// 3 Chrome icons on each side = 6 total
const TOTAL = 6;
// indices: 0,1,2 = left side | 3,4,5 = right side

export default function AppEliminationAnimation() {
  const [visible,   setVisible]   = useState(Array(TOTAL).fill(false));
  const [shaking,   setShaking]   = useState(false);
  const [xVisible,  setXVisible]  = useState(false);
  const [deleted,   setDeleted]   = useState(Array(TOTAL).fill(false));
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    let timers = [];

    const runCycle = () => {
      setVisible(Array(TOTAL).fill(false));
      setShaking(false);
      setXVisible(false);
      setDeleted(Array(TOTAL).fill(false));
      setShowLabel(false);

      // Appear: inside-out order — 2,3 first, then 1,4, then 0,5
      const APPEAR_ORDER = [2, 3, 1, 4, 0, 5];
      APPEAR_ORDER.forEach((idx, step) => {
        timers.push(setTimeout(() => {
          setVisible(prev => { const n = [...prev]; n[idx] = true; return n; });
        }, 300 + step * 140));
      });

      const allShown = 300 + TOTAL * 140 + 500;

      // Jiggle + X badges
      timers.push(setTimeout(() => {
        setShaking(true);
        setXVisible(true);
      }, allShown));

      // Delete: outside-in — 0,5 first, then 1,4, then 2,3
      const deleteStart = allShown + 2000;
      const DELETE_ORDER = [0, 5, 1, 4, 2, 3];
      DELETE_ORDER.forEach((idx, step) => {
        timers.push(setTimeout(() => {
          setDeleted(prev => { const n = [...prev]; n[idx] = true; return n; });
        }, deleteStart + step * 160));
      });

      const allGone = deleteStart + TOTAL * 160 + 300;

      timers.push(setTimeout(() => {
        setShaking(false);
        setXVisible(false);
        setShowLabel(true);
      }, allGone));

      timers.push(setTimeout(() => {
        setShowLabel(false);
        timers.push(setTimeout(runCycle, 500));
      }, allGone + 2400));
    };

    runCycle();
    return () => timers.forEach(clearTimeout);
  }, []);

  const ChromeCard = ({ idx }) => {
    const isVisible = visible[idx];
    const isDeleted = deleted[idx];
    const isShaking = shaking && !isDeleted;

    return (
      <div
        className="transition-all duration-500 ease-out flex-shrink-0 w-[55px] sm:w-[70px] md:w-[90px] lg:w-[110px] h-[55px] sm:h-[70px] md:h-[90px] lg:h-[110px]"
        style={{
          opacity:   isVisible && !isDeleted ? 1 : 0,
          transform: isDeleted ? 'scale(0)' : 'scale(1)',
          transitionProperty: 'opacity, transform',
        }}
      >
        <div
          className="w-full h-full bg-white rounded-[10px] md:rounded-2xl flex items-center justify-center relative"
          style={{
            boxShadow: '0 8px 16px -4px rgba(0,0,0,0.12)',
            animation: isShaking ? 'jiggle 0.25s ease-in-out infinite' : 'none',
          }}
        >
          <img
            src="/images/chrome-icon.png"
            alt="Chrome"
            className="object-contain w-[35px] sm:w-[45px] md:w-[60px] lg:w-[70px] h-[35px] sm:h-[45px] md:h-[60px] lg:h-[70px]"
          />

          {/* Red X badge — top-left */}
          <div
            className="absolute -top-1.5 -left-1.5 md:-top-2 md:-left-2 w-4 h-4 md:w-6 md:h-6 bg-red-500 rounded-full flex items-center justify-center shadow-md"
            style={{
              transition: 'opacity 0.2s, transform 0.2s',
              opacity:   xVisible && !isDeleted ? 1 : 0,
              transform: xVisible && !isDeleted ? 'scale(1)' : 'scale(0)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-[10px] h-[10px] md:w-[13px] md:h-[13px]" stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes jiggle {
          0%   { transform: rotate(-4deg); }
          25%  { transform: rotate(4deg); }
          50%  { transform: rotate(-4deg); }
          75%  { transform: rotate(4deg); }
          100% { transform: rotate(-4deg); }
        }
      `}</style>

      <div className="flex flex-col items-center gap-3 md:gap-5 my-8 select-none w-full overflow-hidden">
        {/* Horizontal row */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 lg:gap-5 w-full max-w-full px-2">
          {/* Left: 3 Chrome icons */}
          {[0, 1, 2].map(idx => <ChromeCard key={idx} idx={idx} />)}

          {/* Center Logo — fundo #FCF1E2, sem sombra */}
          <div
            className="flex-shrink-0 rounded-xl md:rounded-3xl flex items-center justify-center overflow-hidden w-[80px] sm:w-[100px] md:w-[130px] lg:w-[160px] h-[80px] sm:h-[100px] md:h-[130px] lg:h-[160px]"
            style={{
              backgroundColor: '#FCF1E2',
              zIndex: 10,
            }}
          >
            <img
              src="/images/assistencialize-logo-original.png"
              alt="Assistencialize"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: 3 Chrome icons */}
          {[3, 4, 5].map(idx => <ChromeCard key={idx} idx={idx} />)}
        </div>

        {/* Label */}
        <p
          className="text-sm font-semibold text-[#066dfe] transition-all duration-700"
          style={{
            opacity:   showLabel ? 1 : 0,
            transform: showLabel ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          Só o Assistencialize. Uma tela. Todos os clientes.
        </p>
      </div>
    </>
  );
}
