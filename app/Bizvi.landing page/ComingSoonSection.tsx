// Bizvi.landing page/ComingSoonSection.tsx
import Image from "next/image";
import React from "react";
import Link from "next/link";  // Import Link component

const ComingSoonSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#030B25] to-[#06153A] text-white px-6 md:px-24 py-24 overflow-hidden">

      {/* LEFT Glow */}
      <div className="absolute top-1/4 left-0 w-2/3 h-2/3 bg-blue-400 opacity-20 blur-[120px] rounded-full z-0 pointer-events-none" />

      {/* RIGHT Glow behind card */}
      <div className="absolute top-1/3 -0 w-1/2 h-1/2 bg-white opacity-20 blur-[120px] rounded-full z-0 pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
        
        {/* LEFT SIDE - Text + Buttons */}
        <div className="flex-1 text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-blue-400">Coming Soon</span> to <br />
            App Store and <br /> Play Store
          </h2>

          {/* Sign Up Buttons */}
          <div className="space-y-4 mb-6">
            <Link href="/Business.landingPage"> {/* Link added here */}
              <button className="bg-transparent border border-blue-400 text-white hover:bg-blue-600 px-6 py-3 rounded-md font-medium w-full md:w-auto">
                Business Early Access – Sign Up Now
              </button>
            </Link>
            <br />
            <br />
            <Link href="/CustomerSignupLandingPage"> {/* Link added here */}
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md font-medium w-full md:w-auto">
                Customer Early Access – Sign Up Now
              </button>
            </Link>
          </div>

          {/* Store Icons */}
          <div className="flex gap-4">
            <Image src="/frames.png" alt="App Store" width={280} height={10} />
          </div>
        </div>

        {/* RIGHT SIDE - Auto Width & Height Card */}
        <div className="
          flex-1 max-w-xs bg-white text-[#303046] rounded-3xl shadow-xl min-h-[400px]
          flex items-center justify-center px-8 py-12 text-center text-[17px] leading-relaxed
          translate-x-0 md:translate-x-[-80px] mx-auto md:mx-0
        ">
          <p>
            Bizvis is redefining how businesses and customers connect— smarter, faster, and powered by AI. Join us early and experience the future of seamless connections.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ComingSoonSection;
