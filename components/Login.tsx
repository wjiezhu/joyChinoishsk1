import React, { useState } from 'react';
import Button from './Button';

interface LoginProps {
  onLogin: (studentId: string, groupType: 'A' | 'B') => void;
}

// 30 Access Codes (15 for Group A, 15 for Group B)
const CODES_A = [
  '182934', '592831', '740192', '385019', '629401', 
  '103845', '958273', '274105', '483920', '516284', 
  '830571', '692043', '317582', '405918', '726394'
];

const CODES_B = [
  '293847', '601928', '475829', '192837', '584736', 
  '920184', '384756', '758493', '203948', '615273', 
  '849502', '372819', '506192', '938475', '162738'
];

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'CODE' | 'NAME'>('CODE');
  const [accessCode, setAccessCode] = useState('');
  const [studentName, setStudentName] = useState('');
  const [error, setError] = useState('');
  const [determinedGroup, setDeterminedGroup] = useState<'A' | 'B' | null>(null);

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = accessCode.trim();

    if (CODES_A.includes(code)) {
      setDeterminedGroup('A');
      setStep('NAME');
      setError('');
    } else if (CODES_B.includes(code)) {
      setDeterminedGroup('B');
      setStep('NAME');
      setError('');
    } else {
      setError("Code d'accès invalide. Veuillez réessayer.");
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = studentName.trim();
    
    // Validation: At least 4 characters
    if (name.length < 4) {
      setError("Le nom doit contenir au moins 4 caractères.");
      return;
    }

    if (determinedGroup) {
      onLogin(name, determinedGroup);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">HSK1 Review</h1>
          <p className="text-slate-500">
            {step === 'CODE' ? "Entrez votre code d'accès" : "Entrez votre nom"}
          </p>
        </div>

        {step === 'CODE' ? (
          <form onSubmit={handleCodeSubmit} className="space-y-6">
            <div>
              <label htmlFor="accessCode" className="block text-sm font-medium text-slate-700 mb-1">
                Code d'accès (6 chiffres)
              </label>
              <input
                id="accessCode"
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg tracking-widest text-center"
                placeholder="000000"
                maxLength={6}
                autoFocus
              />
              {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            </div>
            <Button type="submit" fullWidth>Suivant</Button>
          </form>
        ) : (
          <form onSubmit={handleNameSubmit} className="space-y-6">
            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-slate-700 mb-1">
                Nom de l'Étudiant
              </label>
              <input
                id="studentName"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg"
                placeholder="Ex: Sarah Smith"
                autoFocus
              />
              {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            </div>
            <Button type="submit" fullWidth>Commencer 🚀</Button>
            <button 
              type="button" 
              onClick={() => { setStep('CODE'); setError(''); setDeterminedGroup(null); }}
              className="w-full text-sm text-slate-400 hover:text-slate-600 mt-4"
            >
              ← Revenir au code
            </button>
          </form>
        )}
        
        <div className="mt-6 text-center text-xs text-slate-400">
          Module de recherche pour étudiants HSK1
        </div>
      </div>
    </div>
  );
};

export default Login;