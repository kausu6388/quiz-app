import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import QuizList from './pages/QuizList';
import QuizAttempt from './pages/QuizAttempt';
import AdminDashboard from './pages/AdminDashboard';
import AdminQuizForm from './pages/AdminQuizForm';
import LeaderboardPage from './pages/LeaderboardPage';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/quizzes" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/quizzes/:id" element={<QuizAttempt />} />
        <Route path="/leaderboards" element={<LeaderboardPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/quiz/new" element={<AdminQuizForm />} />
        <Route path="/admin/quiz/edit/:id" element={<AdminQuizForm />} />
      </Routes>
    </Router>
  );
}

export default App;
