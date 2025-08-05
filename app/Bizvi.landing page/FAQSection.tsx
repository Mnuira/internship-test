// Bizvi.landing page/FAQSection.tsx
import React from "react";

const FAQSection: React.FC = () => {
  return (
    <section className="bg-[#030B25] text-white py-20 px-6 md:px-24">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        FAQs
      </h2>

      <div className="max-w-3xl mx-auto space-y-10">

        {/* 1st Question - Open */}
        <div>
          <div className="flex justify-between items-center font-semibold text-lg md:text-xl">
            Does Bizvis require a camera to function?
            <span className="text-2xl">−</span>
          </div>
          <div className="border-b border-white/30 my-3" />
          <p className="text-white/80 leading-relaxed">
            Yes — for businesses, a camera is essential. Bizvis is built around
            real-time visual access to physical spaces, meaning that businesses
            must install and integrate smart cameras or compatible live-streaming
            setups to participate on the platform. This enables users to view live
            conditions inside venues like restaurants, gyms, nightclubs, or
            festivals. For consumers or users, a camera is not required to use the
            platform. They can access live streams, use the chat features, and
            interact with venues without needing a personal camera.
          </p>
        </div>

        {/* 2nd Question - Closed */}
        <div>
          <div className="flex justify-between items-center font-semibold text-lg md:text-xl">
            Who is Bizvis for?
            <span className="text-2xl">+</span>
          </div>
        </div>

        {/* 3rd Question - Closed */}
        <div>
          <div className="flex justify-between items-center font-semibold text-lg md:text-xl">
            Is my privacy protected on Bizvis?
            <span className="text-2xl">+</span>
          </div>
        </div>

        {/* 4th Question - Closed */}
        <div>
          <div className="flex justify-between items-center font-semibold text-lg md:text-xl">
            What kind of businesses can use Bizvis?
            <span className="text-2xl">+</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
