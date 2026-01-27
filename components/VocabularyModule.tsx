import React, { useState, useEffect } from 'react';
import { VOCABULARY_DATA } from '../constants';
import Button from './Button';

interface VocabularyModuleProps {
  onCardViewed: (hanzi: string) => void;
  onBack: () => void;
  viewedCards: Set<string>;
}

const VocabularyModule: React.FC<VocabularyModuleProps> = ({ onCardViewed, onBack, viewedCards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = VOCABULARY_DATA[currentIndex];

  useEffect(() => {
    // Mark card as viewed when displayed
    onCardViewed(currentCard.hanzi);
  }, [currentIndex, currentCard.hanzi, onCardViewed]);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % VOCABULARY_DATA.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + VOCABULARY_DATA.length) % VOCABULARY_DATA.length);
    }, 150);
  };

  const progress = Math.round((viewedCards.size / VOCABULARY_DATA.length) * 100);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="text-slate-500 hover:text-indigo-600 font-medium flex items-center gap-2">
          ← Retour
        </button>
        <div className="flex flex-col items-end">
          <span className="text-sm font-semibold text-indigo-900">Progression</span>
          <div className="w-32 h-2 bg-slate-200 rounded-full mt-1">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center text-indigo-900 mb-8">
        Cartes de Vocabulaire 📚
      </h2>

      {/* Flip Card Container */}
      <div 
        className="relative w-full h-80 perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d shadow-xl rounded-2xl ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* Front */}
          <div className="absolute w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden border-2 border-indigo-50">
            <span className="text-sm uppercase tracking-wider text-indigo-400 font-semibold mb-4 bg-indigo-50 px-3 py-1 rounded-full">
              {currentCard.category}
            </span>
            <h3 className="text-6xl font-bold text-slate-800 zh-text mb-4">{currentCard.hanzi}</h3>
            <p className="text-slate-400 text-sm">(Cliquez pour retourner)</p>
          </div>

          {/* Back */}
          <div 
            className="absolute w-full h-full bg-indigo-600 rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden text-white rotate-y-180"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
             <h3 className="text-4xl font-bold mb-2 zh-text">{currentCard.hanzi}</h3>
             <p className="text-2xl text-indigo-200 mb-6 italic">{currentCard.pinyin}</p>
             <hr className="w-16 border-indigo-400 mb-6" />
             <p className="text-3xl font-semibold">{currentCard.english}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 gap-4">
        <Button onClick={handlePrev} variant="secondary">Précédent</Button>
        <span className="text-slate-500 font-medium">
          {currentIndex + 1} / {VOCABULARY_DATA.length}
        </span>
        <Button onClick={handleNext} variant="secondary">Suivant</Button>
      </div>
    </div>
  );
};

export default VocabularyModule;