import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

const Profile = () => {
  const { user, updateUserProfile } = useAuth();

  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    location: user?.location || '',
    interests: user?.interests || '',
    phoneNumber: user?.phoneNumber || '',
    traveledAreas: user?.traveledAreas || [],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    trips: 0,
    feedback: 0,
    locations: 0
  });

  useEffect(() => {
    if (user) {
      setFormData({
        displayName: user.displayName || '',
        bio: user.bio || '',
        location: user.location || '',
        interests: user.interests || '',
        phoneNumber: user.phoneNumber || '',
        traveledAreas: user.traveledAreas || [],
      });
      fetchUserStats();
    }
  }, [user]);

  const fetchUserStats = async () => {
    if (!user) return;

    try {
      const collections = ['trips', 'feedback', 'locations'];
      const statsPromises = collections.map(async (collectionName) => {
        const q = query(
          collection(db, collectionName),
          where('userId', '==', user.uid)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.size;
      });

      const [tripsCount, feedbackCount, locationsCount] = await Promise.all(statsPromises);
      
      setStats({
        trips: tripsCount,
        feedback: feedbackCount,
        locations: locationsCount
      });
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTraveledAreasChange = (e) => {
    const areas = e.target.value
      .split('\n')
      .map((area) => area.trim())
      .filter((area) => area !== '');
    setFormData((prev) => ({ ...prev, traveledAreas: areas }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      await updateUserProfile({ displayName: formData.displayName, ...formData });
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
      setIsEditing(false);
      // Refresh stats in case profile changes affect them
      await fetchUserStats();
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ text: 'Error updating profile. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50">
          <h1 className="text-xl font-semibold text-gray-800">Profile Settings</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-1.5 text-sm font-medium rounded-md border border-blue-600 text-blue-600 hover:bg-blue-50 transition"
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {/* Status Message */}
        {message.text && (
          <div
            className={`px-6 py-3 text-sm ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border-b border-green-200'
                : 'bg-red-50 text-red-700 border-b border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Avatar */}
        <div className="flex flex-col items-center py-8">
          <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <p className="mt-3 text-gray-600 font-bold">{user?.displayName || 'User'}</p>
          <p className="mt-1 text-gray-600">{user?.email}</p>
        </div>

        {/* Statistics Section */}
        <div className="px-6 py-4 bg-gray-50 border-t border-b">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Travel Stats</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.trips}</div>
              <div className="text-sm text-gray-600">Trips</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.feedback}</div>
              <div className="text-sm text-gray-600">Feedback</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.locations}</div>
              <div className="text-sm text-gray-600">Locations</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <FormField
              label="Display Name"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              disabled={!isEditing}
            />

            <FormField
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="e.g., Bengaluru, Karnataka"
            />

            <FormField
              label="Phone Number"
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="+91 98765 43210"
            />

            <FormField
              label="Travel Interests"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="e.g., Hill Stations, Heritage"
            />

            <FormField
              label="Bio"
              name="bio"
              type="textarea"
              value={formData.bio}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Tell us about your travel experiences..."
              className="md:col-span-2"
            />

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Places You've Traveled
              </label>
              <textarea
                name="traveledAreas"
                value={formData.traveledAreas.join('\n')}
                onChange={handleTraveledAreasChange}
                disabled={!isEditing}
                rows="4"
                className={`w-full px-3 py-2 border rounded-md ${
                  isEditing
                    ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    : 'bg-gray-50 border-gray-200 text-gray-500'
                }`}
                placeholder="Enter one location per line"
              />
              {!isEditing && formData.traveledAreas.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.traveledAreas.map((area, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

/* Reusable Form Field */
const FormField = ({ label, name, type = 'text', value, onChange, disabled, placeholder, className }) => {
  const InputTag = type === 'textarea' ? 'textarea' : 'input';
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <InputTag
        id={name}
        name={name}
        type={type !== 'textarea' ? type : undefined}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={type === 'textarea' ? 3 : undefined}
        placeholder={disabled ? `No ${label.toLowerCase()} added` : placeholder}
        className={`w-full px-3 py-2 border rounded-md ${
          disabled
            ? 'bg-gray-50 border-gray-200 text-gray-500'
            : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
        }`}
      />
    </div>
  );
};

export default Profile;
