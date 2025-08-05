import React from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link from Next.js

const CTASection: React.FC = () => {
  return (
    <section className="bg-[#030B25] text-white pt-20 px-6 md:px-24">
      {/* TOP CTA BOX */}
      <div className="flex justify-center px-4 sm:px-6 md:px-0">
        <div className="bg-black rounded-3xl p-6 sm:p-8 md:p-10 w-full max-w-5xl text-center relative overflow-hidden">

          {/* Decorative Thick Outline Arcs */}
          <div className="absolute top-0 left-0 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 border-[12px] sm:border-[16px] md:border-[20px] border-blue-500 rounded-full translate-x-[-50%] translate-y-[-50%]" />
          <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 border-[10px] sm:border-[14px] md:border-[18px] border-purple-500 rounded-full translate-x-[50%] translate-y-[-50%]" />
          <div className="absolute bottom-0 left-0 w-18 h-18 sm:w-24 sm:h-24 md:w-32 md:h-32 border-[10px] sm:border-[14px] md:border-[18px] border-cyan-500 rounded-full translate-x-[-40%] translate-y-[40%]" />
          <div className="absolute bottom-0 right-0 w-18 h-18 sm:w-24 sm:h-24 md:w-32 md:h-32 border-[10px] sm:border-[14px] md:border-[18px] border-yellow-500 rounded-full translate-x-[40%] translate-y-[40%]" />

          <div className="relative z-10 space-y-6 sm:space-y-8">

            {/* Top Buttons */}
            <div className="flex flex-col md:flex-row justify-center gap-4 px-4">
              <Link href="/Business.landingPage"> {/* Link to Business Early Access page */}
                <a className="border border-blue-500 hover:bg-blue-600/20 text-white font-medium px-6 py-3 rounded-md w-full max-w-xs mx-auto md:w-auto">
                  Business Early Access – Sign Up Now
                </a>
              </Link>
              <Link href="/CustomerSignupLandingPage"> {/* Link to Customer Early Access page */}
                <a className="border border-green-500 hover:bg-green-600/20 text-white font-medium px-6 py-3 rounded-md w-full max-w-xs mx-auto md:w-auto">
                  Customer Early Access – Sign Up Now
                </a>
              </Link>
            </div>

            {/* Description */}
            <p className="text-white/80 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base px-4">
              Whether you’re looking to discover places in real-time or promote your
              space live, sign up to be the first to use Bizvis.
            </p>

            {/* Main Heading */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
              Join the Future of Live Access
            </h3>

            {/* Bottom Buttons */}
            <div className="flex flex-col md:flex-row justify-center gap-4 px-4">
              <Link href="/partnerShipInquiryFormPopup"> {/* Link to Explore Partnerships page */}
                <a className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-md w-full max-w-xs mx-auto md:w-auto">
                  Explore Partnerships
                </a>
              </Link>
              <Link href="/investmentInquiryFormPOPUP"> {/* Link to Investment Opportunities page */}
                <a className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-3 rounded-md w-full max-w-xs mx-auto md:w-auto">
                  Investment Opportunities
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <footer className="mt-20 w-full">
  <div className="flex flex-col md:flex-row justify-between items-center mb-8 w-full">
    <div className="flex items-end">
      <div className="flex flex-col items-center leading-none">
        <Image src="/biz logo.png" alt="Bizvis Logo" width={95} height={95} />
        <span className="text-[6px] -mt-[22px] tracking-tight">BIZVIS</span>
      </div>
      <span className="text-xl font-semibold tracking-wide -ml-2 -translate-y-3">
        BIZVIS
      </span>
    </div>

    <div className="flex flex-col items-center gap-2 mt-4 md:mt-0">
      <p className="text-white text-sm mb-2 tracking-wide">Social Media</p>
      <div className="flex gap-4">
        <a href="#"><Image src="/re.youtube.png" alt="YouTube" width={24} height={24} /></a>
        <a href="#"><Image src="/re.instagram.png" alt="Instagram" width={24} height={24} /></a>
        <a href="#"><Image src="/re.twitter.png" alt="Twitter" width={24} height={24} /></a>
      </div>
    </div>
  </div>
  <div className="border-t border-white/20 mb-8"></div>
  <div className="relative flex flex-col md:flex-row justify-between items-start text-sm text-white/80 mb-6">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-[500px] h-[200px] bg-blue-400 opacity-30 blur-[160px] rounded-full" />
    </div>
    <div className="flex flex-col md:flex-row flex-wrap gap-3 md:gap-10 mb-4 md:mb-0 relative z-10 text-center md:text-left w-full md:w-auto">
      <a href="/ContactUs" className="hover:text-white">Contact Us</a>
      <a href="/PrivacyPolicy" className="hover:text-white">Privacy Policy</a>
      <a href="/TermsAndConditions" className="hover:text-white">Terms & Conditions</a>
      <a href="/Disclaimer" className="hover:text-white">Disclaimers</a>
      <a href="/faq" className="hover:text-white">FAQs</a>
    </div>
    <div className="text-xs text-white/60 leading-relaxed relative z-10 w-full md:w-auto text-center md:text-right md:pr-10">
      © 2025 Bizvis Inc. | See Before You Go™ <br />
      | Stream to Be Chosen™ | All Rights Reserved.
    </div>
  </div>
</footer>

    </section>
  );
};

export default CTASection;
