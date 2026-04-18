import { useState, useEffect } from 'react';
import { Trophy, Medal, Globe, Book } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState('global');
  const [globalData, setGlobalData] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [quizData, setQuizData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboards = async () => {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      try {
        // Fetch Global
        const gRes = await fetch('http://localhost:5000/api/attempts/leaderboard/global', { headers });
        const gData = await gRes.json();
        
        // Fetch Quizzes to build specific leaderboards
        const qRes = await fetch('http://localhost:5000/api/quizzes', { headers });
        const qList = await qRes.json();

        const perQuizData = {};
        if (Array.isArray(qList)) {
          await Promise.all(qList.map(async (quiz) => {
             const res = await fetch(`http://localhost:5000/api/attempts/${quiz._id}/leaderboard`, { headers });
             if (res.ok) perQuizData[quiz._id] = await res.json();
          }));
        }

        setGlobalData(Array.isArray(gData) ? gData : []);
        setQuizzes(Array.isArray(qList) ? qList : []);
        setQuizData(perQuizData);
      } catch (error) {
        console.error('Leaderboard Fetch Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboards();
  }, []);

  const renderRanks = (list, isGlobal = false) => {
    if (!list || list.length === 0) {
      return <div className="text-muted text-center" style={{ padding: '2rem' }}>No attempts yet.</div>;
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {list.map((entry, idx) => (
          <div key={entry.userId} className="glass-panel" style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '1rem 1.5rem', 
            border: idx === 0 ? '1px solid rgba(251, 191, 36, 0.5)' : 
                    idx === 1 ? '1px solid rgba(156, 163, 175, 0.5)' : 
                    idx === 2 ? '1px solid rgba(180, 83, 9, 0.5)' : '1px solid var(--glass-border)',
            background: 'rgba(255,255,255,0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <span style={{ fontSize: '1.25rem', fontWeight: 700, width: '30px', color: idx < 3 ? 'inherit' : 'var(--text-muted)' }}>
                 #{idx + 1}
               </span>
               {idx === 0 && <Medal size={28} color="#fbbf24" />}
               {idx === 1 && <Medal size={28} color="#9ca3af" />}
               {idx === 2 && <Medal size={28} color="#b45309" />}
               {idx > 2 && <span style={{ width: '28px' }}></span>}
               <span style={{ fontSize: '1.1rem', fontWeight: idx < 3 ? 700 : 500, color: 'var(--text-light)' }}>
                 {entry.name}
               </span>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>
               {isGlobal ? entry.totalScore : `${entry.score} / ${entry.totalQuestions}`}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem', maxWidth: '900px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <Trophy size={48} color="#fbbf24" />
          <h1 style={{ fontSize: '3rem', fontWeight: 800, margin: 0 }}>Hall of Fame</h1>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <button 
            onClick={() => setActiveTab('global')}
            className={`btn ${activeTab === 'global' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
          >
            <Globe size={20} /> Global Rankings
          </button>
          <button 
            onClick={() => setActiveTab('quizzes')}
            className={`btn ${activeTab === 'quizzes' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
          >
            <Book size={20} /> Per-Quiz Rankings
          </button>
        </div>

        {loading ? (
          <div className="text-center text-muted">Loading Leaderboards...</div>
        ) : (
          <div>
            {activeTab === 'global' ? (
              <div className="animate-fade-in">
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--primary)', textAlign: 'center' }}>Top 10 Global Point Earners</h2>
                {renderRanks(globalData, true)}
              </div>
            ) : (
              <div className="animate-fade-in grid-cards">
                {quizzes.map(quiz => (
                  <div key={quiz._id} style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-light)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                      {quiz.title}
                    </h3>
                    {renderRanks(quizData[quiz._id] || [])}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
