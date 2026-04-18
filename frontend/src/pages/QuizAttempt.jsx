import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Trophy, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const answersRef = useRef(answers);
  useEffect(() => { answersRef.current = answers; }, [answers]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchQuiz = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/quizzes/${id}`);
        const data = await res.json();
        if (res.ok) {
          setQuiz(data);
          setTimeLeft(data.questions?.length * 60 || 600); // 1 minute per question
        }
      } catch (error) {
        console.error('Error fetching quiz:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  const handleSelectOption = (option) => {
    const currentQId = quiz.questions[currentQuestionIndex]._id;
    const existing = answers.find(a => a.questionId === currentQId);
    
    if (existing) {
      setAnswers(answers.map(a => a.questionId === currentQId ? { ...a, selectedOption: option } : a));
    } else {
      setAnswers([...answers, { questionId: currentQId, selectedOption: option }]);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = async (isAutoSubmit = false) => {
    const currentAnswers = answersRef.current;
    const isAuto = isAutoSubmit === true;
    
    if (!isAuto && currentAnswers.length < quiz.questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/attempts/${id}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ answers: currentAnswers }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data.attempt);
        setAnalysis(data.analysis);
      } else {
        alert(data.message || 'Submission failed');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (timeLeft === null || submitting || result) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft === null, submitting, result]);

  useEffect(() => {
    if (timeLeft === 0 && !submitting && !result) {
      handleSubmit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, submitting, result]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) return <div className="min-h-screen-center"><div className="text-muted">Loading Quiz...</div></div>;
  if (!quiz) return <div className="min-h-screen-center text-center"><h2>Quiz not found!</h2></div>;

  if (result) {
    const accuracy = Math.round((result.score / result.totalQuestions) * 100) || 0;
    return (
      <div className="min-h-screen-center" style={{ paddingTop: '4rem', paddingBottom: '4rem', alignItems: 'flex-start' }}>
        <div className="container" style={{ maxWidth: '800px', width: '100%' }}>
          
          <div className="glass-panel text-center animate-fade-in" style={{ padding: '3rem', marginBottom: '2rem' }}>
            <Trophy size={64} className="text-primary mb-4" style={{ margin: '0 auto', display: 'block' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Quiz Completed!</h2>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '2.5rem' }}>
              <div>
                <p className="text-muted" style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Total Score</p>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-light)' }}>{result.score} <span style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>/ {result.totalQuestions}</span></p>
              </div>
              <div>
                <p className="text-muted" style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Accuracy</p>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>{accuracy}%</p>
              </div>
            </div>

            <button onClick={() => navigate('/quizzes')} className="btn" style={{ maxWidth: '300px', width: '100%' }}>
              Back to Quizzes
            </button>
          </div>

          {analysis && analysis.length > 0 && (
            <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Detailed Analysis</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {analysis.map((item, idx) => (
                  <div key={item.questionId} style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    borderLeft: `4px solid ${item.isCorrect ? '#10b981' : '#ef4444'}`,
                    borderRight: '1px solid var(--glass-border)',
                    borderTop: '1px solid var(--glass-border)',
                    borderBottom: '1px solid var(--glass-border)',
                    borderRadius: '8px', 
                    padding: '1.5rem' 
                  }}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ marginTop: '0.25rem' }}>
                        {item.isCorrect ? <CheckCircle color="#10b981" size={20} /> : <XCircle color="#ef4444" size={20} />}
                      </div>
                      <h4 style={{ fontSize: '1.1rem', lineHeight: 1.4, margin: 0, fontWeight: 500 }}>
                        {idx + 1}. {item.questionText}
                      </h4>
                    </div>
                    <div style={{ paddingLeft: '2.5rem' }}>
                      <p style={{ marginBottom: '0.5rem', fontSize: '0.95rem', color: item.isCorrect ? '#10b981' : '#ef4444' }}>
                        <span className="text-muted" style={{ marginRight: '0.5rem' }}>Your Answer:</span> 
                        {item.userAnswer || 'Skipped'}
                      </p>
                      {!item.isCorrect && (
                        <p style={{ fontSize: '0.95rem', color: '#10b981' }}>
                          <span className="text-muted" style={{ marginRight: '0.5rem' }}>Correct Answer:</span> 
                          {item.correctAnswer}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const selectedAnswer = answers.find(a => a.questionId === currentQuestion._id)?.selectedOption;

  return (
    <div className="min-h-screen-center animate-fade-in" style={{ alignItems: 'flex-start', paddingTop: '4rem' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>{quiz.title}</h1>
            <p className="text-muted">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {timeLeft !== null && (
              <div style={{ 
                background: timeLeft <= 60 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.1)', 
                color: timeLeft <= 60 ? '#ef4444' : 'inherit', 
                padding: '0.5rem 1rem', 
                borderRadius: '20px', 
                fontWeight: 600, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                transition: 'all 0.3s' 
              }}>
                <Clock size={16} /> {formatTime(timeLeft)}
              </div>
            )}
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1.5rem', borderRadius: '20px', fontWeight: 600 }}>
              {Math.round(((currentQuestionIndex) / quiz.questions.length) * 100)}% Completed
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: 1.4 }}>
            {currentQuestion.questionText}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(option)}
                style={{
                  background: selectedAnswer === option ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${selectedAnswer === option ? 'var(--primary)' : 'var(--glass-border)'}`,
                  color: 'var(--text-light)',
                  padding: '1.25rem',
                  borderRadius: '12px',
                  textAlign: 'left',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <div style={{
                  width: '24px', height: '24px', borderRadius: '50%', border: `2px solid ${selectedAnswer === option ? 'var(--primary)' : 'var(--text-muted)'}`,
                  marginRight: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: selectedAnswer === option ? 'var(--primary)' : 'transparent'
                }}>
                  {selectedAnswer === option && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fff' }}></div>}
                </div>
                {option}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '3rem' }}>
            {currentQuestionIndex < quiz.questions.length - 1 ? (
              <button 
                className="btn" 
                onClick={handleNext} 
                disabled={!selectedAnswer}
                style={{ opacity: !selectedAnswer ? 0.5 : 1 }}
              >
                Next Question <ArrowRight size={18} />
              </button>
            ) : (
              <button 
                className={`btn ${selectedAnswer ? 'btn-success' : ''}`}
                onClick={() => handleSubmit(false)} 
                disabled={submitting}
                style={{ opacity: !selectedAnswer ? 0.5 : 1 }}
              >
                {submitting ? 'Submitting...' : 'Submit Quiz'}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
