
import React, { useState } from 'react';
import { WORKBOOK_DATA } from '../workbook_data';
import { sendDataToBackend } from '../services/api';
import Button from './Button';

interface WorkbookModuleProps {
  studentId: string;
  onBack: () => void;
  completedLessons: number[];
  onLessonComplete: (lesson: number) => void;
}

const WorkbookModule: React.FC<WorkbookModuleProps> = ({ studentId, onBack, completedLessons, onLessonComplete }) => {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Get unique lessons
  const availableLessons = Array.from(new Set(WORKBOOK_DATA.map(q => q.lesson))).sort((a, b) => a - b);

  // Filter questions for current lesson
  const lessonQuestions = selectedLesson 
    ? WORKBOOK_DATA.filter(q => q.lesson === selectedLesson)
    : [];

  const currentQuestion = lessonQuestions[currentQuestionIndex];

  const handleLessonSelect = (lesson: number) => {
    setSelectedLesson(lesson);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowFeedback(false);
  };

  const handleOptionSelect = (val: string) => {
    if (showFeedback) return;
    setSelectedOption(val);
  };

  const checkAnswer = () => {
    if (!currentQuestion || !selectedOption) return;
    
    const correct = selectedOption === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    
    if (currentQuestionIndex < lessonQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Lesson Complete
      if (selectedLesson) {
          sendDataToBackend({
            type: 'WORKBOOK',
            studentId,
            lesson: selectedLesson,
            timestamp: Date.now()
          });

          onLessonComplete(selectedLesson);
          alert(`🎉 Leçon ${selectedLesson} terminée !`);
          setSelectedLesson(null);
      }
    }
  };

  // --- View: Lesson Selector ---
  if (!selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto p-4 animate-fade-in">
        <div className="flex items-center gap-4 mb-8">
           <button onClick={onBack} className="text-slate-500 hover:text-indigo-600 font-medium">← Retour</button>
           <h2 className="text-2xl font-bold text-indigo-900">Cahier d'Exercices HSK 1</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {availableLessons.map(lesson => (
            <button
              key={lesson}
              onClick={() => handleLessonSelect(lesson)}
              className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2
                ${completedLessons.includes(lesson) 
                  ? 'bg-green-50 border-green-200 text-green-700' 
                  : 'bg-white border-slate-100 hover:border-indigo-300 hover:shadow-md text-slate-700'}
              `}
            >
              <span className="text-sm font-bold uppercase tracking-wider">Leçon</span>
              <span className="text-4xl font-bold">{lesson}</span>
              {completedLessons.includes(lesson) && <span className="text-xs">✅ Terminé</span>}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- View: Question Interface ---
  const progress = ((currentQuestionIndex) / lessonQuestions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
            <button onClick={() => setSelectedLesson(null)} className="text-sm text-slate-500 hover:text-indigo-600">
              ← Liste des leçons
            </button>
            <span className="text-indigo-900 font-bold">Leçon {selectedLesson}</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full">
           <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10">
        <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full mb-3">
               {currentQuestion.type === 'match' ? 'Choisissez la bonne réponse' : 'Remplissez le blanc'}
            </span>
            <h3 className="text-2xl font-bold text-slate-800 zh-text leading-loose">
              {currentQuestion.question}
            </h3>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((opt) => {
            let optionClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center hover:bg-slate-50 ";
            
            if (showFeedback) {
                if (opt.label === currentQuestion.correctAnswer) {
                    optionClass = "w-full text-left p-4 rounded-xl border-2 bg-green-50 border-green-500 text-green-800";
                } else if (selectedOption === opt.label && !isCorrect) {
                    optionClass = "w-full text-left p-4 rounded-xl border-2 bg-red-50 border-red-500 text-red-800";
                } else {
                    optionClass = "w-full text-left p-4 rounded-xl border-2 border-slate-100 opacity-50";
                }
            } else {
                optionClass += selectedOption === opt.label ? "border-indigo-600 bg-indigo-50" : "border-slate-100";
            }

            return (
              <button
                key={opt.label}
                onClick={() => handleOptionSelect(opt.label)}
                disabled={showFeedback}
                className={optionClass}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 border 
                  ${selectedOption === opt.label || (showFeedback && opt.label === currentQuestion.correctAnswer)
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-white text-slate-400 border-slate-300'}`}>
                  {opt.label}
                </span>
                <span className="text-lg zh-text">{opt.value}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
           {!showFeedback ? (
               <Button onClick={checkAnswer} disabled={!selectedOption}>Vérifier</Button>
           ) : (
               <Button onClick={handleNext}>
                   {currentQuestionIndex < lessonQuestions.length - 1 ? 'Question Suivante →' : 'Terminer la Leçon'}
               </Button>
           )}
        </div>
      </div>
    </div>
  );
};

export default WorkbookModule;
