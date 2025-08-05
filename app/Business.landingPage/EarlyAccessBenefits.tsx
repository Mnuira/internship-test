import React from "react";

export default function EarlyAccessBenefits() {
  return (
    <section className="bg-[#050C1B] text-white py-20 px-6 md:px-20 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Early Access <span className="text-blue-500">Real Advantage</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        Founding Venue Partners receive exclusive launch benefits and priority visibility
      </p>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-[#0C142C] rounded-xl p-6 border border-gray-700">
          <div className="w-10 h-10 bg-blue-600 rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-1">Founding Venue Badge</h3>
          <p className="text-sm text-gray-400">Your venue gets premium status in the app</p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0C142C] rounded-xl p-6 border border-gray-700">
          <div className="w-10 h-10 bg-blue-600 rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-1">Free Setup Support</h3>
          <p className="text-sm text-gray-400">Hardware setup included for pilot locations</p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0C142C] rounded-xl p-6 border border-gray-700">
          <div className="w-10 h-10 bg-blue-600 rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-1">Launch Promotion</h3>
          <p className="text-sm text-gray-400">Featured in our first market rollout</p>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0C142C] rounded-xl p-6 border border-gray-700">
          <div className="w-10 h-10 bg-blue-600 rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-1">Influence The Product</h3>
          <p className="text-sm text-gray-400">Share feedback to shape Business tools</p>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-12">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300">
          Business Early Access – Sign Up Now
        </button>
      </div>
    </section>
  );
}
