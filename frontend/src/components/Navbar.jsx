import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="glass-nav">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
          <BookOpen />
          <span>QuizVault</span>
        </Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {token ? (
            <>
              <span className="text-muted" style={{ marginRight: '1rem' }}>Welcome, {user?.name}</span>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-primary" style={{ fontWeight: 600 }}>Admin</Link>
              )}
              <button onClick={(e) => {
                e.preventDefault();
                if (window.location.pathname === '/quizzes') {
                  window.location.reload();
                } else {
                  navigate('/quizzes');
                }
              }} className="text-light" style={{ fontWeight: 500, background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', padding: 0, color: 'var(--text-light)', fontFamily: 'inherit' }}>
                Quizzes
              </button>
              <Link to="/leaderboards" className="text-light" style={{ fontWeight: 500, padding: '0.5rem 1rem' }}>Leaderboards</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-light" style={{ fontWeight: 500 }}>Login</Link>
              <Link to="/register" className="btn" style={{ padding: '0.5rem 1rem' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
