// Bizvi.landing page/ForCustomers.tsx
import Image from "next/image";
import React from "react";
import Link from "next/link"; // Import Link component from next/link

const ForCustomers: React.FC = () => {
  return (
    <div className="relative bg-[#050B1C] bg-grid-pattern py-24 px-6 md:px-20 text-white overflow-hidden">
      {/* Glow Effect Behind Phone */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/30 blur-[150px] rounded-full z-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16 max-w-7xl mx-auto">
        
        {/* Left Content */}
        <div className="max-w-xl space-y-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">For Customers</h2>

          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-600 rounded-md flex items-center justify-center text-white text-lg">👁️</div>
              <div>
                <h3 className="font-semibold text-white">See Before You Decide</h3>
                <p className="text-white/70 text-sm">
                  Use real-time live streams to explore businesses before you visit—AI helps match you with the right fit.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center text-white text-lg">📊</div>
              <div>
                <h3 className="font-semibold text-white">Enhanced Decision-Making</h3>
                <p className="text-white/70 text-sm">
                  Compare, engage, and make choices that feel right with AI-assisted recommendations.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-yellow-400 rounded-md flex items-center justify-center text-white text-lg">💬</div>
              <div>
                <h3 className="font-semibold text-white">Direct Communication</h3>
                <p className="text-white/70 text-sm">
                  Chat live with businesses and Peer customers, ask questions, and make informed decisions—all in one place.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button - wrapped with Link */}
          <div className="mt-6">
            <Link href="/CustomerSignupLandingPage"> {/* Replace with the target page URL */}
              <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-md shadow-md transition">
                Customer Early Access – Sign Up Now
              </button>
            </Link>
          </div>

          {/* Subtext */}
          <p className="text-white/70 text-sm pt-4">
            Join the first wave of real-time explorers
          </p>
        </div>

        {/* Right Side - Phone Image */}
        <div className="w-full max-w-sm flex justify-center md:justify-end">
          <div className="w-[220px] h-[450px] md:w-[300px] md:h-[580px] lg:w-[340px] lg:h-[600px] relative">
            <Image
              src="/Mobile.png"
              alt="Customer Mobile Preview"
              layout="fill"
              objectFit="contain"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ForCustomers;
