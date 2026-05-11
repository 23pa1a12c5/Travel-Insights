import { useState } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import ErrorMessage from '../components/ErrorMessage';
import { FaStar, FaMapMarkerAlt, FaPencilAlt, FaLightbulb } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const StarRating = ({ rating, onRatingChange }) => {
  const [hover, setHover] = useState(null);

  return (
    <div className="flex space-x-2">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <motion.button
            key={index}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="focus:outline-none"
            onClick={() => onRatingChange({ target: { name: 'rating', value: String(ratingValue) }})}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(null)}
          >
            <FaStar
              className={`h-8 w-8 ${
                ratingValue <= (hover || rating)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </motion.button>
        );
      })}
    </div>
  );
};

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    location: '',
    experience: '',
    rating: '0', // Default star rating set to 0
    suggestions: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'feedback'), {
        userId: auth.currentUser.uid,
        location: formData.location,
        experience: formData.experience,
        rating: parseInt(formData.rating),
        suggestions: formData.suggestions,
        createdAt: new Date().toISOString()
      });

      setSuccess(true);
      setFormData({
        location: '',
        experience: '',
        rating: '0',
        suggestions: ''
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="bg-white py-8 px-6 shadow-lg rounded-xl sm:px-10">
          <motion.h2
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold mb-8 text-center text-gray-800 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"
          >
            Share Your Travel Experience
          </motion.h2>
          
          <AnimatePresence>
            {error && <ErrorMessage message={error} />}
            {success && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-6 bg-green-50 rounded-lg border border-green-200"
              >
                <div className="flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <svg className="w-16 h-16 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </motion.div>
                </div>
                <p className="text-green-800 text-center text-lg font-medium">Thank you for sharing your experience!</p>
                <p className="text-green-600 text-center mt-2">Your feedback helps improve travel experiences for everyone.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-8">
            <motion.div
              whileHover={{ y: -2 }}
              className="group"
            >
              <label htmlFor="location" className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaMapMarkerAlt className="mr-2 text-blue-500" />
                Travel Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Paris, France"
                className="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="group"
            >
              <label htmlFor="experience" className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaPencilAlt className="mr-2 text-blue-500" />
                Travel Experience
              </label>
              <textarea
                id="experience"
                name="experience"
                required
                rows={4}
                value={formData.experience}
                onChange={handleChange}
                placeholder="Tell us about your journey..."
                className="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="group"
            >
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaStar className="mr-2 text-blue-500" />
                Rate Your Experience
              </label>
              <StarRating rating={parseInt(formData.rating)} onRatingChange={handleChange} />
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="group"
            >
              <label htmlFor="suggestions" className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaLightbulb className="mr-2 text-blue-500" />
                Suggestions for Improvement
              </label>
              <textarea
                id="suggestions"
                name="suggestions"
                required
                rows={4}
                value={formData.suggestions}
                onChange={handleChange}
                placeholder="What could be improved?"
                className="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-lg text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : null}
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default FeedbackForm;