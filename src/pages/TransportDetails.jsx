import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const TransportDetails = () => {
  const { option } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [details, setDetails] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const getOptionData = (opt) => {
    const optionData = {
      'bus': {
        label: 'Bus',
        icon: '🚌',
        color: 'from-blue-500 to-indigo-600',
        bgColor: 'from-blue-50 via-indigo-50 to-purple-50',
        description: 'Public bus transportation experience and journey feedback',
        placeholder: 'Share your bus travel experience - route details, comfort level, punctuality, driver behavior, fare pricing, bus condition, fellow passengers, and overall journey satisfaction...'
      },
      'train': {
        label: 'Train',
        icon: '🚂',
        color: 'from-green-500 to-teal-600',
        bgColor: 'from-green-50 via-teal-50 to-emerald-50',
        description: 'Railway journey experience with comfort and efficiency details',
        placeholder: 'Describe your train journey - class of travel, punctuality, cleanliness, food service, staff behavior, scenic views, facilities, and overall travel experience...'
      },
      'auto-taxi': {
        label: 'Auto/Taxi',
        icon: '🚕',
        color: 'from-yellow-500 to-orange-600',
        bgColor: 'from-yellow-50 via-orange-50 to-amber-50',
        description: 'Auto-rickshaw or taxi ride experience and service quality',
        placeholder: 'Tell us about your auto/taxi ride - driver courtesy, vehicle condition, fare negotiation, route knowledge, safety, comfort, and service quality...'
      },
      'walk': {
        label: 'Walk',
        icon: '�',
        color: 'from-emerald-500 to-green-600',
        bgColor: 'from-emerald-50 via-green-50 to-teal-50',
        description: 'Walking experience including routes, safety, and scenery',
        placeholder: 'Share your walking experience - route difficulty, safety conditions, scenic beauty, weather impact, footpath quality, landmarks, and walking duration...'
      },
      'other': {
        label: 'Other',
        icon: '�',
        color: 'from-purple-500 to-pink-600',
        bgColor: 'from-purple-50 via-pink-50 to-rose-50',
        description: 'Alternative transportation mode and unique travel experience',
        placeholder: 'Describe your unique transportation experience - mode of transport, cost, availability, comfort, safety, and any special features or memorable moments...'
      }
    };
    return optionData[opt] || optionData['other'];
  };

  const optionInfo = getOptionData(option);

  const handleSave = async () => {
    if (!details.trim()) {
      showNotification('Please enter transport details', 'error');
      return;
    }
    if (rating === 0) {
      showNotification('Please select a rating', 'error');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'transportChoices'), {
        userId: user.uid,
        option: option,
        details: details.trim(),
        rating: rating,
        createdAt: serverTimestamp()
      });
      showNotification('Transport details saved successfully!', 'success');
      navigate('/travel-mode');
    } catch (error) {
      console.error('Error saving transport details:', error);
      showNotification('Error saving details. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        onClick={() => setRating(star)}
        className={`text-3xl transition-all duration-200 transform hover:scale-110 ${
          star <= rating 
            ? 'text-yellow-400 hover:text-yellow-500' 
            : 'text-gray-300 hover:text-yellow-300'
        }`}
        disabled={loading}
      >
        ★
      </button>
    ));
  };

  const getRatingText = (rating) => {
    const ratingTexts = {
      1: 'Poor - Unsatisfactory experience',
      2: 'Fair - Below average experience',
      3: 'Good - Average experience',
      4: 'Very Good - Above average experience',
      5: 'Excellent - Outstanding experience'
    };
    return ratingTexts[rating] || 'Select a rating';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${optionInfo.bgColor}`}>
      {/* Header Section */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <button 
              onClick={() => navigate('/travel-mode')}
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Travel Mode
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">{optionInfo.label}</span>
          </div>

          {/* Page Header */}
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${optionInfo.color} rounded-full mb-6 shadow-lg`}>
              <span className="text-4xl">{optionInfo.icon}</span>
            </div>
            <h1 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${optionInfo.color} bg-clip-text text-transparent mb-4`}>
              {optionInfo.label} Experience
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {optionInfo.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Form Header */}
            <div className={`bg-gradient-to-r ${optionInfo.color} px-8 py-6`}>
              <h2 className="text-2xl font-bold text-white mb-2">Share Your Travel Experience</h2>
              <p className="text-white/90">Help fellow travelers by sharing your honest feedback and rating</p>
            </div>

            {/* Form Content */}
            <div className="p-8">
              <div className="space-y-8">
                {/* Details Section */}
                <div>
                  <label htmlFor="details" className="block text-lg font-semibold text-gray-900 mb-2">
                    Your {optionInfo.label} Experience
                  </label>
                  <p className="text-gray-600 text-sm mb-4">
                    Share detailed feedback about your transportation experience
                  </p>
                  <div className="relative">
                    <textarea
                      id="details"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={optionInfo.placeholder}
                      className="w-full h-40 p-6 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 resize-none text-gray-900 placeholder-gray-500 text-lg leading-relaxed"
                      disabled={loading}
                    />
                    <div className="absolute bottom-4 right-4 text-sm text-gray-400">
                      {details.length} characters
                    </div>
                  </div>
                </div>

                {/* Rating Section */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-2">
                    Overall Rating
                  </label>
                  <p className="text-gray-600 text-sm mb-4">
                    Rate your overall transportation experience from 1 (poor) to 5 (excellent)
                  </p>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      {renderStars()}
                    </div>
                    <div className="text-center">
                      <p className={`text-lg font-medium ${rating > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
                        {getRatingText(rating)}
                      </p>
                      {rating > 0 && (
                        <p className="text-sm text-gray-600 mt-1">
                          {rating} out of 5 stars
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tips Section */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                      💡
                    </span>
                    Review Guidelines
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Include details about comfort and safety</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Mention punctuality and reliability</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Share information about cost and value</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Comment on service quality and cleanliness</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    onClick={() => navigate('/travel-mode')}
                    className="flex-1 inline-flex items-center justify-center px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 transform hover:scale-105"
                    disabled={loading}
                  >
                    <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Travel Mode
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading || !details.trim() || rating === 0}
                    className={`flex-1 inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r ${optionInfo.color} hover:shadow-lg text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving Experience...
                      </>
                    ) : (
                      <>
                        <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Save Experience
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Your feedback helps improve transportation services and assists fellow travelers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportDetails;