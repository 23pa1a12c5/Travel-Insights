import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import {
  HiOutlineCog8Tooth,
  HiOutlineUser,
  HiOutlineBell,
  HiOutlineGlobeAlt,
  HiOutlineShieldCheck,
  HiOutlineTrash,
  HiOutlineArrowRightOnRectangle,
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineComputerDesktop,
  HiOutlinePencil,
  HiOutlineCheck,
  HiOutlineXMark,
  HiOutlineInformationCircle
} from 'react-icons/hi2';
import { motion } from 'framer-motion';

const Settings = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState('');
  const [settings, setSettings] = useState({
    displayName: '',
    email: '',
    notifications: {
      emailNotifications: true,
      pushNotifications: true,
      tripReminders: true,
      weeklyDigest: false
    },
    privacy: {
      profileVisible: true,
      shareTrips: false,
      dataCollection: true
    },
    preferences: {
      theme: 'light',
      language: 'en',
      currency: 'USD',
      dateFormat: 'MM/DD/YYYY',
      timezone: 'auto'
    }
  });

  useEffect(() => {
    if (user) {
      loadUserSettings();
    }
  }, [user]);

  const loadUserSettings = async () => {
    try {
      setLoading(true);
      const userSettingsDoc = await getDoc(doc(db, 'userSettings', user.uid));
      
      if (userSettingsDoc.exists()) {
        const userData = userSettingsDoc.data();
        setSettings(prev => ({
          ...prev,
          ...userData,
          displayName: user.displayName || userData.displayName || '',
          email: user.email || ''
        }));
      } else {
        // Initialize with default settings
        const defaultSettings = {
          ...settings,
          displayName: user.displayName || '',
          email: user.email || ''
        };
        setSettings(defaultSettings);
        await setDoc(doc(db, 'userSettings', user.uid), defaultSettings);
      }
      setTempName(user.displayName || '');
    } catch (error) {
      console.error('Error loading user settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async (newSettings) => {
    try {
      setSaving(true);
      await setDoc(doc(db, 'userSettings', user.uid), newSettings, { merge: true });
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleNotificationChange = (key) => {
    const newSettings = {
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key]
      }
    };
    saveSettings(newSettings);
  };

  const handlePrivacyChange = (key) => {
    const newSettings = {
      ...settings,
      privacy: {
        ...settings.privacy,
        [key]: !settings.privacy[key]
      }
    };
    saveSettings(newSettings);
  };

  const handlePreferenceChange = (key, value) => {
    const newSettings = {
      ...settings,
      preferences: {
        ...settings.preferences,
        [key]: value
      }
    };
    saveSettings(newSettings);
  };

  const handleNameEdit = () => {
    setEditingName(true);
    setTempName(settings.displayName);
  };

  const saveName = async () => {
    try {
      setSaving(true);
      const newSettings = { ...settings, displayName: tempName };
      await saveSettings(newSettings);
      setEditingName(false);
    } catch (error) {
      console.error('Error updating name:', error);
    }
  };

  const cancelNameEdit = () => {
    setEditingName(false);
    setTempName(settings.displayName);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading settings...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-6">
            <HiOutlineCog8Tooth className="text-3xl text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            General Settings
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Customize your travel experience and manage your account preferences
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* Account Information */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiOutlineUser className="text-blue-600 mr-3" />
                Account Information
              </h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Display Name */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
                  {editingName ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your display name"
                      />
                      <button
                        onClick={saveName}
                        disabled={saving}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <HiOutlineCheck className="w-5 h-5" />
                      </button>
                      <button
                        onClick={cancelNameEdit}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <HiOutlineXMark className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">{settings.displayName || 'Not set'}</span>
                      <button
                        onClick={handleNameEdit}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <HiOutlinePencil className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <p className="text-gray-900">{settings.email}</p>
                <p className="text-sm text-gray-500">Email cannot be changed from here</p>
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiOutlineBell className="text-yellow-600 mr-3" />
                Notifications
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {Object.entries({
                emailNotifications: 'Email Notifications',
                pushNotifications: 'Push Notifications',
                tripReminders: 'Trip Reminders',
                weeklyDigest: 'Weekly Travel Digest'
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                    <p className="text-sm text-gray-500">
                      {key === 'emailNotifications' && 'Receive important updates via email'}
                      {key === 'pushNotifications' && 'Get browser notifications'}
                      {key === 'tripReminders' && 'Reminders about upcoming trips'}
                      {key === 'weeklyDigest' && 'Weekly summary of your travel activity'}
                    </p>
                  </div>
                  <motion.button
                    onClick={() => handleNotificationChange(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.notifications[key] ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.notifications[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Privacy & Security */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiOutlineShieldCheck className="text-green-600 mr-3" />
                Privacy & Security
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {Object.entries({
                profileVisible: 'Public Profile',
                shareTrips: 'Share Trip Data',
                dataCollection: 'Analytics & Improvements'
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                    <p className="text-sm text-gray-500">
                      {key === 'profileVisible' && 'Make your profile visible to other users'}
                      {key === 'shareTrips' && 'Allow sharing your trip data for insights'}
                      {key === 'dataCollection' && 'Help us improve the app with usage data'}
                    </p>
                  </div>
                  <motion.button
                    onClick={() => handlePrivacyChange(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.privacy[key] ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.privacy[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Preferences */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiOutlineGlobeAlt className="text-purple-600 mr-3" />
                Preferences
              </h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Theme */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'light', label: 'Light', icon: HiOutlineSun },
                    { value: 'dark', label: 'Dark', icon: HiOutlineMoon },
                    { value: 'system', label: 'System', icon: HiOutlineComputerDesktop }
                  ].map(({ value, label, icon: Icon }) => (
                    <motion.button
                      key={value}
                      onClick={() => handlePreferenceChange('theme', value)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        settings.preferences.theme === value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                      <p className="text-sm font-medium">{label}</p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                <select
                  value={settings.preferences.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="it">Italiano</option>
                </select>
              </div>

              {/* Currency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={settings.preferences.currency}
                  onChange={(e) => handlePreferenceChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                  <option value="AUD">AUD - Australian Dollar</option>
                </select>
              </div>

              {/* Date Format */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                <select
                  value={settings.preferences.dateFormat}
                  onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Account Actions */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-red-200">
            <div className="px-6 py-4 border-b border-red-200">
              <h2 className="text-2xl font-bold text-red-700 flex items-center">
                <HiOutlineInformationCircle className="text-red-600 mr-3" />
                Account Actions
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <h3 className="font-medium text-red-900">Sign Out</h3>
                  <p className="text-sm text-red-700">Sign out of your account on this device</p>
                </div>
                <motion.button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiOutlineArrowRightOnRectangle className="w-5 h-5" />
                  <span>Sign Out</span>
                </motion.button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <h3 className="font-medium text-gray-900">Delete Account</h3>
                  <p className="text-sm text-gray-600">Permanently delete your account and all data</p>
                </div>
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed"
                  disabled
                >
                  <HiOutlineTrash className="w-5 h-5" />
                  <span>Coming Soon</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Save Indicator */}
        {saving && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg"
          >
            Saving...
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Settings;
