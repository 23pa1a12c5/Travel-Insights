import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const useLocationService = () => {
  const [location, setLocation] = useState(null);
  const [placeName, setPlaceName] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Function to save location to Firebase
  const saveLocationToFirebase = async (locationData) => {
    try {
      if (!user?.uid) {
        console.error('User not authenticated');
        setError('User not authenticated');
        return false;
      }

      const docData = {
        userId: user.uid,
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        accuracy: locationData.accuracy,
        timestamp: locationData.timestamp,
        placeName: locationData.placeName || null,
        createdAt: new Date()
      };

      await addDoc(collection(db, 'userLocations'), docData);
      console.log('Location saved to Firebase successfully');
      return true;
    } catch (error) {
      console.error('Error saving location to Firebase:', error);
      setError(`Failed to save location data: ${error.message}`);
      return false;
    }
  };

  // Function to get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
          userId: user?.uid
        };

        setLocation(locationData);

        // Get place name from coordinates
        const placeInfo = await reverseGeocode(
          position.coords.latitude,
          position.coords.longitude
        );
        setPlaceName(placeInfo);

        setLoading(false);

        // Save to Firebase with place name
        const dataToSave = {
          ...locationData,
          placeName: placeInfo
        };
        saveLocationToFirebase(dataToSave);
      },
      (error) => {
        setLoading(false);
        switch(error.code) {
          case error.PERMISSION_DENIED:
            setError('User denied the request for Geolocation');
            break;
          case error.POSITION_UNAVAILABLE:
            setError('Location information is unavailable');
            break;
          case error.TIMEOUT:
            setError('The request to get user location timed out');
            break;
          default:
            setError('An unknown error occurred');
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  // Function to reverse geocode coordinates to place name
  const reverseGeocode = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'TravelInsights/1.0'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to get location details');
      }

      const data = await response.json();

      if (data && data.display_name) {
        return {
          fullAddress: data.display_name,
          city: data.address?.city || data.address?.town || data.address?.village,
          state: data.address?.state,
          country: data.address?.country,
          postcode: data.address?.postcode
        };
      }

      return null;
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return null;
    }
  };

  // Function to watch position (continuous tracking)
  const watchLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
          userId: user?.uid
        };
        setLocation(locationData);
      },
      (error) => {
        setError('Error watching location: ' + error.message);
      }
    );

    // Return watchId to stop watching later
    return watchId;
  };

  // Get user's local time
  const getLocalTime = () => {
    const now = new Date();
    return {
      localTime: now.toLocaleTimeString(),
      localDate: now.toLocaleDateString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      timestamp: now.toISOString()
    };
  };

  return {
    location,
    placeName,
    loading,
    error,
    getCurrentLocation,
    watchLocation,
    getLocalTime,
    saveLocationToFirebase
  };
};

export { useLocationService };