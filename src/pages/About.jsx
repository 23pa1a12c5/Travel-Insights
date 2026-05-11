import React from 'react';

const About = () => {
  // Function to handle scroll reveal animations
  const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((element) => {
      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  };

  // Add scroll event listener
  React.useEffect(() => {
    window.addEventListener('scroll', reveal);
    reveal(); // Call once on mount
    return () => window.removeEventListener('scroll', reveal);
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 h-96">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight">
              About Travel Insights
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
              Transforming travel infrastructure through the power of community feedback
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
        <div className="bg-white overflow-hidden shadow-xl rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            
            <div className="prose prose-blue max-w-none">
              {/* Introduction Card */}
              <div className="reveal bg-gradient-to-br from-white to-blue-50 rounded-xl p-8 shadow-sm mb-8 transform transition-all duration-500 hover:shadow-lg">
                <p className="text-xl leading-relaxed text-gray-700 tracking-wide">
                  Travel Insights is a platform dedicated to improving travel infrastructure through direct feedback from travelers like you. We believe that the best way to enhance travel experiences is by listening to those who use these facilities every day.
                </p>
              </div>

              {/* Mission Card */}
              <div className="reveal-grid grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"></path>
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-900 ml-3 tracking-tight">Our Mission</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed tracking-wide">
                    Our mission is to create a bridge between travelers and government authorities, enabling better communication and more effective infrastructure improvements.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-900 ml-3 tracking-tight">Why It Matters</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed tracking-wide">
                    Your feedback is crucial in shaping the future of travel infrastructure, helping authorities make informed decisions about improvements.
                  </p>
                </div>
              </div>

              {/* How It Works Section */}
              <div className="reveal bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-12 transform transition-all duration-500 hover:shadow-lg">
                <div className="flex items-center mb-6">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                  <h2 className="text-2xl font-bold text-gray-900 ml-3">How It Works</h2>
                </div>
                <div className="reveal-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-4 rounded-lg bg-blue-50">
                    <p className="font-semibold text-blue-900">1. Share Your Experience</p>
                    <p className="text-blue-700 mt-2">Tell us about your travels and rate the facilities</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50">
                    <p className="font-semibold text-blue-900">2. Data Collection</p>
                    <p className="text-blue-700 mt-2">We gather feedback from travelers worldwide</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50">
                    <p className="font-semibold text-blue-900">3. Analysis</p>
                    <p className="text-blue-700 mt-2">We identify patterns and areas for improvement</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50">
                    <p className="font-semibold text-blue-900">4. Implementation</p>
                    <p className="text-blue-700 mt-2">We work with authorities to make changes</p>
                  </div>
                </div>
              </div>

              {/* Privacy Section */}
              <div className="reveal bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-12 transform transition-all duration-500 hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                  <h2 className="text-2xl font-bold text-gray-900 ml-3">Privacy & Security</h2>
                </div>
                <p className="text-lg text-gray-700">
                  We take your privacy seriously. All personal information is securely stored and protected. Your feedback can be submitted anonymously if you prefer, and we only share aggregated data with relevant authorities.
                </p>
              </div>

              {/* CTA Section */}
              <div className="reveal bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white transform transition-all duration-500 hover:scale-[1.02]">
                <h2 className="text-3xl font-bold mb-4">
                  Join Us in Improving Travel Infrastructure
                </h2>
                <p className="text-xl text-blue-100 mb-6">
                  Your experiences and suggestions can help create better travel facilities for everyone.
                </p>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300">
                  Start Sharing Feedback
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;