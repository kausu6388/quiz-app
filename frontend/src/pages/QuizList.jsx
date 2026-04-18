import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Clock, CheckCircle, Trophy, Medal } from 'lucide-react';

export default function QuizList() {
  const navigate = useNavigate();

  // Fixing the empty initialization
  const [quizList, setQuizList] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        
        // Fetch Quizzes
        const quizRes = await fetch('http://localhost:5000/api/quizzes', { headers });
        const quizData = await quizRes.json();
        
        // Fetch Attempts
        const attemptRes = await fetch('http://localhost:5000/api/attempts/history/my-attempts', { headers });
        const attemptData = await attemptRes.json();

        const qData = Array.isArray(quizData) ? quizData : [];
        
        setQuizList(qData);
        setAttempts(Array.isArray(attemptData) ? attemptData : []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) return <div className="min-h-screen-center"><div className="text-muted">Loading Quizzes...</div></div>;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Available Quizzes</h1>
      </div>

      {quizList.length === 0 ? (
        <div className="glass-panel text-center" style={{ padding: '3rem' }}>
          <p className="text-muted" style={{ fontSize: '1.25rem' }}>No quizzes available at the moment.</p>
        </div>
      ) : (
        <div className="grid-cards mb-8">
          {quizList.map((quiz) => {
            const attempt = attempts.find(a => a.quiz?._id === quiz._id);
            return (
              <div key={quiz._id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{quiz.title}</h3>
                <p className="text-muted" style={{ marginBottom: '1.5rem', flexGrow: 1 }}>{quiz.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <span className="text-muted" style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <BrainCircuit size={16} /> {quiz.questions?.length || 0} Questions
                  </span>
                  {attempt ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span className="text-success" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                        <CheckCircle size={16} /> Score: {attempt.score}/{attempt.totalQuestions}
                      </span>
                      <Link to={`/quizzes/${quiz._id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                        Retake
                      </Link>
                    </div>
                  ) : (
                    <Link to={`/quizzes/${quiz._id}`} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                      Attempt Quiz
                    </Link>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}
      
      {attempts.length > 0 && (
        <>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', marginTop: '3rem' }}>Your Stats</h2>
          <div className="grid-cards mb-8">
            <div className="glass-panel text-center" style={{ padding: '1.5rem' }}>
              <p className="text-muted" style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Total Attempts</p>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: 0, fontWeight: 800 }}>{attempts.length}</h3>
            </div>
            <div className="glass-panel text-center" style={{ padding: '1.5rem' }}>
              <p className="text-muted" style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Average Score</p>
              <h3 style={{ fontSize: '2.5rem', color: '#10b981', margin: 0, fontWeight: 800 }}>
                {Math.round((attempts.reduce((acc, curr) => acc + (curr.score / curr.totalQuestions), 0) / attempts.length) * 100) || 0}%
              </h3>
            </div>
            <div className="glass-panel text-center" style={{ padding: '1.5rem' }}>
              <p className="text-muted" style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Best Score</p>
              <h3 style={{ fontSize: '2.5rem', color: '#fbbf24', margin: 0, fontWeight: 800 }}>
                {Math.round(Math.max(...attempts.map(a => (a.score / a.totalQuestions) * 100))) || 0}%
              </h3>
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Your History</h2>
          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem 1.5rem' }}>Quiz Title</th>
                  <th style={{ padding: '1rem 1.5rem' }}>Date</th>
                  <th style={{ padding: '1rem 1.5rem' }}>Score</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map(attempt => (
                  <tr key={attempt._id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '1rem 1.5rem' }}>{attempt.quiz?.title || 'Unknown Quiz'}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{new Date(attempt.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        background: attempt.score === attempt.totalQuestions ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                        color: attempt.score === attempt.totalQuestions ? 'var(--success)' : 'var(--primary)',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 600
                      }}>
                        {attempt.score}/{attempt.totalQuestions}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
