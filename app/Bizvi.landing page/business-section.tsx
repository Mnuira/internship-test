import React from "react";
import Image from "next/image";
import Link from "next/link";  // Import Link from next/link

const BusinessSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-[#030B25] to-[#06153A] text-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE - Features */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">For Businesses</h2>

          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="bg-purple-500 p-2 rounded-lg">
                <span role="img" aria-label="stream" className="text-xl">📡</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Real-Time Live Stream Messaging</h3>
                <p className="text-gray-300 text-sm">
                  Let customers experience your offerings like never before—show your business in action.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 p-2 rounded-lg">
                <span role="img" aria-label="AI" className="text-xl">🤖</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">AI-Powered Insights</h3>
                <p className="text-gray-300 text-sm">
                  Understand your audience with actionable data that helps you grow smarter and faster.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <span role="img" aria-label="privacy" className="text-xl">🔒</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Customizable Privacy Controls</h3>
                <p className="text-gray-300 text-sm">
                  Share only what you want. Highlight key features of your business while keeping the rest private.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-start gap-4">
              <div className="bg-teal-400 p-2 rounded-lg">
                <span role="img" aria-label="boost" className="text-xl">🚀</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Boost Visibility</h3>
                <p className="text-gray-300 text-sm">
                  Attract more foot traffic, engage potential customers instantly through live chat, premium placements, and sponsorships.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <span role="img" aria-label="tiers" className="text-xl">📦</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Choose Your Tier Package</h3>
                <p className="text-gray-300 text-sm">
                  Choose the plan that fits your flow. Pick the perfect subscription for your business goals.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button - wrapped with Link */}
          <Link href="/Business.landingPage"> {/* Replace with the target page URL */}
            <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition">
              Business Early Access – Sign Up Now
            </button>
          </Link>
        </div>

        {/* RIGHT SIDE - Laptop Image with Glow */}
        <div className="flex-1 relative">
          {/* Glow Behind Image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                          w-[500px] h-[300px] bg-blue-400 opacity-30 blur-[160px] rounded-full" />
          
          {/* Image */}
          <Image
            src="/computer.png" // ✅ your image in public/
            alt="Business Dashboard"
            width={700}
            height={400}
            className="w-full h-auto rounded-xl shadow-lg relative z-10"
          />
        </div>

      </div>
    </section>
  );
};

export default BusinessSection;
