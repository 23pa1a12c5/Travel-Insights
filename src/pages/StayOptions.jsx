import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const StayOptions = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/login');
    return null;
  }

  const options = [
    { 
      id: 'taj-gateway', 
      label: 'Taj Gateway',
      description: 'Luxury hotels and premium accommodations with world-class amenities',
      icon: '🏨',
      color: 'from-purple-500 to-indigo-600'
    },
    { 
      id: 'homestay', 
      label: 'Homestay',
      description: 'Cozy home experiences with local families and authentic hospitality',
      icon: '🏡',
      color: 'from-green-500 to-teal-600'
    },
    { 
      id: 'hostel-pg', 
      label: 'Hostel/PG',
      description: 'Budget-friendly shared accommodations perfect for travelers',
      icon: '🏠',
      color: 'from-blue-500 to-cyan-600'
    },
    { 
      id: 'other', 
      label: 'Other',
      description: 'Unique accommodations and alternative stay experiences',
      icon: '🏕️',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const handleOptionClick = (optionId) => {
    navigate(`/stay-details/${optionId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header Section */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mb-4">
            <span className="text-3xl">🏨</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Where Did You Stay?
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Share your accommodation experience and help others discover great places to stay
          </p>
        </div>
      </div>

      {/* Stay Options Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {options.map((option) => (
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

          {/* Stay Tips Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-3 bg-indigo-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Accommodation Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">⭐</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Check Reviews</h4>
                  <p className="text-gray-600 text-xs">Read recent guest reviews for authentic experiences</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">📍</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Location Matters</h4>
                  <p className="text-gray-600 text-xs">Consider proximity to attractions and transport</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">💰</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Value for Money</h4>
                  <p className="text-gray-600 text-xs">Compare amenities with pricing for best deals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🌟</span>
                </div>
                <h3 className="text-lg font-semibold">Rate Your Stay</h3>
              </div>
              <p className="text-white/90 text-sm">
                Help fellow travelers by sharing honest reviews and ratings of your accommodation experience.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-6 text-white">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">📸</span>
                </div>
                <h3 className="text-lg font-semibold">Share Photos</h3>
              </div>
              <p className="text-white/90 text-sm">
                Upload photos of your accommodation to give others a visual preview of what to expect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StayOptions;