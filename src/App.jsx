import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AddTrip from './pages/AddTrip';
import Signup from './pages/Signup';
import Home from './pages/Home';
import About from './pages/About';
import Rewards from './pages/Rewards';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import TravelInsights from './pages/TravelInsights';
import FoodChoices from './pages/FoodChoices';
import FoodDetails from './pages/FoodDetails';
import StayOptions from './pages/StayOptions';
import StayDetails from './pages/StayDetails';
import TravelMode from './pages/TravelMode';
import TransportDetails from './pages/TransportDetails';
import LocationDemo from './pages/LocationDemo';
import TravelSummary from './pages/TravelSummary';
import FeedbackForm from './pages/FeedbackForm';
import Statistics from './pages/Statistics';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<LoginRedirect />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/add-trip" element={<ProtectedRoute><AddTrip /></ProtectedRoute>} />
            <Route path="/travel-insights" element={<ProtectedRoute><TravelInsights /></ProtectedRoute>} />
            <Route path="/travel-summary" element={<ProtectedRoute><TravelSummary /></ProtectedRoute>} />
            <Route path="/statistics" element={<ProtectedRoute><Statistics /></ProtectedRoute>} />
            <Route path="/food-choices" element={<ProtectedRoute><FoodChoices /></ProtectedRoute>} />
            <Route path="/food-details/:option" element={<ProtectedRoute><FoodDetails /></ProtectedRoute>} />
            <Route path="/stay-options" element={<ProtectedRoute><StayOptions /></ProtectedRoute>} />
            <Route path="/stay-details/:option" element={<ProtectedRoute><StayDetails /></ProtectedRoute>} />
            <Route path="/travel-mode" element={<ProtectedRoute><TravelMode /></ProtectedRoute>} />
            <Route path="/transport-details/:option" element={<ProtectedRoute><TransportDetails /></ProtectedRoute>} />
            <Route path="/location-demo" element={<ProtectedRoute><LocationDemo /></ProtectedRoute>} />
            <Route path="/feedback" element={<ProtectedRoute><FeedbackForm /></ProtectedRoute>} />
            <Route path="/rewards" element={<ProtectedRoute><Rewards /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}


// Redirect to dashboard after login
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function LoginRedirect() {
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);
  return <Login />;
}

export default App
