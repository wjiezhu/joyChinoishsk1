
import React, { useState, useEffect, useRef } from 'react';
import { QUESTION_BANK } from '../constants';
import { QuestionItem, GroupType } from '../types';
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

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [scores, setScores] = useState({ pre: 0, post: 0 });
  const [isFinished, setIsFinished] = useState(false);
  
  // Data Collection States
  const [startTime] = useState(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const collectedDataRef = useRef<QuestionDetail[]>([]);

  const currentQuestion = allQuestions[currentIndex];
  
  // Update question start time when index changes
  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentIndex]);

  const currentStage = currentQuestion?.stage;

  const handleOptionSelect = (option: string) => {
    if (showFeedback) return; // Prevent changing after submission
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;

    const now = Date.now();
    const latency = now - questionStartTime;
    const isCorrect = selectedOption === currentQuestion.correct;
    
    // Log data for this question
    collectedDataRef.current.push({
      id: currentQuestion.id,
      stage: currentQuestion.stage,
      isCorrect: isCorrect,
      selectedOption: selectedOption,
      latency: latency
    });

    // Score tracking (Silent)
    if (currentStage === 'pre' && isCorrect) {
      setScores(prev => ({ ...prev, pre: prev.pre + 1 }));
    } else if (currentStage === 'post' && isCorrect) {
      setScores(prev => ({ ...prev, post: prev.post + 1 }));
    }

    // Feedback Logic
    if (currentStage === 'practice') {
      // Show feedback immediately
      setShowFeedback(true);
    } else {
      // For Pre/Post, move directly to next
      handleNext();
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowFeedback(false);

    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishExam();
    }
  };

  const finishExam = () => {
    setIsFinished(true);
    
    // Calculate final score for passing up
    // Note: The last question score update in handleNext might be tricky with React state batching
    // But since we updated state in handleSubmit, it should be mostly fine. 
    // However, for the very last question (Post-test), we need to ensure it's counted if we came from handleSubmit -> handleNext immediately.
    // The previous logic passed (scores.post + 1) in the onComplete call if the last one was correct.
    // We will replicate that logic for the API payload to be safe.
    
    // Check if last question was correct to adjust final score for display/API
    const lastQ = allQuestions[allQuestions.length - 1];
    const lastData = collectedDataRef.current[collectedDataRef.current.length - 1];
    const finalPostScore = (lastQ.stage === 'post' && lastData?.isCorrect) 
      ? scores.post // State might already be updated? React state updates are scheduled. 
                    // Actually, setScores in handleSubmit triggers a re-render. 
                    // But handleNext is called immediately in pre/post. 
                    // So 'scores' variable here might be the OLD value.
      : scores.post; 
    
    // Better Approach: Re-calculate scores from collectedDataRef to be 100% accurate for the API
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

  // Determine if answer is correct (for practice feedback)
  const isCorrect = selectedOption === currentQuestion.correct;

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
        {/* BIG FONT Requirement */}
        <h3 className="text-2xl font-bold text-slate-800 mb-8 zh-text leading-relaxed">
          {currentQuestion.question}
        </h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            let itemClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center text-xl "; // 20px font
            
            if (showFeedback && currentStage === 'practice') {
               // Feedback State
               if (option === currentQuestion.correct) {
                 itemClass += "bg-green-50 border-green-500 text-green-800 font-medium";
               } else if (option === selectedOption && !isCorrect) {
                 itemClass += "bg-red-50 border-red-500 text-red-800";
               } else {
                 itemClass += "border-slate-100 text-slate-400 opacity-50";
               }
            } else {
               // Normal State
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

        {/* FEEDBACK SECTION (PRACTICE ONLY) */}
        {showFeedback && currentStage === 'practice' && (
          <div className="mt-8 animate-fade-in">
            {isCorrect ? (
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

        {/* Normal Next Button (Pre/Post or before feedback in practice) */}
        {(!showFeedback || currentStage !== 'practice') && (
           <div className="mt-8 text-right">
             <Button 
               onClick={currentStage === 'practice' ? handleSubmit : handleSubmit} 
               disabled={!selectedOption}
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
