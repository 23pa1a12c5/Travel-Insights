import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] lg:h-[100vh]">
        <picture>
          {/* Desktop Image */}
          <source
            srcSet="/travel.jpg"
            media="(min-width: 1024px)"
          />
          {/* Mobile Image */}
          <img
            src="/travel-in.jpg"
            alt="Travel In"
            className="w-full h-full object-cover"
            style={{ aspectRatio: '3 / 4' }}
          />
        </picture>

        {/* Overlay & Content */}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Share Your Travel Experience
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white mb-8 max-w-3xl">
            Help improve travel infrastructure by sharing your experiences and suggestions with the government
          </p>

          {user ? (
            <Link
              to="/travel-insights"
              className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-3 rounded-lg font-medium transition-colors duration-300"
            >
              Get Started
            </Link>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-white hover:bg-gray-100 text-blue-600 text-lg px-8 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
              Why Share Your Experience?
            </h2>
            <p className="mt-4 text-gray-500 text-base sm:text-lg">
              Your feedback helps shape the future of travel infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-lg p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-full shadow-lg mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Voice Your Opinion</h3>
              <p className="text-gray-500">Share your travel experiences and make your voice heard by government officials</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-lg p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-full shadow-lg mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Improve Infrastructure</h3>
              <p className="text-gray-500">Help identify areas where travel infrastructure needs improvement</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-lg p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-full shadow-lg mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Safe Travel</h3>
              <p className="text-gray-500">Contribute to making travel safer and more enjoyable for everyone</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <div>
              <h3 className="text-lg font-semibold mb-4">TravelInsights</h3>
              <p className="text-sm text-gray-400">
                Your trusted platform for sharing travel experiences and improving travel infrastructure.
              </p>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="/about" className="text-gray-400 hover:text-white">About Us</a></li>
                <li><a href="/explore" className="text-gray-400 hover:text-white">Explore</a></li>
                <li><a href="/contact" className="text-gray-400 hover:text-white">Contact</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.762v2.31h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.324-.593 1.324-1.326V1.326C24 .593 23.407 0 22.675 0z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 1.014-.608 1.794-1.574 2.163-2.723-.949.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124-4.087-.205-7.719-2.165-10.148-5.144-.423.722-.666 1.561-.666 2.457 0 1.697.865 3.197 2.181 4.075-.803-.026-1.56-.247-2.22-.616v.062c0 2.37 1.685 4.348 3.918 4.798-.41.111-.841.171-1.285.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.376 4.604 3.415-1.68 1.319-3.809 2.105-6.102 2.105-.395 0-.779-.023-1.161-.067 2.179 1.396 4.768 2.212 7.557 2.212 9.054 0 14-7.496 14-13.986 0-.21-.005-.423-.015-.633.961-.695 1.8-1.562 2.46-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c-5.488 0-9.937 4.448-9.937 9.937 0 4.389 3.584 8.034 8.207 8.717v-6.164H7.078v-2.553h3.192V9.847c0-3.15 1.917-4.868 4.717-4.868 1.344 0 2.5.1 2.835.145v3.29l-1.945.001c-1.523 0-1.818.723-1.818 1.783v2.338h3.635l-.474 2.553h-3.161V20.9c4.623-.683 8.207-4.328 8.207-8.717 0-5.489-4.449-9.937-9.937-9.937z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-700 pt-4 text-center">
            <p className="text-sm text-gray-500">&copy; 2025 TravelInsights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
