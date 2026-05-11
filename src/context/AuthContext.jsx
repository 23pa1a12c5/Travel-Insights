import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up function
  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Login function
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Logout function
  const logout = () => {
    return signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Get additional profile data from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const additionalData = userDoc.data() || {};
        setUser({ ...user, ...additionalData });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Update user profile
  const updateUserProfile = async (profileData) => {
    if (auth.currentUser) {
      const { displayName, ...additionalData } = profileData;
      
      // Update displayName in Firebase Auth
      if (displayName) {
        await updateProfile(auth.currentUser, { displayName });
      }

      // Update additional data in Firestore
      await setDoc(doc(db, 'users', auth.currentUser.uid), {
        ...additionalData,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      // Update local user state
      setUser(prev => ({
        ...prev,
        ...profileData
      }));
    }
  };

  const value = {
    user,
    signup,
    login,
    logout,
    loading,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;