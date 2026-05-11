import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { 
  HiOutlinePaperAirplane, 
  HiOutlineCake, 
  HiOutlineBuildingOffice, 
  HiOutlineCamera, 
  HiOutlineFolder, 
  HiOutlineCheckCircle, 
  HiOutlineRocketLaunch, 
  HiOutlineMapPin, 
  HiOutlineClock, 
  HiOutlineStar, 
  HiOutlineSparkles,
  HiOutlineTruck,
  HiOutlinePhoto,
  HiOutlineDocumentArrowDown,
  HiOutlineArrowRight
} from 'react-icons/hi2';

const TravelSummary = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const summaryRef = useRef(null);
  const [selections, setSelections] = useState({
    food: null,
    stay: null,
    transport: null,
    location: null
  });
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchUserSelections();
  }, [user, navigate]);

  const fetchUserSelections = async () => {
    try {
      const userId = user.uid;
      console.log('Fetching selections for user:', userId);

      // Fetch latest food choice
      const foodQuery = query(
        collection(db, 'foodChoices'),
        where('userId', '==', userId)
      );
      const foodSnapshot = await getDocs(foodQuery);
      const foodDocs = foodSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by createdAt manually since serverTimestamp might cause issues with orderBy
      foodDocs.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.toMillis ? b.createdAt.toMillis() - a.createdAt.toMillis() : 0;
      });
      const foodData = foodDocs.length > 0 ? foodDocs[0] : null;
      console.log('Food data:', foodData);

      // Fetch latest stay choice
      const stayQuery = query(
        collection(db, 'stayChoices'),
        where('userId', '==', userId)
      );
      const staySnapshot = await getDocs(stayQuery);
      const stayDocs = staySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      stayDocs.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.toMillis ? b.createdAt.toMillis() - a.createdAt.toMillis() : 0;
      });
      const stayData = stayDocs.length > 0 ? stayDocs[0] : null;
      console.log('Stay data:', stayData);

      // Fetch latest transport choice
      const transportQuery = query(
        collection(db, 'transportChoices'),
        where('userId', '==', userId)
      );
      const transportSnapshot = await getDocs(transportQuery);
      const transportDocs = transportSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      transportDocs.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.toMillis ? b.createdAt.toMillis() - a.createdAt.toMillis() : 0;
      });
      const transportData = transportDocs.length > 0 ? transportDocs[0] : null;
      console.log('Transport data:', transportData);

      // Fetch latest location
      const locationQuery = query(
        collection(db, 'userLocations'),
        where('userId', '==', userId)
      );
      const locationSnapshot = await getDocs(locationQuery);
      const locationDocs = locationSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      locationDocs.sort((a, b) => {
        if (!a.timestamp || !b.timestamp) return 0;
        // Handle both timestamp formats (ISO string or Date object)
        const aTime = typeof a.timestamp === 'string' ? new Date(a.timestamp).getTime() : a.timestamp;
        const bTime = typeof b.timestamp === 'string' ? new Date(b.timestamp).getTime() : b.timestamp;
        return bTime - aTime;
      });
      const locationData = locationDocs.length > 0 ? locationDocs[0] : null;
      console.log('Location data:', locationData);

      setSelections({
        food: foodData,
        stay: stayData,
        transport: transportData,
        location: locationData
      });
    } catch (error) {
      console.error('Error fetching selections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const exportAsImage = async () => {
    if (!summaryRef.current) return;
    
    setExporting(true);
    try {
      const canvas = await html2canvas(summaryRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#f8fafc'
      });
      
      const link = document.createElement('a');
      link.download = `travel-summary-${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error exporting as image:', error);
      showNotification('Failed to export as image. Please try again.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const exportAsPDF = async () => {
    if (!summaryRef.current) return;
    
    setExporting(true);
    try {
      const canvas = await html2canvas(summaryRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#f8fafc'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`travel-summary-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error exporting as PDF:', error);
      showNotification('Failed to export as PDF. Please try again.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleSubmit = () => {
    // Here you could save the photo to Firebase Storage and navigate somewhere
    showNotification('Photo uploaded successfully!', 'success');
    navigate('/travel-insights');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <div className="text-center text-gray-600 font-medium">Loading your travel insights...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Desktop Layout */}
      <div className="hidden lg:block max-w-7xl mx-auto" ref={summaryRef}>
        {/* Desktop Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-6">
              <HiOutlinePaperAirplane className="text-3xl text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              TravelInsights
            </h1>
            <p className="text-xl text-gray-600">Your personalized travel summary</p>
          </div>
        </div>

        {/* Desktop Content Grid - 3 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Food Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                <HiOutlineCake className="text-2xl text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-xl mb-2">Food Experience</h3>
                <p className="text-gray-600 text-lg">
                  {selections.food ? (
                    <span className="font-medium text-gray-800">
                      {selections.food.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.food.details}
                    </span>
                  ) : (
                    <span className="text-gray-400 italic">No food selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Stay Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <HiOutlineBuildingOffice className="text-2xl text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-xl mb-2">Accommodation</h3>
                <p className="text-gray-600 text-lg">
                  {selections.stay ? (
                    <div>
                      <span className="font-medium text-gray-800">
                        {selections.stay.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.stay.details}
                      </span>
                      <div className="flex items-center mt-3">
                        <span className="text-base text-gray-500 mr-3">Rating:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <HiOutlineStar key={star} className={`text-lg ${star <= selections.stay.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="text-base text-gray-500 ml-3">({selections.stay.rating}/5)</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">No stay selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Add Photo Section - Spans both rows */}
          <div className="lg:row-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mb-4">
                <HiOutlineCamera className="text-2xl text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl">Add Travel Photo</h3>
              <p className="text-gray-600 text-base">Share your memorable moments</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="block w-full p-6 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300"
                >
                  <div className="text-gray-600">
                    <HiOutlineFolder className="text-3xl mb-3 block mx-auto text-gray-400" />
                    <span className="font-medium text-lg">Choose your file</span>
                    <p className="text-sm text-gray-500 mt-2">PNG, JPG up to 10MB</p>
                  </div>
                </label>
              </div>

              {selectedFile && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <HiOutlineCheckCircle className="text-green-600 text-lg" />
                    <span className="text-green-800 font-medium">Selected: {selectedFile.name}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={!selectedFile}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed shadow-lg text-lg"
              >
                <HiOutlineRocketLaunch className="inline mr-2" />
                Upload Photo
              </button>
            </div>
          </div>

          {/* Location Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">�</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-xl">Location</h3>
              </div>
            </div>
            <div className="text-gray-600">
              {selections.location ? (
                <div>
                  <p className="font-medium text-gray-800 text-lg mb-3">
                    <HiOutlineMapPin className="inline mr-1" />
                    {selections.location.placeName?.city && selections.location.placeName?.state
                      ? `${selections.location.placeName.city}, ${selections.location.placeName.state}`
                      : selections.location.placeName?.fullAddress?.split(',')[0] || 'Location captured'}
                  </p>
                  <div className="text-base text-gray-500">
                    <p><HiOutlineClock className="inline mr-1" /> {selections.location.timestamp ? new Date(selections.location.timestamp).toLocaleString() : 'Unknown time'}</p>
                  </div>
                </div>
              ) : (
                <span className="text-gray-400 italic">No location data yet</span>
              )}
            </div>
          </div>

          {/* Transport Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">�</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-xl mb-2">Transportation</h3>
                <p className="text-gray-600 text-lg">
                  {selections.transport ? (
                    <div>
                      <span className="font-medium text-gray-800">
                        {selections.transport.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.transport.details}
                      </span>
                      <div className="flex items-center mt-3">
                        <span className="text-base text-gray-500 mr-3">Rating:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <HiOutlineStar key={star} className={`text-lg ${star <= selections.transport.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="text-base text-gray-500 ml-3">({selections.transport.rating}/5)</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">No transport selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>        {/* Desktop Action Buttons */}
        <div className="flex justify-center space-x-6">
          <button
            onClick={() => navigate('/travel-insights')}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-4 px-8 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 text-lg"
          >
            ← Back to Travel Insights
          </button>
          <button
            onClick={exportAsImage}
            disabled={exporting}
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed text-lg"
          >
            {exporting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <HiOutlinePhoto className="inline mr-2" />
                Export as Image
              </>
            )}
          </button>
          <button
            onClick={exportAsPDF}
            disabled={exporting}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed text-lg"
          >
            {exporting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <HiOutlineDocumentArrowDown className="inline mr-2" />
                Export as PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Layout (unchanged) */}
      <div className="lg:hidden max-w-lg mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-gray-100">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
              <HiOutlinePaperAirplane className="text-2xl text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              TravelInsights
            </h1>
            <p className="text-gray-600">Your personalized travel summary</p>
          </div>
        </div>

        {/* Selections Cards */}
        <div className="space-y-4 mb-6">
          {/* Food Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                <HiOutlineCake className="text-xl text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Food Experience</h3>
                <p className="text-gray-600">
                  {selections.food ? (
                    <span className="font-medium text-gray-800">
                      {selections.food.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.food.details}
                    </span>
                  ) : (
                    <span className="text-gray-400 italic">No food selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Stay Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <HiOutlineBuildingOffice className="text-xl text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Accommodation</h3>
                <p className="text-gray-600">
                  {selections.stay ? (
                    <div>
                      <span className="font-medium text-gray-800">
                        {selections.stay.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.stay.details}
                      </span>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-gray-500 mr-2">Rating:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <HiOutlineStar key={star} className={`text-sm ${star <= selections.stay.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-2">({selections.stay.rating}/5)</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">No stay selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Transport Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center overflow-visible">
                <HiOutlineTruck className="text-2xl text-white block" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Transportation</h3>
                <p className="text-gray-600">
                  {selections.transport ? (
                    <div>
                      <span className="font-medium text-gray-800">
                        {selections.transport.option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - {selections.transport.details}
                      </span>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-gray-500 mr-2">Rating:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <HiOutlineStar key={star} className={`text-sm ${star <= selections.transport.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-2">({selections.transport.rating}/5)</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">No transport selection yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Location Selection Display */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center overflow-visible">
                <HiOutlineMapPin className="text-2xl text-white block" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Location</h3>
                <p className="text-gray-600">
                  {selections.location ? (
                    <div>
                      <span className="font-medium text-gray-800">
                        <HiOutlineMapPin className="inline mr-1" />
                        {selections.location.placeName?.city && selections.location.placeName?.state
                          ? `${selections.location.placeName.city}, ${selections.location.placeName.state}`
                          : selections.location.placeName?.fullAddress?.split(',')[0] || 'Location captured'}
                      </span>
                      <div className="text-sm text-gray-500 mt-2">
                        <p><HiOutlineClock className="inline mr-1" /> {selections.location.timestamp ? new Date(selections.location.timestamp).toLocaleString() : 'Unknown time'}</p>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">No location data yet</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Photo Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mb-3">
              <HiOutlineCamera className="text-xl text-white" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Add Travel Photo</h3>
            <p className="text-gray-600 text-sm">Share your memorable moments</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="block w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300"
              >
                <div className="text-gray-600">
                  <HiOutlineFolder className="text-2xl mb-2 block mx-auto text-gray-400" />
                  <span className="font-medium">Choose your file</span>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </label>
            </div>

            {selectedFile && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <span className="text-green-600">✅</span>
                  <span className="text-green-800 font-medium text-sm">Selected: {selectedFile.name}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={!selectedFile}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed shadow-lg"
            >
              <HiOutlineRocketLaunch className="inline mr-2" />
              Upload Photo
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => navigate('/travel-insights')}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-4 px-6 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            ← Back
          </button>
          <button
            onClick={exportAsImage}
            disabled={exporting}
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
          >
            {exporting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <HiOutlinePhoto className="inline mr-2" />
                Export as Image
              </>
            )}
          </button>
          <button
            onClick={exportAsPDF}
            disabled={exporting}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
          >
            {exporting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Exporting...
              </div>
            ) : (
              <>
                <HiOutlineDocumentArrowDown className="inline mr-2" />
                Export as PDF
              </>
            )}
          </button>
        </div>

        {/* Next Button */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate('/statistics')}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
          >
            View Statistics
            <HiOutlineArrowRight className="inline ml-2" />
          </button>
        </div>
      </div>

      {/* Global Next Button - Visible on all screen sizes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex justify-center">
          <button
            onClick={() => navigate('/statistics')}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
          >
            View Statistics
            <HiOutlineArrowRight className="inline ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TravelSummary;