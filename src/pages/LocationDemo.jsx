import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useLocationService } from '../services/LocationService';

const LocationDemo = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [savingLocation, setSavingLocation] = useState(false);
  const { location, placeName, loading, error, getCurrentLocation, getLocalTime, saveLocationToFirebase } = useLocationService();

  const handleEnableLocation = async () => {
    try {
      await getCurrentLocation();
      setLocationEnabled(true);
    } catch (err) {
      console.error('Error getting location:', err);
    }
  };

  const handleSaveLocation = async () => {
    if (!location || !user) {
      showNotification('Please enable location and ensure you are logged in', 'error');
      return;
    }

    setSavingLocation(true);
    try {
      // Use the location service's save function instead of duplicating logic
      const success = await saveLocationToFirebase({
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.accuracy,
        placeName: placeName || null,
        timestamp: new Date().toISOString()
      });
      
      if (success) {
        showNotification('Location saved successfully!', 'success');
      } else {
        showNotification('Error saving location. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Error saving location:', error);
      showNotification('Error saving location. Please try again.', 'error');
    } finally {
      setSavingLocation(false);
    }
  };

  const handleGetTime = () => {
    const timeData = getLocalTime();
    console.log('Local Time:', timeData);
    showNotification(`Local Time: ${timeData.localTime}\nTimezone: ${timeData.timezone}`, 'info');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🔒</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-6">Please log in to access location features</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      {/* Header Section */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <button 
              onClick={() => navigate('/travel-insights')}
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Travel Insights
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">Location Services</span>
          </div>

          {/* Page Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mb-6 shadow-lg">
              <span className="text-4xl">📍</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Location Services
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Enable GPS tracking to share your travel location and get local time information
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* GPS Location Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">GPS Location</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Get your current location with high accuracy using GPS technology
                </p>
                <button
                  onClick={handleEnableLocation}
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Getting Location...
                    </>
                  ) : (
                    <>
                      <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Enable GPS Location
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Local Time Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🕒</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Local Time</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Get accurate local time and timezone information for your current location
                </p>
                <button
                  onClick={handleGetTime}
                  className="w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105"
                >
                  <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Get Local Time
                </button>
              </div>
            </div>
          </div>

          {/* Location Display */}
          {location && (
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    📍
                  </span>
                  Your Current Location
                </h3>
                <button
                  onClick={handleSaveLocation}
                  disabled={savingLocation}
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 disabled:opacity-50 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 disabled:transform-none"
                >
                  {savingLocation ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                      </svg>
                      Save Location
                    </>
                  )}
                </button>
              </div>

              {/* Place Information */}
              {placeName && (
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🏙️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {placeName.city && placeName.state
                          ? `${placeName.city}, ${placeName.state}`
                          : placeName.fullAddress?.split(',')[0] || 'Location Found'}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        {placeName.country && (
                          <span className="inline-flex items-center px-3 py-1 bg-white rounded-full">
                            🌍 {placeName.country}
                          </span>
                        )}
                        {placeName.postcode && (
                          <span className="inline-flex items-center px-3 py-1 bg-white rounded-full">
                            📮 {placeName.postcode}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Technical Details */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-gray-200 rounded-lg flex items-center justify-center mr-2">
                    📊
                  </span>
                  Technical Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Latitude:</span>
                      <span className="font-mono text-gray-900">{location.latitude.toFixed(6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Longitude:</span>
                      <span className="font-mono text-gray-900">{location.longitude.toFixed(6)}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Accuracy:</span>
                      <span className="font-mono text-gray-900">±{location.accuracy.toFixed(0)}m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Timestamp:</span>
                      <span className="font-mono text-gray-900">{new Date(location.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-red-200 mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚠️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-2">Location Error</h3>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Information Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                💡
              </span>
              How Location Services Work
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 mt-1">1</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Permission Request</h4>
                    <p className="text-gray-600 text-sm">Browser asks for location access permission</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 mt-1">2</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">GPS Coordinates</h4>
                    <p className="text-gray-600 text-sm">Device GPS provides precise coordinates</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 mt-1">3</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Address Lookup</h4>
                    <p className="text-gray-600 text-sm">Convert coordinates to readable place names</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-sm font-semibold text-green-600 mt-1">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Privacy Protected</h4>
                    <p className="text-gray-600 text-sm">Location data is only saved with your consent</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-sm font-semibold text-green-600 mt-1">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Accurate Results</h4>
                    <p className="text-gray-600 text-sm">High precision GPS with accuracy indicators</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-sm font-semibold text-green-600 mt-1">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Travel Integration</h4>
                    <p className="text-gray-600 text-sm">Saved locations enhance your travel insights</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center">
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
        </div>
      </div>
    </div>
  );
};

export default LocationDemo;