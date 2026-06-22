import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#FAF9F6]/85 backdrop-blur-md border-b border-[#e4e7e9] shadow-sm' 
        : 'bg-[#FCF1E2] border-b border-transparent shadow-none'
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-[76px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img
            src="/images/assistencialize-logo-original.png"
            alt="Assistencialize"
            className="w-9 h-9 object-contain rounded-lg"
          />
          <span className="font-headings text-xl font-bold text-[#151719]">Assistencialize</span>
        </a>
        <ul className="hidden md:flex items-center gap-6 list-none font-medium text-sm text-[#272a2e]">
          <li><a href="#como-funciona" className="hover:text-[#066dfe] transition-colors">Como Funciona</a></li>
          <li><a href="#beneficios" className="hover:text-[#066dfe] transition-colors">Benefícios</a></li>
          <li><a href="#depoimentos" className="hover:text-[#066dfe] transition-colors">Depoimentos</a></li>
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/5551993527271?text=Oi%2C%20tenho%20d%C3%BAvida%20sobre%20o%20Assistencialize.%20Poderia%20me%20ajudar%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full font-semibold text-xs text-[#066dfe] border border-[#066dfe]/30 hover:bg-[#066dfe]/5 hover:scale-[1.03] transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="#066dfe" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            (51) 9 9352-7271
          </a>
          <Link to="/download" className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-xs bg-[#066dfe] text-white shadow-[0_4px_14px_rgba(6,109,254,0.2)] hover:bg-[#0e74e7] hover:scale-[1.03] transition-all duration-200">
            Começar Agora
          </Link>
        </div>
      </div>
    </header>
  );
}
