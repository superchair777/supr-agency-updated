import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface CoverProps {
  onApplyClick: () => void;
}

const Cover: React.FC<CoverProps> = ({ onApplyClick }) => {
  const { t } = useLanguage();

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop" 
        alt="A high-fashion photo of a model with a serious expression, wearing unique jewelry"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
      
      <div className="absolute top-0 left-0 w-full h-full z-10 p-4 sm:p-6 md:p-8 flex flex-col justify-between text-white mix-blend-difference">
        {/* Left-side text block */}
        <div className="absolute top-[30%] md:top-1/4 left-4 sm:left-6 md:left-8 w-3/4 md:w-1/2">
          <p className="text-xs sm:text-sm uppercase tracking-widest">{t.issue}</p>
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-none mt-2">{t.title}</h2>
          <p className="mt-4 text-xs sm:text-sm max-w-xs">{t.subtitle}</p>
        </div>

        {/* Bottom-right text block */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 text-right">
          <h1 className="font-serif text-[6.5rem] sm:text-8xl md:text-[10rem] lg:text-[12rem] font-black leading-none tracking-tighter">
            SUPR
          </h1>
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mt-1">{t.agency}</p>
        </div>

        {/* Bottom left content */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 flex items-end space-x-8">
            {/* Barcode-like element */}
            <div>
                <div className="flex items-center space-x-0.5">
                    {[...Array(2)].map((_,i) => <div key={`l${i}`} className="w-0.5 h-10 md:h-12 bg-white"></div>)}
                    {[...Array(3)].map((_,i) => <div key={`s${i}`} className="w-px h-10 md:h-12 bg-white"></div>)}
                    {[...Array(1)].map((_,i) => <div key={`l2${i}`} className="w-0.5 h-10 md:h-12 bg-white"></div>)}
                    {[...Array(5)].map((_,i) => <div key={`s2${i}`} className="w-px h-10 md:h-12 bg-white"></div>)}
                    {[...Array(2)].map((_,i) => <div key={`l3${i}`} className="w-0.5 h-10 md:h-12 bg-white"></div>)}
                    {[...Array(2)].map((_,i) => <div key={`s3${i}`} className="w-px h-10 md:h-12 bg-white"></div>)}
                </div>
                <p className="text-xs font-mono tracking-widest mt-1">9 771476 345001</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Cover;