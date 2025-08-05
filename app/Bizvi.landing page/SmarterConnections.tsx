// Bizvi.landing page/SmarterConnections.tsx
import Image from "next/image";
import React from "react";

const SmarterConnections: React.FC = () => {
  return (
  <div className="relative bg-[#050B1C] py-24 px-6 md:px-20 text-white text-center overflow-hidden">
    
    {/* 🔵 Glow Behind Image */}
    <div className="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/20 blur-[120px] rounded-full z-0" />

    {/* Top Mini-Text */}
    <div className="absolute top-4 left-10 text-left z-10">
      <p className="text-sm text-white/60 tracking-wide mb-4">
        Be first to showcase your venue in real time.
      </p>
    </div>

    {/* Main Headline */}
    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 relative z-10">
      The Future of <span className="text-blue-400">Smarter</span>{" "}
      <span className="whitespace-nowrap">Connections Is Here</span>
    </h2>

    {/* Subtext */}
    <p className="max-w-2xl mx-auto text-lg text-white/80 mt-4 mb-10 relative z-10">
      Bizvis puts your business in the spotlight, helping you attract the right customers and grow with precision
    </p>

    {/* Smaller Centered Laptop Image */}
    <div className="relative z-10 flex justify-center mt-10">
      <div className="w-[700px] h-[430px] relative">
        <Image
          src="/computer.png"
          alt="Bizvis Dashboard on Laptop"
          layout="fill"
          objectFit="contain"
        />
      </div>
    </div>
  </div>
);

};

export default SmarterConnections;
