import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';
import {
  HiOutlineTrophy,
  HiOutlineGift,
  HiOutlineFire,
  HiOutlineSparkles,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineLockClosed,
  HiOutlineMapPin,
  HiOutlineCurrencyDollar,
  HiOutlineUserGroup,
  HiOutlineCamera,
  HiOutlineHeart,
  HiOutlineStar
} from 'react-icons/hi2';
import { motion } from 'framer-motion';

const Rewards = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [userTokens, setUserTokens] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [userProgress, setUserProgress] = useState({});
  const [claimedRewards, setClaimedRewards] = useState([]);
  const [notification, setNotification] = useState(null);

  const missions = [
    {
      id: 'first_trip',
      title: 'First Journey',
      description: 'Complete your first trip planning',
      requirement: 'trips',
      target: 1,
      reward: 100,
      icon: HiOutlineMapPin,
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 'budget_master',
      title: 'Budget Master',
      description: 'Plan a trip with budget under $1000',
      requirement: 'budgetTrips',
      target: 1,
      reward: 150,
      icon: HiOutlineCurrencyDollar,
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'explorer',
      title: 'Explorer',
      description: 'Visit 3 different destinations',
      requirement: 'destinations',
      target: 3,
      reward: 200,
      icon: HiOutlineTrophy,
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 'social_traveler',
      title: 'Social Traveler',
      description: 'Share your travel experiences',
      requirement: 'shares',
      target: 5,
      reward: 75,
      icon: HiOutlineUserGroup,
      color: 'from-pink-400 to-pink-600'
    },
    {
      id: 'memory_keeper',
      title: 'Memory Keeper',
      description: 'Upload photos from your trips',
      requirement: 'photos',
      target: 10,
      reward: 125,
      icon: HiOutlineCamera,
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      id: 'feedback_hero',
      title: 'Feedback Hero',
      description: 'Provide feedback for 3 trips',
      requirement: 'feedback',
      target: 3,
      reward: 100,
      icon: HiOutlineHeart,
      color: 'from-red-400 to-red-600'
    }
  ];

  useEffect(() => {
    if (user) {
      fetchUserRewards();
      fetchUserProgress();
    }
  }, [user]);

  const fetchUserRewards = async () => {
    try {
      const userRewardsRef = doc(db, 'userRewards', user.uid);
      const userRewardsSnap = await getDoc(userRewardsRef);
      
      if (userRewardsSnap.exists()) {
        const rewardData = userRewardsSnap.data();
        setUserTokens(rewardData.tokens || 0);
        setUserLevel(rewardData.level || 1);
        setClaimedRewards(rewardData.claimedRewards || []);
      } else {
        await setDoc(userRewardsRef, {
          tokens: 0,
          level: 1,
          claimedRewards: [],
          createdAt: new Date()
        });
      }
    } catch (error) {
      console.error('Error fetching user rewards:', error);
    }
  };

  const fetchUserProgress = async () => {
    try {
      const tripsQuery = query(collection(db, 'trips'), where('userId', '==', user.uid));
      const tripsSnapshot = await getDocs(tripsQuery);
      const trips = tripsSnapshot.docs.map(doc => doc.data());

      const feedbackQuery = query(collection(db, 'feedback'), where('userId', '==', user.uid));
      const feedbackSnapshot = await getDocs(feedbackQuery);

      const progress = {
        trips: trips.length,
        destinations: new Set(trips.map(trip => trip.destination)).size,
        budgetTrips: trips.filter(trip => trip.budget && trip.budget < 1000).length,
        feedback: feedbackSnapshot.docs.length,
        shares: Math.floor(Math.random() * 3),
        photos: Math.floor(Math.random() * 8)
      };

      setUserProgress(progress);
    } catch (error) {
      console.error('Error fetching user progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const claimReward = async (missionId, reward) => {
    try {
      if (claimedRewards.includes(missionId)) return;

      const newTokens = userTokens + reward;
      const newLevel = Math.floor(newTokens / 500) + 1;
      const oldLevel = userLevel;
      const updatedClaimed = [...claimedRewards, missionId];

      await setDoc(doc(db, 'userRewards', user.uid), {
        tokens: newTokens,
        level: newLevel,
        claimedRewards: updatedClaimed,
        lastUpdated: new Date()
      }, { merge: true });

      setUserTokens(newTokens);
      setUserLevel(newLevel);
      setClaimedRewards(updatedClaimed);

      showNotification(`Claimed ${reward} tokens!`, 'success');

      if (newLevel > oldLevel) {
        const levelName = getLevelName(newLevel);
        setTimeout(() => {
          showNotification(`Level Up! You've reached ${levelName} status!`, 'levelup');
        }, 1000);
      }

    } catch (error) {
      console.error('Error claiming reward:', error);
      showNotification('Failed to claim reward. Please try again.', 'error');
    }
  };

  const getLevelName = (level) => {
    if (level >= 10) return 'Elite Explorer';
    if (level >= 7) return 'Master Adventurer';
    if (level >= 5) return 'Seasoned Traveler';
    if (level >= 3) return 'Explorer';
    return 'Novice Wanderer';
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const getMissionStatus = (mission) => {
    const progress = userProgress[mission.requirement] || 0;
    const isCompleted = progress >= mission.target;
    const isClaimed = claimedRewards.includes(mission.id);
    
    if (isClaimed) return 'claimed';
    if (isCompleted) return 'available';
    return 'locked';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your rewards...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg border max-w-sm ${
            notification.type === 'success' 
              ? 'bg-green-100 border-green-200 text-green-800' 
              : notification.type === 'levelup'
              ? 'bg-purple-100 border-purple-200 text-purple-800'
              : 'bg-red-100 border-red-200 text-red-800'
          }`}
        >
          <div className="flex items-center space-x-2">
            {notification.type === 'levelup' && <span className="text-xl">🌟</span>}
            {notification.type === 'success' && <span className="text-xl">🎉</span>}
            {notification.type === 'error' && <span className="text-xl">❌</span>}
            <span className="font-medium">{notification.message}</span>
          </div>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent mb-4">
            Rewards Hub
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete missions, earn tokens, and unlock exclusive travel rewards!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiOutlineSparkles className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{userTokens}</h3>
            <p className="text-gray-600">Travel Tokens</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiOutlineStar className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Level {userLevel}</h3>
            <p className="text-gray-600">{getLevelName(userLevel)}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiOutlineCheckCircle className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{claimedRewards.length}</h3>
            <p className="text-gray-600">Missions Completed</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Progress to Level {userLevel + 1}</h3>
            <span className="text-sm text-gray-600">
              {userTokens % 500} / 500 tokens
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full"
              style={{ width: `${(userTokens % 500) / 500 * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Available Missions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {missions.map((mission) => {
              const status = getMissionStatus(mission);
              const progress = userProgress[mission.requirement] || 0;
              const IconComponent = mission.icon;

              return (
                <div
                  key={mission.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 relative overflow-hidden ${
                    status === 'claimed' ? 'opacity-75' : ''
                  }`}
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${mission.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`} />
                  
                  <div className="absolute top-4 right-4">
                    {status === 'claimed' && (
                      <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        ✓ Claimed
                      </div>
                    )}
                    {status === 'available' && (
                      <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                        Ready!
                      </div>
                    )}
                    {status === 'locked' && (
                      <HiOutlineLockClosed className="text-gray-400 text-lg" />
                    )}
                  </div>

                  <div className={`w-12 h-12 bg-gradient-to-r ${mission.color} rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="text-xl text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{mission.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{mission.description}</p>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{Math.min(progress, mission.target)} / {mission.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${mission.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min((progress / mission.target) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <HiOutlineGift className="text-yellow-500" />
                      <span className="font-bold text-gray-900">{mission.reward} tokens</span>
                    </div>
                    
                    {status === 'available' && (
                      <button
                        onClick={() => claimReward(mission.id, mission.reward)}
                        className={`bg-gradient-to-r ${mission.color} text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200`}
                      >
                        Claim
                      </button>
                    )}
                    
                    {status === 'locked' && (
                      <div className="text-gray-400 text-sm flex items-center space-x-1">
                        <HiOutlineClock className="text-sm" />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-center">
            <HiOutlineFire className="text-4xl text-orange-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Keep Exploring!</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              Complete more missions to unlock exclusive rewards, badges, and special travel perks. 
              Your adventure rewards are waiting!
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span>🏆 Achievement Badges</span>
              <span>🎁 Exclusive Rewards</span>
              <span>⭐ Special Perks</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Rewards;