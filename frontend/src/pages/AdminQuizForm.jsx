import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PlusCircle, Trash2, Save, ArrowLeft } from 'lucide-react';

export default function AdminQuizForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswer: '' }
  ]);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      navigate('/quizzes');
      return;
    }

    if (isEditMode) {
      fetchQuiz();
    }
  }, [id, navigate, isEditMode]);

  const fetchQuiz = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/admin/quizzes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch quiz');
      const data = await res.json();
      setTitle(data.title);
      setDescription(data.description || '');
      setQuestions(data.questions?.length ? data.questions : [{ questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
  };

  const handleRemoveQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    // Auto-update correct answer if it matched the old option text
    // Not strictly necessary but good UX if they typo'd an option
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        if (!q.questionText.trim()) return setError(`Question ${i + 1} is missing text.`);
        if (q.options.some(opt => !opt.trim())) return setError(`Question ${i + 1} has empty options.`);
        if (!q.correctAnswer.trim() || !q.options.includes(q.correctAnswer)) {
            return setError(`Question ${i + 1} must have a correct answer selected from its options.`);
        }
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const url = isEditMode ? `http://localhost:5000/api/admin/quizzes/${id}` : 'http://localhost:5000/api/admin/quizzes';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, questions })
      });

      if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.message || 'Failed to save quiz');
      }
      
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen-center"><div className="loader"></div></div>;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <button onClick={() => navigate('/admin')} className="btn btn-secondary" style={{ marginBottom: '2rem', display: 'inline-flex', padding: '0.5rem 1rem' }}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', fontWeight: 700 }}>
          {isEditMode ? 'Edit Quiz' : 'Create New Quiz'}
        </h2>

        {error && <div style={{ color: 'var(--danger)', background: 'rgba(239,68,68,0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Quiz Title</label>
            <input type="text" className="input-field" value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g., Advanced JavaScript Concepts" />
          </div>

          <div className="input-group mb-8">
            <label className="input-label">Description (Optional)</label>
            <textarea className="input-field" value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description of the quiz..." rows="3"></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Questions</h3>
            <button type="button" onClick={handleAddQuestion} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              <PlusCircle size={16} /> Add Question
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
            {questions.map((q, qIndex) => (
              <div key={qIndex} style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--glass-border)', position: 'relative' }}>
                 {questions.length > 1 && (
                    <button type="button" onClick={() => handleRemoveQuestion(qIndex)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.25rem' }}>
                        <Trash2 size={20} />
                    </button>
                 )}
                 <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--primary)' }}>Question {qIndex + 1}</h4>
                 
                 <div className="input-group">
                    <label className="input-label">Question Text</label>
                    <input type="text" className="input-field" value={q.questionText} onChange={e => handleQuestionChange(qIndex, 'questionText', e.target.value)} required placeholder="What is..." />
                 </div>

                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                    {q.options.map((opt, oIndex) => (
                        <div key={oIndex} className="input-group" style={{ marginBottom: 0 }}>
                            <label className="input-label">Option {oIndex + 1}</label>
                            <input type="text" className="input-field" value={opt} onChange={e => handleOptionChange(qIndex, oIndex, e.target.value)} required placeholder={`Option ${oIndex + 1}`} />
                        </div>
                    ))}
                 </div>

                 <div className="input-group mt-4">
                    <label className="input-label" style={{ color: 'var(--success)' }}>Correct Answer</label>
                    <select className="input-field" value={q.correctAnswer} onChange={e => handleQuestionChange(qIndex, 'correctAnswer', e.target.value)} required style={{ background: 'var(--bg-dark)' }}>
                        <option value="" disabled>Select correct answer</option>
                        {q.options.map((opt, oIndex) => (
                            <option key={oIndex} value={opt} disabled={!opt.trim()}>{opt || `Empty Option ${oIndex + 1}`}</option>
                        ))}
                    </select>
                 </div>
              </div>
            ))}
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={saving}>
             {saving ? 'Saving...' : <><Save size={20} /> Save Quiz</>}
          </button>
        </form>
      </div>
    </div>
  );
}
