
import React, { useState } from 'react';
import { UserState } from '../types';
import Button from './Button';
import { testBackendConnection } from '../services/api';

interface AdminPanelProps {
  userState: UserState;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ userState, onClose }) => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleLogin = () => {
    if (password === 'hassan2') {
      setIsAuthenticated(true);
    } else {
      alert("Mot de passe incorrect");
    }
  };

  const handleTestConnection = async () => {
    setTestStatus('sending');
    await testBackendConnection();
    setTestStatus('sent');
    // We can't know for sure if it succeeded due to no-cors, but we verify the network call was made.
    setTimeout(() => setTestStatus('idle'), 3000);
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
              
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">Actions</h4>
                
                <Button onClick={downloadCSV} fullWidth variant="primary">
                  📥 Exporter CSV (Local)
                </Button>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-2">Google Sheet Debug:</p>
                  <Button 
                    onClick={handleTestConnection} 
                    fullWidth 
                    variant={testStatus === 'sent' ? 'secondary' : 'primary'}
                    className={testStatus === 'sent' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-600 hover:bg-slate-700 shadow-none'}
                    disabled={testStatus === 'sending'}
                  >
                    {testStatus === 'idle' && "📡 测试连接 (Test Connection)"}
                    {testStatus === 'sending' && "正在发送..."}
                    {testStatus === 'sent' && "✅ 已发送! 请检查 Google Sheet"}
                  </Button>
                  <p className="text-[10px] text-slate-400 mt-1">
                    点击后请去 Google Sheet 查看是否出现 "Debug_Logs" 页面或新行。
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
