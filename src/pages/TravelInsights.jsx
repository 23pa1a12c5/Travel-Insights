import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TravelInsights = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChoiceClick = (choice) => {
    switch (choice) {
      case 'food':
        navigate('/food-choices');
        break;
      case 'stay':
        navigate('/stay-options');
        break;
      case 'transportation':
        navigate('/travel-mode');
        break;
      case 'location':
        navigate('/location-demo');
        break;
      case 'summary':
        navigate('/travel-summary');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Mobile View */}
      <div className="lg:hidden py-8 px-4 sm:px-6">
        <div className="max-w-md mx-auto">
          {/* Mobile Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
              <span className="text-3xl">✨</span>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              TravelInsights
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Discover, plan, and share your perfect travel experiences
            </p>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-4 mb-8">
            {/* Food Card */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🍽️</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Food Experience</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Discover local cuisines and culinary experiences
                  </p>
                  <button
                    onClick={() => handleChoiceClick('food')}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 text-sm"
                  >
                    Explore Food
                  </button>
                </div>
              </div>
            </div>

            {/* Stay Card */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🏨</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Accommodation</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Find perfect places to stay that suit your style
                  </p>
                  <button
                    onClick={() => handleChoiceClick('stay')}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 text-sm"
                  >
                    Find Stays
                  </button>
                </div>
              </div>
            </div>

            {/* Transportation Card */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🚗</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Transportation</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Choose your ideal way to travel and plan routes
                  </p>
                  <button
                    onClick={() => handleChoiceClick('transportation')}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 text-sm"
                  >
                    Plan Route
                  </button>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Location Services</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Enable GPS for personalized recommendations
                  </p>
                  <button
                    onClick={() => handleChoiceClick('location')}
                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 text-sm"
                  >
                    Enable GPS
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Summary Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready for Your Travel Summary?</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Generate your personalized travel summary with recommendations and insights
              </p>
              <button
                onClick={() => handleChoiceClick('summary')}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Generate Travel Summary →
              </button>
            </div>
          </div>

          {/* Mobile Features Section */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center space-x-4 bg-white rounded-xl p-4 shadow-md border border-gray-100">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🎯</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Personalized</h3>
                <p className="text-gray-600 text-sm">Tailored recommendations for you</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 bg-white rounded-xl p-4 shadow-md border border-gray-100">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🔒</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Secure</h3>
                <p className="text-gray-600 text-sm">Your data is safely protected</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 bg-white rounded-xl p-4 shadow-md border border-gray-100">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-lg">📱</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Responsive</h3>
                <p className="text-gray-600 text-sm">Access anywhere, any device</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block min-h-screen py-16 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              TravelInsights
            </h1>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover, plan, and share your perfect travel experiences with our comprehensive travel companion
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
            {/* Food Card */}
            <div className="group h-full">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 h-full flex flex-col">
                <div className="text-center flex-1 flex flex-col">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">🍽️</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Food Experience</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    Discover local cuisines, restaurants, and culinary experiences that make your journey memorable
                  </p>
                  <button
                    onClick={() => handleChoiceClick('food')}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 mt-auto"
                  >
                    Explore Food
                  </button>
                </div>
              </div>
            </div>

            {/* Stay Card */}
            <div className="group h-full">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 h-full flex flex-col">
                <div className="text-center flex-1 flex flex-col">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">🏨</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Accommodation</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    Find the perfect place to stay, from luxury hotels to cozy homestays that suit your style
                  </p>
                  <button
                    onClick={() => handleChoiceClick('stay')}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 mt-auto"
                  >
                    Find Stays
                  </button>
                </div>
              </div>
            </div>

            {/* Transportation Card */}
            <div className="group h-full">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 h-full flex flex-col">
                <div className="text-center flex-1 flex flex-col">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">🚗</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Transportation</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    Choose your ideal way to travel, from local transport to scenic routes and everything in between
                  </p>
                  <button
                    onClick={() => handleChoiceClick('transportation')}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 mt-auto"
                  >
                    Plan Route
                  </button>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="group h-full">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100 h-full flex flex-col">
                <div className="text-center flex-1 flex flex-col">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">📍</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Location Services</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    Enable location tracking to get personalized recommendations and share your journey
                  </p>
                  <button
                    onClick={() => handleChoiceClick('location')}
                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 mt-auto"
                  >
                    Enable GPS
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <div className="text-center">
            <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100 max-w-4xl mx-auto">
              <div className="mb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-3xl">✨</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Create Your Travel Summary?</h2>
                <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  Once you've explored all the options above, generate your personalized travel summary with recommendations and insights
                </p>
              </div>
              
              <button
                onClick={() => handleChoiceClick('summary')}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-xl text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Generate Travel Summary →
              </button>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized</h3>
              <p className="text-gray-600">Tailored recommendations based on your preferences and travel style</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure</h3>
              <p className="text-gray-600">Your travel data is safely stored and only accessible to you</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Responsive</h3>
              <p className="text-gray-600">Access your travel insights anywhere, on any device</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelInsights;