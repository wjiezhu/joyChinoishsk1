import React, { useState } from 'react';
import { UserState } from '../types';
import Button from './Button';

interface AdminPanelProps {
  userState: UserState;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ userState, onClose }) => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    if (password === 'hassan2') {
      setIsAuthenticated(true);
    } else {
      alert("Mot de passe incorrect");
    }
  };

  const downloadCSV = () => {
    // CSV Columns: Student_ID, Group_Type (A/B), Pre_Score, Post_Score, Time_Spent (Current Time - Start Time), Badges_Earned
    const timeSpent = userState.startTime 
      ? Math.round((Date.now() - userState.startTime) / 1000) 
      : 0;
    
    const headers = ["Student_ID", "Group_Type", "Pre_Score", "Post_Score", "Time_Spent_Seconds", "Badges_Earned"];
    const row = [
      userState.studentId || "N/A",
      userState.groupType || "N/A",
      userState.scores.pre,
      userState.scores.post,
      timeSpent,
      userState.badges.join(";")
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" + row.join(",");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `hsk_review_data_${userState.studentId || 'unknown'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-slate-800 p-4 flex justify-between items-center text-white">
          <h3 className="font-bold">Panneau Administrateur</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
        </div>
        
        <div className="p-6">
          {!isAuthenticated ? (
            <div className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                className="w-full border p-2 rounded"
              />
              <Button onClick={handleLogin} fullWidth>Accéder</Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-slate-50 p-4 rounded text-sm space-y-2">
                <p><strong>Étudiant:</strong> {userState.studentId || "Non connecté"}</p>
                <p><strong>Groupe:</strong> {userState.groupType}</p>
                <p><strong>Scores:</strong> Pre: {userState.scores.pre}, Post: {userState.scores.post}</p>
                <p><strong>Badges:</strong> {userState.badges.length}</p>
              </div>
              <Button onClick={downloadCSV} fullWidth variant="primary">
                📥 Exporter CSV
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;