import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Landing from './pages/Landing';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import CreateAccount from './components/CreateAccount';
import LoginForm from './components/LoginForm';
import { useAuth } from './contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) return <Navigate to="/login" />;

  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;

  return <>{children}</>;
};

// Visitors who aren't logged in see the welcome page; logged-in users see the events.
const LandingOrHome: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return user ? <Home /> : <Landing />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingOrHome />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
