
import React, { useState, useEffect, useRef } from 'react';
import { QUESTION_BANK } from '../constants';
import { GroupType } from '../types';
import { sendDataToBackend, QuestionDetail } from '../services/api';
import Button from './Button';

interface SyntaxTestModuleProps {
  studentId: string;
  groupType: GroupType;
  onComplete: (preScore: number, postScore: number) => void;
  onBack: () => void;
}

const SyntaxTestModule: React.FC<SyntaxTestModuleProps> = ({ studentId, groupType, onComplete, onBack }) => {
  // Filter questions by stage
  const preQuestions = QUESTION_BANK.filter(q => q.stage === 'pre');
  const practiceQuestions = QUESTION_BANK.filter(q => q.stage === 'practice');
  const postQuestions = QUESTION_BANK.filter(q => q.stage === 'post');

  // Unified list for flow: Pre -> Practice -> Post
  const allQuestions = [...preQuestions, ...practiceQuestions, ...postQuestions];

  // Global State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  // MCQ State
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // Scramble State
  const [constructedSentence, setConstructedSentence] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  
  // Data Collection
  const [startTime] = useState(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const collectedDataRef = useRef<QuestionDetail[]>([]);

  const currentQuestion = allQuestions[currentIndex];
  
  // Update question start time and reset states when index changes
  useEffect(() => {
    setQuestionStartTime(Date.now());
    setSelectedOption(null);
    setShowFeedback(false);
    
    // Scramble Init
    if (currentQuestion.type === 'scramble' && currentQuestion.words) {
      setConstructedSentence([]);
      // Shuffle words initially? Usually better to keep them in a specific random order or sorted to force thinking.
      // Here we just use the order provided in 'words' array in constants (already mixed if we want).
      // Let's shuffle them to be safe if they are not pre-shuffled.
      const shuffled = [...currentQuestion.words].sort(() => Math.random() - 0.5);
      setAvailableWords(shuffled);
    }
  }, [currentIndex, currentQuestion]);

  const currentStage = currentQuestion?.stage;

  // --- Handlers for MCQ ---
  const handleOptionSelect = (option: string) => {
    if (showFeedback) return;
    setSelectedOption(option);
  };

  // --- Handlers for Scramble ---
  const handleWordAdd = (word: string, index: number) => {
    if (showFeedback) return;
    const newAvailable = [...availableWords];
    newAvailable.splice(index, 1);
    setAvailableWords(newAvailable);
    setConstructedSentence([...constructedSentence, word]);
  };

  const handleWordRemove = (word: string, index: number) => {
    if (showFeedback) return;
    const newConstructed = [...constructedSentence];
    newConstructed.splice(index, 1);
    setConstructedSentence(newConstructed);
    setAvailableWords([...availableWords, word]);
  };

  const handleSubmit = () => {
    const now = Date.now();
    const latency = now - questionStartTime;
    let isCorrect = false;
    let answerString = "";

    if (currentQuestion.type === 'scramble') {
      answerString = constructedSentence.join(' ');
      // Normalize spaces for check
      isCorrect = answerString.trim() === currentQuestion.correct.trim();
    } else {
      answerString = selectedOption || "";
      isCorrect = selectedOption === currentQuestion.correct;
    }
    
    // Log data for this question
    collectedDataRef.current.push({
      id: currentQuestion.id,
      stage: currentQuestion.stage,
      isCorrect: isCorrect,
      selectedOption: answerString,
      latency: latency
    });

    // Show feedback immediately for Practice, otherwise next
    if (currentStage === 'practice') {
      setShowFeedback(true);
    } else {
      handleNext();
    }
  };

  const handleNext = () => {
    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishExam();
    }
  };

  const finishExam = () => {
    setIsFinished(true);
    
    const calculatedPre = collectedDataRef.current.filter(d => d.stage === 'pre' && d.isCorrect).length;
    const calculatedPost = collectedDataRef.current.filter(d => d.stage === 'post' && d.isCorrect).length;

    // Send data to backend
    sendDataToBackend({
      type: 'SYNTAX_EXAM',
      studentId,
      groupType,
      preScore: calculatedPre,
      postScore: calculatedPost,
      startTime,
      endTime: Date.now(),
      details: collectedDataRef.current
    });

    onComplete(calculatedPre, calculatedPost);
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center bg-white rounded-2xl shadow-xl mt-10">
        <div className="mb-6 text-6xl">🎉</div>
        <h2 className="text-3xl font-bold text-indigo-900 mb-4">Module Terminé !</h2>
        <p className="text-slate-600 mb-8 text-lg">
          Les données ont été enregistrées.<br/>
          Vous avez reçu le badge <br/>
          <span className="font-bold text-indigo-600">"Maître de la Logique"</span>.
        </p>
        <Button onClick={onBack} fullWidth>Retour au Menu</Button>
      </div>
    );
  }

  // Determine header text
  let headerText = "";
  if (currentStage === 'pre') headerText = "Test Préliminaire (Pre-test)";
  if (currentStage === 'practice') headerText = "Entraînement (Practice)";
  if (currentStage === 'post') headerText = "Test Final (Post-test)";

  // Check correctness for feedback view
  const isScramble = currentQuestion.type === 'scramble';
  let isAnswerCorrect = false;
  if (isScramble) {
    isAnswerCorrect = constructedSentence.join(' ').trim() === currentQuestion.correct.trim();
  } else {
    isAnswerCorrect = selectedOption === currentQuestion.correct;
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="mb-8">
        <div className="flex justify-between items-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-2">
          <span>{headerText}</span>
          <span>Question {currentIndex + 1} / {allQuestions.length}</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full">
           <div 
             className="h-full bg-indigo-600 rounded-full transition-all duration-300"
             style={{ width: `${((currentIndex) / allQuestions.length) * 100}%` }}
           />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-8 zh-text leading-relaxed">
          {currentQuestion.question}
        </h3>

        {/* --- SCRAMBLE UI --- */}
        {isScramble ? (
          <div className="space-y-8">
            {/* Drop Zone (Constructed Sentence) */}
            <div className={`min-h-[80px] p-4 rounded-xl border-2 flex flex-wrap gap-2 items-center justify-start ${
              showFeedback 
                ? (isAnswerCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200")
                : "bg-slate-50 border-slate-200 border-dashed"
            }`}>
              {constructedSentence.length === 0 && !showFeedback && (
                <span className="text-slate-400 italic text-sm w-full text-center">Cliquez sur les mots pour construire la phrase</span>
              )}
              {constructedSentence.map((word, idx) => (
                <button
                  key={`${word}-${idx}`}
                  onClick={() => handleWordRemove(word, idx)}
                  disabled={showFeedback}
                  className="px-4 py-2 bg-white border border-indigo-200 rounded-lg shadow-sm text-indigo-900 font-medium hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  {word}
                </button>
              ))}
            </div>

            {/* Source Words */}
            <div className="flex flex-wrap gap-3 justify-center">
              {availableWords.map((word, idx) => (
                <button
                  key={`${word}-${idx}`}
                  onClick={() => handleWordAdd(word, idx)}
                  disabled={showFeedback}
                  className="px-4 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 active:scale-95 transition-all font-medium"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        ) : (
        /* --- MCQ UI --- */
          <div className="space-y-4">
            {currentQuestion.options?.map((option, idx) => {
              let itemClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center text-xl ";
              if (showFeedback && currentStage === 'practice') {
                 if (option === currentQuestion.correct) {
                   itemClass += "bg-green-50 border-green-500 text-green-800 font-medium";
                 } else if (option === selectedOption && !isAnswerCorrect) {
                   itemClass += "bg-red-50 border-red-500 text-red-800";
                 } else {
                   itemClass += "border-slate-100 text-slate-400 opacity-50";
                 }
              } else {
                 if (selectedOption === option) {
                   itemClass += "border-indigo-600 bg-indigo-50 text-indigo-900";
                 } else {
                   itemClass += "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-600";
                 }
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleOptionSelect(option)}
                  disabled={showFeedback}
                  className={itemClass}
                >
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center shrink-0 ${
                    selectedOption === option || (showFeedback && option === currentQuestion.correct) ? 'border-current' : 'border-slate-300'
                  }`}>
                    {(selectedOption === option || (showFeedback && option === currentQuestion.correct)) && <div className="w-3 h-3 rounded-full bg-current" />}
                  </div>
                  {option}
                </button>
              );
            })}
          </div>
        )}

        {/* --- FEEDBACK SECTION (PRACTICE ONLY) --- */}
        {showFeedback && currentStage === 'practice' && (
          <div className="mt-8 animate-fade-in">
            {isAnswerCorrect ? (
              <div className="p-4 bg-green-100 text-green-800 rounded-lg flex items-center gap-3">
                 <span className="text-2xl">✅</span> Correct!
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-red-100 text-red-800 rounded-lg flex items-center gap-3">
                  <span className="text-2xl">❌</span> 
                  {groupType === 'B' 
                    ? `Incorrect. La réponse est: ${currentQuestion.correct}`
                    : "Incorrect."}
                </div>
                
                {/* Group A gets detailed mediation */}
                {groupType === 'A' && (
                  <div className="p-4 bg-blue-50 text-blue-900 rounded-lg border border-blue-200">
                    <p className="font-semibold mb-1">💡 Explication :</p>
                    <p>{currentQuestion.feedback_fr}</p>
                  </div>
                )}
              </div>
            )}
            
            <div className="mt-6 text-right">
               <Button onClick={handleNext}>Suivant →</Button>
            </div>
          </div>
        )}

        {/* --- NEXT BUTTON --- */}
        {(!showFeedback || currentStage !== 'practice') && (
           <div className="mt-8 text-right">
             <Button 
               onClick={handleSubmit} 
               disabled={isScramble ? constructedSentence.length === 0 : !selectedOption}
             >
               {currentStage === 'practice' ? 'Vérifier' : 'Suivant'}
             </Button>
           </div>
        )}

      </div>
    </div>
  );
};

export default SyntaxTestModule;
