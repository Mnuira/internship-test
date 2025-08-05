import React from "react";

const InfoSection: React.FC = () => {
  return (
    <section className="bg-[#030B25] text-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          What is <span className="text-blue-400">Bizvis?</span>
        </h2>
        <p className="text-lg text-gray-300 mb-16">
          Connecting Customers and Businesses in Real-Time
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-[#0D1B3C] rounded-xl p-6 text-left hover:shadow-lg transition">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-full inline-block mb-4">
              <span role="img" aria-label="eye" className="text-white text-2xl">👁️</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">See Before You Go</h3>
            <p className="text-gray-400 text-sm">
              Customers get a live view of restaurants, gyms, nightlife, and events before making a decision.
              No more guesswork—experience the vibe, crowd, and atmosphere in real-time.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0D1B3C] rounded-xl p-6 text-left hover:shadow-lg transition">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-full inline-block mb-4">
              <span role="img" aria-label="phone" className="text-white text-2xl">📱</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Smarter Connections, Better Experience</h3>
            <p className="text-gray-400 text-sm">
              Customers make informed choices, and businesses gain real-time engagement and exposure.
              With Bizvis, every interaction becomes an opportunity.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0D1B3C] rounded-xl p-6 text-left hover:shadow-lg transition">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-full inline-block mb-4">
              <span role="img" aria-label="rocket" className="text-white text-2xl">🚀</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Boost Visibility & Advertising Exposure</h3>
            <p className="text-gray-400 text-sm">
              Businesses showcase your venue with live streaming, messaging, and premium ads.
              Attract more visitors and engage customers instantly. Stand out with sponsorships and featured listings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
