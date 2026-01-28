
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import VocabularyModule from './components/VocabularyModule';
import SyntaxTestModule from './components/SyntaxTestModule';
import WorkbookModule from './components/WorkbookModule';
import GrammarModule from './components/GrammarModule';
import AdminPanel from './components/AdminPanel';
import { UserState, ViewState, GroupType } from './types';
import { VOCABULARY_DATA } from './constants';

const INITIAL_STATE: UserState = {
  studentId: null,
  groupType: null,
  badges: [],
  examStage: 0,
  scores: { pre: 0, post: 0 },
  startTime: null,
  isLoggedIn: false,
  viewedVocabCards: new Set(),
  syntaxTestCompleted: false,
  completedWorkbookLessons: [],
};

const App: React.FC = () => {
  // 1. Initialize State from LocalStorage (Persistence for Mobile)
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem('hsk1_user_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Rehydrate Set for viewedVocabCards (JSON doesn't store Sets)
        return {
          ...parsed,
          viewedVocabCards: new Set(parsed.viewedVocabCards || [])
        };
      }
    } catch (e) {
      console.error("Failed to load state", e);
    }
    return INITIAL_STATE;
  });

  const [currentView, setCurrentView] = useState<ViewState>('LOGIN');
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // 2. Save State to LocalStorage whenever it changes
  useEffect(() => {
    if (userState.isLoggedIn) {
      const stateToSave = {
        ...userState,
        viewedVocabCards: Array.from(userState.viewedVocabCards) // Convert Set to Array for JSON
      };
      localStorage.setItem('hsk1_user_state', JSON.stringify(stateToSave));
    }
  }, [userState]);

  // Restore View based on login status on mount
  useEffect(() => {
    if (userState.isLoggedIn && currentView === 'LOGIN') {
      setCurrentView('DASHBOARD');
    }
  }, []);

  const handleLogin = (studentId: string, groupType: GroupType) => {
    setUserState(prev => ({
      ...prev,
      studentId,
      groupType,
      startTime: Date.now(),
      isLoggedIn: true
    }));
    setCurrentView('DASHBOARD');
  };

  const handleCardViewed = (hanzi: string) => {
    setUserState(prev => {
      const newSet = new Set(prev.viewedVocabCards);
      newSet.add(hanzi);
      
      let newBadges = [...prev.badges];
      // Badge Check: Maître du Vocabulaire
      if (newSet.size === VOCABULARY_DATA.length && !newBadges.includes("Maître du Vocabulaire")) {
        newBadges.push("Maître du Vocabulaire");
        alert("🎖 Nouveau Badge: Maître du Vocabulaire!");
      }

      return { ...prev, viewedVocabCards: newSet, badges: newBadges };
    });
  };

  const handleSyntaxComplete = (preScore: number, postScore: number) => {
    setUserState(prev => {
      const newBadges = [...prev.badges];
      if (!newBadges.includes("Maître de la Logique")) {
         newBadges.push("Maître de la Logique");
      }
      return {
        ...prev,
        scores: { pre: preScore, post: postScore },
        badges: newBadges,
        syntaxTestCompleted: true
      };
    });
  };

  const handleWorkbookLessonComplete = (lesson: number) => {
    setUserState(prev => {
      if (prev.completedWorkbookLessons.includes(lesson)) return prev;
      return {
        ...prev,
        completedWorkbookLessons: [...prev.completedWorkbookLessons, lesson]
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Sidebar Trigger (Hidden Admin) */}
      <button 
        className="fixed bottom-4 left-4 w-8 h-8 bg-transparent opacity-0 hover:opacity-100 z-40"
        onClick={() => setIsAdminOpen(true)}
        title="Admin"
      />

      {isAdminOpen && (
        <AdminPanel 
          userState={userState} 
          onClose={() => setIsAdminOpen(false)} 
        />
      )}

      {/* Header (Visible after login) */}
      {/* Added pt-[env(safe-area-inset-top)] for iOS Notch/Dynamic Island support */}
      {userState.isLoggedIn && (
        <header className="bg-white shadow-sm sticky top-0 z-10 pt-[env(safe-area-inset-top)]">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xl">🐲</span>
              <h1 className="font-bold text-indigo-900 hidden sm:block">HSK1 ReviewWithJoy</h1>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full">
                <span>👤</span>
                <span className="font-medium">{userState.studentId}</span>
              </div>
              <div className="flex gap-2">
                {userState.badges.map((b, i) => (
                  <span key={i} title={b} className="cursor-help text-lg">
                    {b === "Maître du Vocabulaire" ? "📚" : "🧠"}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Container: Added pb-[env(safe-area-inset-bottom)] for iOS Home Indicator support */}
      <main className="container mx-auto px-4 py-8 pb-[env(safe-area-inset-bottom)]">
        {currentView === 'LOGIN' && (
          <Login onLogin={handleLogin} />
        )}

        {currentView === 'DASHBOARD' && (
          <div className="max-w-5xl mx-auto">
             <div className="text-center mb-12 animate-fade-in pt-4">
               <h2 className="text-3xl font-bold text-slate-800 mb-4">
                 Bienvenue, {userState.studentId} !
               </h2>
               <p className="text-slate-500 text-lg">Choisissez une activité pour commencer.</p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {/* Vocabulary Card */}
               <div 
                 onClick={() => setCurrentView('VOCABULARY')}
                 className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100"
               >
                 <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📚</div>
                 <h3 className="text-xl font-bold text-indigo-900 mb-3">Vocabulaire</h3>
                 <p className="text-slate-500 mb-6 text-sm">
                   Révisez les mots clés du HSK 1. Débloquez "Maître du Vocabulaire".
                 </p>
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-indigo-600 group-hover:underline">Ouvrir →</span>
                    {userState.badges.includes("Maître du Vocabulaire") && <span className="text-green-500">✅</span>}
                 </div>
               </div>

               {/* Grammar Card (NEW) */}
               <div 
                 onClick={() => setCurrentView('GRAMMAR')}
                 className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100"
               >
                 <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📖</div>
                 <h3 className="text-xl font-bold text-indigo-900 mb-3">Grammaire</h3>
                 <p className="text-slate-500 mb-6 text-sm">
                   Règles et exemples pour les leçons 1 à 15.
                 </p>
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-indigo-600 group-hover:underline">Ouvrir →</span>
                 </div>
               </div>

               {/* Workbook Card */}
               <div 
                 onClick={() => setCurrentView('WORKBOOK')}
                 className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100"
               >
                 <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📝</div>
                 <h3 className="text-xl font-bold text-indigo-900 mb-3">Exercices</h3>
                 <p className="text-slate-500 mb-6 text-sm">
                   Cahier d'exercices officiel du Workbook.
                 </p>
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-indigo-600 group-hover:underline">Ouvrir →</span>
                    {userState.completedWorkbookLessons.length > 0 && <span className="text-indigo-500">{userState.completedWorkbookLessons.length}</span>}
                 </div>
               </div>

               {/* Syntax Test Card */}
               <div 
                 onClick={() => setCurrentView('SYNTAX_TEST')}
                 className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100"
               >
                 <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">🧠</div>
                 <h3 className="text-xl font-bold text-indigo-900 mb-3">Test Logique</h3>
                 <p className="text-slate-500 mb-6 text-sm">
                   Expérience de syntaxe. Badge "Maître de la Logique".
                 </p>
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-indigo-600 group-hover:underline">Ouvrir →</span>
                    {userState.syntaxTestCompleted && <span className="text-green-500">✅</span>}
                 </div>
               </div>
             </div>
          </div>
        )}

        {currentView === 'VOCABULARY' && (
          <VocabularyModule 
            onCardViewed={handleCardViewed} 
            onBack={() => setCurrentView('DASHBOARD')}
            viewedCards={userState.viewedVocabCards}
          />
        )}

        {currentView === 'GRAMMAR' && (
          <GrammarModule onBack={() => setCurrentView('DASHBOARD')} />
        )}

        {currentView === 'SYNTAX_TEST' && userState.groupType && (
          <SyntaxTestModule 
            studentId={userState.studentId || "Guest"}
            groupType={userState.groupType} 
            onComplete={handleSyntaxComplete}
            onBack={() => setCurrentView('DASHBOARD')}
          />
        )}

        {currentView === 'WORKBOOK' && (
          <WorkbookModule 
            studentId={userState.studentId || "Guest"}
            onBack={() => setCurrentView('DASHBOARD')}
            completedLessons={userState.completedWorkbookLessons}
            onLessonComplete={handleWorkbookLessonComplete}
          />
        )}
      </main>
    </div>
  );
};

export default App;
