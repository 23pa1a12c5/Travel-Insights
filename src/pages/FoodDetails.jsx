import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const FoodDetails = () => {
  const { option } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const getOptionData = (opt) => {
    const optionData = {
      'kerala-meals': {
        label: 'Kerala Meals',
        icon: '🍛',
        color: 'from-green-500 to-emerald-600',
        bgColor: 'from-green-50 via-emerald-50 to-teal-50',
        description: 'Traditional Kerala cuisine with authentic flavors',
        placeholder: 'Describe your Kerala meal preferences, favorite dishes, spice levels, or any dietary requirements...'
      },
      'tea-snacks': {
        label: 'Tea and Snacks',
        icon: '☕',
        color: 'from-amber-500 to-orange-600',
        bgColor: 'from-amber-50 via-orange-50 to-yellow-50',
        description: 'Perfect tea time combinations and snack preferences',
        placeholder: 'Share your favorite tea varieties, preferred snacks, timing preferences, or special combinations...'
      },
      'street-food': {
        label: 'Street Food',
        icon: '🌮',
        color: 'from-red-500 to-pink-600',
        bgColor: 'from-red-50 via-pink-50 to-rose-50',
        description: 'Local street food favorites and must-try delicacies',
        placeholder: 'Tell us about your favorite street foods, spice tolerance, hygiene preferences, or local recommendations...'
      },
      'juice-corner': {
        label: 'Juice Corner',
        icon: '🥤',
        color: 'from-blue-500 to-cyan-600',
        bgColor: 'from-blue-50 via-cyan-50 to-sky-50',
        description: 'Fresh juices and healthy beverage choices',
        placeholder: 'Mention your favorite fruits, juice combinations, health preferences, or seasonal choices...'
      },
      'other': {
        label: 'Other',
        icon: '🍽️',
        color: 'from-purple-500 to-indigo-600',
        bgColor: 'from-purple-50 via-indigo-50 to-violet-50',
        description: 'Unique culinary experiences and special dietary needs',
        placeholder: 'Describe any other food preferences, dietary restrictions, special occasions, or unique requirements...'
      }
    };
    return optionData[opt] || optionData['other'];
  };

  const optionInfo = getOptionData(option);

  const handleSave = async () => {
    if (!details.trim()) {
      showNotification('Please enter food details', 'error');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'foodChoices'), {
        userId: user.uid,
        option: option,
        details: details.trim(),
        createdAt: serverTimestamp()
      });
      showNotification('Food details saved successfully!', 'success');
      navigate('/food-choices');
    } catch (error) {
      console.error('Error saving food details:', error);
      showNotification('Error saving details. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${optionInfo.bgColor}`}>
      {/* Header Section */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <button 
              onClick={() => navigate('/food-choices')}
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Food Choices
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
              {optionInfo.label}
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
              <h2 className="text-2xl font-bold text-white mb-2">Share Your Preferences</h2>
              <p className="text-white/90">Tell us about your {optionInfo.label.toLowerCase()} preferences to get personalized recommendations</p>
            </div>

            {/* Form Content */}
            <div className="p-8">
              <div className="space-y-6">
                {/* Input Label */}
                <div>
                  <label htmlFor="details" className="block text-lg font-semibold text-gray-900 mb-2">
                    Your {optionInfo.label} Details
                  </label>
                  <p className="text-gray-600 text-sm mb-4">
                    The more details you provide, the better recommendations we can offer!
                  </p>
                </div>

                {/* Textarea */}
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

                {/* Tips Section */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                      💡
                    </span>
                    Helpful Tips
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Include specific dishes or flavors you enjoy</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Mention any dietary restrictions or allergies</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Share your spice preference level</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>Add budget or timing preferences</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    onClick={() => navigate('/food-choices')}
                    className="flex-1 inline-flex items-center justify-center px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 transform hover:scale-105"
                    disabled={loading}
                  >
                    <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Choices
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading || !details.trim()}
                    className={`flex-1 inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r ${optionInfo.color} hover:shadow-lg text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving Details...
                      </>
                    ) : (
                      <>
                        <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Save & Continue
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
              Your preferences are saved securely and will help us provide better recommendations
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;