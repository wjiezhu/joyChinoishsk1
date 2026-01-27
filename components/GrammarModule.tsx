
import React, { useState } from 'react';
import { GRAMMAR_DATA } from '../grammar_data';
import Button from './Button';

interface GrammarModuleProps {
  onBack: () => void;
}

const GrammarModule: React.FC<GrammarModuleProps> = ({ onBack }) => {
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  const selectedLesson = selectedLessonId 
    ? GRAMMAR_DATA.find(l => l.lesson === selectedLessonId) 
    : null;

  // Render Lesson Selector
  if (!selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto p-4 animate-fade-in">
        <div className="flex items-center gap-4 mb-8">
           <button onClick={onBack} className="text-slate-500 hover:text-indigo-600 font-medium">← Retour</button>
           <h2 className="text-2xl font-bold text-indigo-900">Grammaire HSK 1 📖</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {GRAMMAR_DATA.map(item => (
            <button
              key={item.lesson}
              onClick={() => setSelectedLessonId(item.lesson)}
              className="p-6 rounded-xl bg-white border-2 border-slate-100 hover:border-indigo-300 hover:shadow-lg transition-all text-left group"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 block mb-2">
                Leçon {item.lesson}
              </span>
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-700 zh-text">
                {item.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Render Lesson Details
  return (
    <div className="max-w-3xl mx-auto p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-8 sticky top-0 bg-slate-50 py-4 z-10 border-b border-slate-200">
        <div className="flex items-center gap-4">
           <button onClick={() => setSelectedLessonId(null)} className="text-sm text-slate-500 hover:text-indigo-600 font-medium">
             ← Liste
           </button>
           <h2 className="text-xl font-bold text-indigo-900">Leçon {selectedLesson.lesson}: {selectedLesson.title}</h2>
        </div>
      </div>

      <div className="space-y-8">
        {selectedLesson.points.map((point, idx) => (
          <div key={idx} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-indigo-700 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm">
                {idx + 1}
              </span>
              {point.title}
            </h3>
            
            <div className="bg-indigo-50 p-4 rounded-lg text-indigo-900 mb-6 text-sm leading-relaxed">
              {point.explanation}
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Exemples</h4>
              {point.examples.map((ex, i) => (
                <div key={i} className="pl-4 border-l-4 border-slate-200">
                  <p className="text-2xl font-medium text-slate-800 zh-text mb-1">{ex.hanzi}</p>
                  <p className="text-slate-500 italic mb-1">{ex.pinyin}</p>
                  <p className="text-slate-600 text-sm">{ex.translation}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Button onClick={() => setSelectedLessonId(null)} variant="secondary">
           Terminer la leçon
        </Button>
      </div>
    </div>
  );
};

export default GrammarModule;
