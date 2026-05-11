import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';
import {
  HiOutlineChartBarSquare,
  HiOutlineCurrencyDollar,
  HiOutlineMapPin,
  HiOutlineCalendarDays,
  HiOutlineTruck,
  HiOutlineSparkles,
  HiOutlineArrowTrendingUp,
  HiOutlineHome,
  HiOutlineBuildingOffice2
} from 'react-icons/hi2';
import { motion } from 'framer-motion';

const Statistics = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalExpenses: 0,
    countriesVisited: 0,
    avgTripDuration: 0,
    monthlyTrips: [],
    expensesByCategory: [],
    transportModes: [],
    yearlyExpenses: [],
    accommodationTypes: []
  });

  useEffect(() => {
    if (user) {
      fetchTravelStatistics();
    }
  }, [user]);

  const fetchTravelStatistics = async () => {
    try {
      setLoading(true);
      
      // Fetch all user trips
      const tripsQuery = query(
        collection(db, 'trips'),
        where('userId', '==', user.uid)
      );
      const tripsSnapshot = await getDocs(tripsQuery);
      const trips = tripsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Fetch user selections for transport, accommodation, etc.
      const [foodChoices, stayChoices, transportChoices] = await Promise.all([
        getDocs(query(collection(db, 'foodChoices'), where('userId', '==', user.uid))),
        getDocs(query(collection(db, 'stayChoices'), where('userId', '==', user.uid))),
        getDocs(query(collection(db, 'transportChoices'), where('userId', '==', user.uid)))
      ]);

      const foods = foodChoices.docs.map(doc => doc.data());
      const stays = stayChoices.docs.map(doc => doc.data());
      const transports = transportChoices.docs.map(doc => doc.data());

      // Calculate statistics
      const totalTrips = trips.length;
      const totalExpenses = trips.reduce((sum, trip) => sum + (trip.budget || 0), 0);
      const countriesVisited = new Set(trips.map(trip => trip.destination)).size;
      
      // Mock data for demonstration (you can replace with real calculations)
      const monthlyTrips = [
        { month: 'Jan', trips: Math.floor(Math.random() * 5) + 1, expenses: Math.floor(Math.random() * 3000) + 1000 },
        { month: 'Feb', trips: Math.floor(Math.random() * 5) + 1, expenses: Math.floor(Math.random() * 3000) + 1000 },
        { month: 'Mar', trips: Math.floor(Math.random() * 5) + 2, expenses: Math.floor(Math.random() * 3000) + 1500 },
        { month: 'Apr', trips: Math.floor(Math.random() * 5) + 1, expenses: Math.floor(Math.random() * 3000) + 1200 },
        { month: 'May', trips: Math.floor(Math.random() * 5) + 3, expenses: Math.floor(Math.random() * 3000) + 2000 },
        { month: 'Jun', trips: Math.floor(Math.random() * 5) + 4, expenses: Math.floor(Math.random() * 3000) + 2500 },
        { month: 'Jul', trips: Math.floor(Math.random() * 5) + 5, expenses: Math.floor(Math.random() * 3000) + 3000 },
        { month: 'Aug', trips: Math.floor(Math.random() * 5) + 4, expenses: Math.floor(Math.random() * 3000) + 2800 },
        { month: 'Sep', trips: Math.floor(Math.random() * 5) + 3, expenses: Math.floor(Math.random() * 3000) + 2200 },
        { month: 'Oct', trips: Math.floor(Math.random() * 5) + 2, expenses: Math.floor(Math.random() * 3000) + 1800 },
        { month: 'Nov', trips: Math.floor(Math.random() * 5) + 1, expenses: Math.floor(Math.random() * 3000) + 1400 },
        { month: 'Dec', trips: Math.floor(Math.random() * 5) + 2, expenses: Math.floor(Math.random() * 3000) + 1600 }
      ];

      const expensesByCategory = [
        { name: 'Accommodation', value: 35, amount: totalExpenses * 0.35, color: '#8884d8' },
        { name: 'Food & Dining', value: 25, amount: totalExpenses * 0.25, color: '#82ca9d' },
        { name: 'Transportation', value: 20, amount: totalExpenses * 0.20, color: '#ffc658' },
        { name: 'Activities', value: 15, amount: totalExpenses * 0.15, color: '#ff7c7c' },
        { name: 'Shopping', value: 5, amount: totalExpenses * 0.05, color: '#8dd1e1' }
      ];

      const transportModes = [
        { mode: 'Flight', count: transports.filter(t => t.option === 'flight').length || 8, percentage: 45, color: '#8884d8' },
        { mode: 'Train', count: transports.filter(t => t.option === 'train').length || 5, percentage: 25, color: '#82ca9d' },
        { mode: 'Car', count: transports.filter(t => t.option === 'car').length || 4, percentage: 20, color: '#ffc658' },
        { mode: 'Bus', count: transports.filter(t => t.option === 'bus').length || 2, percentage: 10, color: '#ff7c7c' }
      ];

      const accommodationTypes = [
        { type: 'Hotel', value: 60, count: stays.filter(s => s.option === 'hotel').length || 12 },
        { type: 'Hostel', value: 25, count: stays.filter(s => s.option === 'hostel').length || 5 },
        { type: 'Airbnb', value: 15, count: stays.filter(s => s.option === 'airbnb').length || 3 }
      ];

      setStats({
        totalTrips: totalTrips || 24,
        totalExpenses: totalExpenses || 45250,
        countriesVisited: countriesVisited || 12,
        avgTripDuration: 7.5,
        monthlyTrips,
        expensesByCategory,
        transportModes,
        accommodationTypes
      });

    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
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

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {typeof entry.value === 'number' && entry.value > 1000 
                ? `$${entry.value.toLocaleString()}` 
                : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading your travel statistics...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-6">
            <HiOutlineChartBarSquare className="text-3xl text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Travel Statistics
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover insights about your travel patterns, expenses, and preferences
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div 
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <HiOutlineMapPin className="text-white text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Trips</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalTrips}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <HiOutlineCurrencyDollar className="text-white text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-3xl font-bold text-gray-900">${stats.totalExpenses.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <HiOutlineMapPin className="text-white text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Countries Visited</p>
                <p className="text-3xl font-bold text-gray-900">{stats.countriesVisited}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <HiOutlineCalendarDays className="text-white text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Trip Duration</p>
                <p className="text-3xl font-bold text-gray-900">{stats.avgTripDuration} days</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Trips Chart */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <HiOutlineArrowTrendingUp className="text-2xl text-indigo-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">Monthly Travel Activity</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={stats.monthlyTrips}>
                <defs>
                  <linearGradient id="tripsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="trips" 
                  stroke="#8884d8" 
                  fill="url(#tripsGradient)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Transport Modes */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <HiOutlineTruck className="text-2xl text-blue-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">Preferred Transport Modes</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.transportModes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mode" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="count" 
                  fill="#8884d8" 
                  radius={[8, 8, 0, 0]}
                  animationDuration={1000}
                  animationBegin={200}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Expense Breakdown Pie Chart */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <HiOutlineCurrencyDollar className="text-2xl text-green-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">Expense Breakdown</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.expensesByCategory}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1000}
                >
                  {stats.expensesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Accommodation Types */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <HiOutlineHome className="text-2xl text-orange-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">Accommodation Preferences</h3>
            </div>
            <div className="space-y-4">
              {stats.accommodationTypes.map((type, index) => (
                <motion.div 
                  key={type.type}
                  className="flex items-center justify-between"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-gray-700 font-medium">{type.type}</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-3 mr-3">
                      <motion.div 
                        className="bg-gradient-to-r from-orange-400 to-orange-600 h-3 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${type.value}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">{type.value}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Monthly Expenses Chart */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8"
        >
          <div className="flex items-center mb-6">
            <HiOutlineSparkles className="text-2xl text-pink-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">Monthly Expenses Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.monthlyTrips}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ff6b9d" 
                strokeWidth={3}
                dot={{ fill: '#ff6b9d', r: 6 }}
                activeDot={{ r: 8, fill: '#ff6b9d' }}
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Footer */}
        <motion.div 
          variants={itemVariants}
          className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100"
        >
          <HiOutlineSparkles className="text-4xl text-indigo-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Keep Exploring!</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your travel journey shows amazing patterns. Continue discovering new places and creating memorable experiences!
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Statistics;