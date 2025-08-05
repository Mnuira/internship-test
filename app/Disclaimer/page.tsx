import React from 'react';
import Navbar from '../PrivacyPolicy/Navbar6';  // Import Navbar from the appropriate path

export default function DisclaimerPage() {
  return (
    <div className="bg-[#0D1025] min-h-screen text-white">
      <Navbar />  {/* Import the Navbar component here */}

      {/* Content container with same horizontal padding as Navbar */}
      <div className="px-6 sm:px-10 pt-6 max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
          <button className="bg-[#0D1025] text-white px-3 py-1 border border-white/20 rounded-full cursor-pointer">
            Home
          </button>
          <span>{'>'}</span>
          <button className="bg-[#0D1025] text-white px-3 py-1 border border-white/20 rounded-full cursor-pointer">
            Privacy Policy
          </button>
          <span>{'>'}</span>
          <button className="bg-[#0D1025] text-white px-3 py-1 border border-white/20 rounded-full cursor-pointer">
            Terms & Conditions
          </button>
          <span>{'>'}</span>
          <button className="bg-white text-black px-3 py-1 rounded-full cursor-default font-semibold">
            Disclaimer
          </button>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-3">Disclaimer</h1>
        <p className="text-[#18A0FB] font-semibold mb-6 text-lg">May 1-2025</p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          The information provided on this website (the “Site”) operated by Bizvis Inc. (“Bizvis,” “we,” “us,” or “our”) is for informational purposes only and is intended to collect early interest in a prospective technology platform currently under development.
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          By accessing or using the Site, you acknowledge and agree to the following:
        </p>

        {/* 1. No Offer or Contract */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">1. No Offer or Contract</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Nothing on this Site constitutes an offer, binding agreement, or commitment to provide services, form partnerships, or accept investment. All expressions of interest submitted through customer sign-up forms, business inquiries, investor forms, or partnership contact mechanisms are non-binding and may be used for informational and planning purposes only.
        </p>

        {/* 2. Platform Status */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">2. Platform Status</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          The Bizvis platform is in development. Any references to features, availability, technology, or functionality are preliminary and subject to change without notice. Bizvis makes no representations that any specific feature will be included in the final product or launched at any particular time.
        </p>

        {/* 3. Forward-Looking Statements */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">3. Forward-Looking Statements</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Any forward-looking statements presented on the Site — including plans, projections, business opportunities, or investment prospects — are speculative in nature and involve risks and uncertainties. These statements are not guarantees of future performance or outcomes.
        </p>

        {/* 4. No Professional Advice */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">4. No Professional Advice</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Nothing on this Site constitutes legal, financial, or investment advice. You should consult with your own legal or financial advisor before acting on any information provided through the Site or in communications with Bizvis.
        </p>

        {/* 5. Data Use */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">5. Data Use</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          By submitting information through the Site, you consent to our use of that information in accordance with our [Privacy Policy]. However, submission does not create a fiduciary or confidential relationship unless and until a separate agreement is executed between you and Bizvis.
        </p>

        {/* 6. No Warranties */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">6. No Warranties</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The Site and its contents are provided on an “as-is” and “as-available” basis. Bizvis disclaims all warranties, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.
        </p>

        {/* 7. Limitation of Liability */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">7. Limitation of Liability</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          To the fullest extent permitted by law, Bizvis shall not be liable for any direct, indirect, incidental, or consequential damages arising out of or related to your use of, or inability to use, the Site or reliance on any information contained herein.
        </p>

        {/* Contact Section */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">Contact</h2>
        <div className="text-gray-300 mb-8">
          <p className="font-semibold">Bizvis Inc.  Attn:</p>
          <p>Legal Department</p>
          <p>8 The Green, STE R</p>
          <p>Dover, Delaware 19901</p>
          <p>Email: <a href="mailto:legal@bizvis.io" className="text-[#18A0FB]">legal@bizvis.io</a></p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 w-full">
          <div className="flex items-end">
            <div className="flex flex-col items-center leading-none">
              <img src="/biz logo.png" alt="Bizvis Logo" width={95} height={95} /> {/* Local Image */}
              <span className="text-[6px] -mt-[22px] tracking-tight">BIZVIS</span>
            </div>
            <span className="text-xl font-semibold tracking-wide -ml-2 -translate-y-3">BIZVIS</span>
          </div>
          <div className="flex flex-col items-center gap-2 mt-4 md:mt-0">
            <p className="text-white text-sm mb-2 tracking-wide">Social Media</p>
            <div className="flex gap-4">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <img src="re.youtube.png" alt="YouTube" width={24} height={24} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <img src="re.instagram.png" alt="Instagram" width={24} height={24} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <img src="re.twitter.png" alt="Twitter" width={24} height={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 mb-8"></div>
        <div className="relative flex flex-col md:flex-row justify-between items-start text-sm text-white/80 mb-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[500px] h-[200px] bg-blue-400 opacity-30 blur-[160px] rounded-full" />
          </div>
          <div className="flex flex-col md:flex-row flex-wrap gap-3 md:gap-10 mb-4 md:mb-0 relative z-10 text-center md:text-left w-full md:w-auto">
            <a href="#" className="hover:text-white">Contact Us</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
            <a href="#" className="hover:text-white">Disclaimers</a>
            <a href="#" className="hover:text-white">FAQs</a>
          </div>
          <div className="text-xs text-white/60 leading-relaxed relative z-10 w-full md:w-auto text-center md:text-right md:pr-10">
            © 2025 Bizvis Inc. | See Before You Go™ <br />
            | Stream to Be Chosen™ | All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
