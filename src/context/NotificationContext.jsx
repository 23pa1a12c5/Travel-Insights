import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const hideNotification = () => {
    setNotification(null);
  };

  return (
    <NotificationContext.Provider value={{ showNotification, hideNotification }}>
      {children}
      
      {/* Global Notification Component */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '50%' }}
            animate={{ opacity: 1, y: 0, x: '50%' }}
            exit={{ opacity: 0, y: -50, x: '50%' }}
            className="fixed top-4 right-4 transform -translate-x-1/2 z-50"
          >
            <div
              className={`
                px-6 py-3 rounded-lg shadow-lg flex items-center space-x-3 min-w-72 max-w-96
                ${
                  notification.type === 'success' 
                    ? 'bg-green-500 text-white' 
                    : notification.type === 'levelup'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                    : notification.type === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-blue-500 text-white'
                }
              `}
            >
              {notification.type === 'levelup' && <span className="text-xl">🌟</span>}
              {notification.type === 'success' && <span className="text-xl">🎉</span>}
              {notification.type === 'error' && <span className="text-xl">❌</span>}
              {notification.type === 'info' && <span className="text-xl">ℹ️</span>}
              <span className="font-medium">{notification.message}</span>
              <button
                onClick={hideNotification}
                className="ml-auto text-white hover:text-gray-200 text-lg"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </NotificationContext.Provider>
  );
};