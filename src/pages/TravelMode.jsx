import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TravelMode = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/login');
    return null;
  }

  const options = [
    { 
      id: 'bus', 
      label: 'Bus', 
      icon: '🚌',
      description: 'Comfortable public transportation with affordable fares and scenic routes',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      id: 'train', 
      label: 'Train', 
      icon: '🚂',
      description: 'Fast and efficient rail transport with beautiful countryside views',
      color: 'from-green-500 to-teal-600'
    },
    { 
      id: 'auto-taxi', 
      label: 'Auto/Taxi', 
      icon: '🚕',
      description: 'Convenient door-to-door service with flexible timing and routes',
      color: 'from-yellow-500 to-orange-600'
    },
    { 
      id: 'walk', 
      label: 'Walk', 
      icon: '🚶',
      description: 'Eco-friendly and healthy way to explore local areas at your own pace',
      color: 'from-emerald-500 to-green-600'
    },
    { 
      id: 'other', 
      label: 'Other', 
      icon: '🛺',
      description: 'Alternative transportation modes and unique travel experiences',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const handleOptionClick = (optionId) => {
    navigate(`/transport-details/${optionId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header Section */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4">
            <span className="text-3xl">🚗</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Travel Mode
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose your preferred mode of transportation and share your travel experience
          </p>
        </div>
      </div>

      {/* Transportation Options Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* First row - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {options.slice(0, 3).map((option) => (
              <div key={option.id} className="group cursor-pointer" onClick={() => handleOptionClick(option.id)}>
                <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100 h-full">
                  <div className="text-center">
                    <div className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl">{option.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{option.label}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {option.description}
                    </p>
                    <div className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${option.color} text-white font-semibold rounded-lg transition-all duration-200 transform group-hover:scale-105 shadow-md hover:shadow-lg text-sm`}>
                      Share Experience
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 2 cards centered */}
          <div className="flex justify-center mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full">
              {options.slice(3, 5).map((option) => (
                <div key={option.id} className="group cursor-pointer" onClick={() => handleOptionClick(option.id)}>
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100 h-full">
                    <div className="text-center">
                      <div className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-2xl">{option.icon}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{option.label}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {option.description}
                      </p>
                      <div className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${option.color} text-white font-semibold rounded-lg transition-all duration-200 transform group-hover:scale-105 shadow-md hover:shadow-lg text-sm`}>
                        Share Experience
                        <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back Button Section */}
          <div className="text-center mb-8">
            <button
              onClick={() => navigate('/travel-insights')}
              className="inline-flex items-center px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Travel Insights
            </button>
          </div>

          {/* Transportation Tips Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-3 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transportation Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">🕒</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Plan Ahead</h4>
                  <p className="text-gray-600 text-xs">Check schedules and book tickets in advance</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">🛡️</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Stay Safe</h4>
                  <p className="text-gray-600 text-xs">Keep important documents and emergency contacts handy</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">💰</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Budget Smart</h4>
                  <p className="text-gray-600 text-xs">Compare prices and look for travel discounts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Environmental Impact Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🌱</span>
                </div>
                <h3 className="text-lg font-semibold">Eco-Friendly Travel</h3>
              </div>
              <p className="text-white/90 text-sm">
                Choose sustainable transportation options to reduce your carbon footprint and protect the environment.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🎯</span>
                </div>
                <h3 className="text-lg font-semibold">Smart Route Planning</h3>
              </div>
              <p className="text-white/90 text-sm">
                Plan efficient routes and choose the best transportation mode based on distance, time, and cost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelMode;