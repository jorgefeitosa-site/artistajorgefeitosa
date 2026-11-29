import { motion } from 'motion/react';
import { footerTranslations } from '../locales';
import { Language } from '../types';

interface FooterProps {
  currentLang: Language;
}

export default function Footer({ currentLang }: FooterProps) {
  const t = footerTranslations[currentLang];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full bg-white py-16 px-6 md:px-12 select-none">
      {/* Visual element: Linha dourada horizontal no topo do footer */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-clay-black/20 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
        
        {/* Left segment - logo, role details */}
        <div className="space-y-3">
          <h4
            onClick={() => handleScrollTo('hero')}
            className="font-serif text-xl font-medium tracking-[0.2em] text-clay-black hover:text-clay-black transition-colors cursor-pointer select-text"
          >
            JORGE FEITOSA
          </h4>
          <p className="font-mono text-[9px] sm:text-[10px] text-clay-black tracking-wider">
            {t.role}
          </p>
        </div>

        {/* Center segment - editorial links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] font-mono tracking-[0.15em] uppercase text-clay-black">
          <button
            onClick={() => handleScrollTo('portfolio')}
            className="hover:text-clay-black transition-colors cursor-pointer"
          >
            {currentLang === 'pt' ? 'OBRA' : 'WORK'}
          </button>
          <button
            onClick={() => handleScrollTo('biography')}
            className="hover:text-clay-black transition-colors cursor-pointer"
          >
            {currentLang === 'pt' ? 'BIOGRAFIA' : 'BIOGRAPHY'}
          </button>
          <button
            onClick={() => handleScrollTo('exhibitions')}
            className="hover:text-clay-black transition-colors cursor-pointer"
          >
            {currentLang === 'pt' ? 'EXPOSIÇÕES' : 'EXHIBITIONS'}
          </button>
          <button
            onClick={() => handleScrollTo('contact')}
            className="hover:text-clay-black transition-colors cursor-pointer"
          >
            {currentLang === 'pt' ? 'CONTATO' : 'CONTACT'}
          </button>
          <a
            href="https://www.acervojorgefeitosa.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-clay-black/60 transition-colors underline-offset-4 hover:underline"
          >
            ACERVO JORGE FEITOSA
          </a>
        </div>

        {/* Right segment - copyrights policies */}
        <div className="space-y-2 text-[10px] font-mono text-clay-black tracking-wide md:text-right select-text">
          <p>{t.rights}</p>
          <a
            href="#privacy"
            className="hover:text-clay-black transition-colors block underline-offset-4 underline"
          >
            {t.privacy}
          </a>
        </div>

      </div>

      {/* Páginas editoriais com HTML completo e URLs próprias para consulta. */}
      <nav
        aria-label={currentLang === 'pt' ? 'Páginas editoriais' : 'Editorial pages'}
        className="max-w-7xl mx-auto mt-10 pt-6 border-t border-clay-light/35 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-mono uppercase tracking-[0.12em]"
      >
        <span className="text-clay-black/55">
          {currentLang === 'pt' ? 'Leitura e pesquisa' : 'Further reading'}
        </span>
        <a className="hover:underline underline-offset-4" href={currentLang === 'pt' ? '/artista/' : '/en/artist/'}>
          {currentLang === 'pt' ? 'Biografia completa' : 'Full biography'}
        </a>
        <a className="hover:underline underline-offset-4" href="https://www.linkedin.com/in/jorgedossantosfeitosa/" target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
        <a className="hover:underline underline-offset-4" href={currentLang === 'pt' ? '/obras/' : '/en/works/'}>
          {currentLang === 'pt' ? 'Séries e obras' : 'Works and series'}
        </a>
        <a className="hover:underline underline-offset-4" href="https://memoriadamateria.com/" target="_blank" rel="noopener noreferrer">
          {currentLang === 'pt' ? 'Memória da Matéria' : 'Memory of Matter'} ↗
        </a>
        <a className="hover:underline underline-offset-4" href={currentLang === 'pt' ? '/exposicoes/' : '/en/exhibitions/'}>
          {currentLang === 'pt' ? 'Exposições e acervos' : 'Exhibitions and collections'}
        </a>
      </nav>
    </footer>
  );
}
