// Bizvi.landing page/FullPhonesSection.tsx
import Image from "next/image";
import React from "react";

const FullPhonesSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#030B25] to-[#06153A] py-24 px-6 md:px-20 text-white text-center overflow-hidden">
      
      {/* Light glow effect behind image */}
      <div className="absolute bottom-[-150px] left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full z-0" />

      {/* Text content */}
      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Smarter Decisions, <br />
          <span className="text-blue-400">Informed Experiences</span>
        </h2>

        <p className="max-w-3xl mx-auto text-lg text-white/80 mt-4 mb-12">
          Explore real-time event details, book your ride, and unlock exclusive deals — all in one place!
          See it live before you go. 🎉✨
        </p>

        {/* Phones Image */}
        <div className="flex justify-center">
          <Image
            src="/full phones.png" // ✅ your full phones image path
            alt="Full phones overview"
            width={850}           // ✅ smaller width now
            height={400}
            className="w-full h-auto max-w-4xl"
          />
        </div>
      </div>
    </section>
  );
};

export default FullPhonesSection;
