import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      navigate('/quizzes'); // Redirect non-admins
      return;
    }
    fetchQuizzes();
  }, [navigate]);

  const fetchQuizzes = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/admin/quizzes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch quizzes');
      const data = await res.json();
      setQuizzes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quiz?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/admin/quizzes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to delete quiz');
      setQuizzes(quizzes.filter(q => q._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="min-h-screen-center"><div className="loader"></div></div>;

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Admin Dashboard</h1>
        <Link to="/admin/quiz/new" className="btn btn-success">
          <PlusCircle size={20} /> Create Quiz
        </Link>
      </div>

      {error ? (
        <div style={{ color: 'var(--danger)', background: 'rgba(239,68,68,0.1)', padding: '1rem', borderRadius: '8px' }}>{error}</div>
      ) : (
        <div className="grid-cards">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="glass-panel animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ marginBottom: '1rem', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }}>{quiz.title}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{quiz.description}</p>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', display: 'inline-block' }}>
                  {quiz.questions?.length || 0} Questions
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                <Link to={`/admin/quiz/edit/${quiz._id}`} className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                  <Edit size={16} /> Edit
                </Link>
                <button onClick={() => handleDelete(quiz._id)} className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem', color: 'var(--danger)' }}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))}
          {quizzes.length === 0 && (
            <div className="glass-panel animate-fade-in" style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center' }}>
              <h3 className="text-muted">No quizzes available.</h3>
              <p className="text-muted" style={{ marginTop: '0.5rem' }}>Create one to get started.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
