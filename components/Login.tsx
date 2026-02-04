
import React, { useState } from 'react';
import Button from './Button';
import { VALID_STUDENT_IDS } from '../constants';

interface LoginProps {
  onLogin: (studentId: string, groupType: 'A' | 'B') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [studentId, setStudentId] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = studentId.trim();

    // Validation
    if (!id) {
      setError("Veuillez entrer un numéro d'étudiant.");
      return;
    }

    if (!VALID_STUDENT_IDS.includes(id)) {
      setError("Numéro d'étudiant non reconnu. Veuillez vérifier votre identifiant.");
      return;
    }
    
    if (!consent) {
      setError("Vous devez accepter de participer à l'étude pour continuer.");
      return;
    }

    // Randomization Logic: int(student_id) % 2
    // Odd = Group A (Experimental/Mediation), Even = Group B (Control)
    const numericId = parseInt(id, 10);
    const groupType = numericId % 2 !== 0 ? 'A' : 'B';

    onLogin(id, groupType);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl animate-fade-in border-t-4 border-indigo-600">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">HSK1 Research</h1>
          <p className="text-slate-500">Étude sur l'apprentissage de la syntaxe chinoise</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-slate-700 mb-1">
              Numéro d'Étudiant (ID)
            </label>
            <input
              id="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg tracking-widest text-center"
              placeholder="Ex: 101"
              inputMode="numeric"
              autoFocus
            />
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <div className="flex items-start gap-3">
              <input
                id="consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
              />
              <label htmlFor="consent" className="text-sm text-slate-600 cursor-pointer">
                <strong>Consentement :</strong> Je comprends que cette application fait partie d'une étude universitaire. 
                Mes réponses et mon temps de réaction seront enregistrés anonymement pour la recherche.
              </label>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center font-medium">
              {error}
            </div>
          )}

          <Button type="submit" fullWidth>
            Commencer l'expérience
          </Button>
        </form>
        
        <div className="mt-6 text-center text-xs text-slate-400">
          Université Marocaine • Département d'Études Chinoises
        </div>
      </div>
    </div>
  );
};

export default Login;
