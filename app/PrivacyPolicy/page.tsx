import Navbar from './Navbar6'; // adjust the path as needed
import Image from 'next/image';
import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#0D1025] min-h-screen text-white">
      <Navbar />

      {/* Breadcrumb */}
      <div className="px-6 sm:px-10 pt-6 flex items-center gap-2">
        <button className="bg-[#0D1025] text-white text-sm px-4 py-2 border border-white rounded-full">
          Home
        </button>
        <span className="text-white">{'>'}</span>
        <button className="bg-white text-black text-sm px-4 py-2 rounded-full">
          Privacy Policy
        </button>
      </div>

      {/* Page Content */}
      <div className="px-6 sm:px-10 pt-6 pb-20">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <h2 className="text-lg text-[#18A0FB] font-semibold mb-4">February 2025</h2>

        <p className="text-base leading-relaxed text-gray-300 mb-6">
          This Privacy Policy (the “Policy”) describes how Bizvis Inc., a Delaware corporation (“Bizvis,” “we,” “us,” or “our”), collects, uses, discloses, and retains personal information in connection with its early access website located at 
          <a href="https://www.bizvis.io" className="text-[#18A0FB] hover:underline ml-1">www.bizvis.io</a> (the “Site”). This Policy applies to information submitted through the Site by individuals and businesses interested in early access to the Bizvis platform, including prospective customers, businesses, investors, and partners (collectively, “Users” or “you”).
        </p>

        <p className="text-base leading-relaxed text-gray-300 mb-6">
          This Policy is intended to comply with applicable U.S. data privacy laws, including, where applicable, the California Consumer Privacy Act of 2018 as amended by the California Privacy Rights Act of 2020 (collectively, the “CCPA”), the Virginia Consumer Data Protection Act (“VCDPA”), the Colorado Privacy Act (“CPA”), the Connecticut Data Privacy Act (“CTDPA”), and the Utah Consumer Privacy Act (“UCPA”).
        </p>

        {/* Sections */}
        <div className="px-6 sm:px-10 pt-0 pb-20">
          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">1. Information We Collect</h3>
          <p className="text-base leading-relaxed text-gray-300 mb-4">
            We may collect the following categories of personal information when you interact with the Site:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mb-8">
            <li><span className="font-bold text-white">Identifiers:</span> such as your name, email address, and IP address.</li>
            <li><span className="font-bold text-white">Professional or Business Information:</span> such as your business name, role, contact details, and industry.</li>
            <li><span className="font-bold text-white">Internet or Network Activity:</span> such as pages viewed, browser type, and other technical data through cookies or tracking technologies.</li>
            <li><span className="font-bold text-white">Investor Interest Information:</span> if voluntarily provided, including your name, email address, and expressed interest in receiving investment-related communications.</li>
            <li><span className="font-bold text-white">Partnership Inquiry Information:</span> such as your organization name, contact details, and partnership proposal details.</li>
          </ul>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">2. Purposes of Collection and Use</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mb-8">
            <li>To register early interest from potential customers and businesses in the Bizvis platform;</li>
            <li>To communicate with you regarding early access opportunities, product updates, and launch announcements;</li>
            <li>To evaluate interest and market demand for our pre-launch services;</li>
            <li>To manage investor and partnership inquiries;</li>
            <li>To comply with legal obligations and respond to lawful requests; and</li>
            <li>To improve the performance and functionality of the Site.</li>
          </ul>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">3. Disclosure of Personal Information</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mb-8">
            <li><span className="font-bold text-white">Service Providers:</span> including website hosting, CRM, analytics, or email communication services.</li>
            <li><span className="font-bold text-white">Corporate Affiliates or Successors:</span> in connection with a merger, acquisition, or corporate transaction involving Bizvis.</li>
            <li><span className="font-bold text-white">Legal Authorities:</span> if required by law, regulation, or valid legal process.</li>
          </ul>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">4. Your Privacy Rights</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mb-8">
            <li>The right to request access to and a copy of your personal information;</li>
            <li>The right to request deletion of personal information, subject to certain exceptions;</li>
            <li>The right to correct inaccurate personal information;</li>
            <li>The right to opt out of certain types of data sharing (if applicable);</li>
            <li>The right to appeal a denied request (where required by law).</li>
          </ul>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">5. Data Retention and Security</h3>
          <p className="text-base leading-relaxed text-gray-300 mb-8">
            We retain personal information only as long as necessary. Bizvis implements safeguards to protect data against unauthorized access, use, or disclosure.
          </p>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">6. Cookies and Tracking Technologies</h3>
          <p className="text-base leading-relaxed text-gray-300 mb-8">
            We may use cookies or similar technologies to collect technical data for analytics and performance. Manage your cookie preferences through your browser settings.
          </p>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">7. Changes to This Policy</h3>
          <p className="text-base leading-relaxed text-gray-300 mb-8">
            We reserve the right to update this Policy at any time. Changes will be communicated via email or notice on the Site.
          </p>

          <h3 className="text-xl font-semibold text-[#18A0FB] mb-4 mt-10">8. Contact Information</h3>
          <div className="text-base leading-relaxed text-white space-y-1">
            <p className="font-semibold">Bizvis Inc.</p>
            <p>Attn: Privacy Officer</p>
            <p>8 The Green, STE R</p>
            <p>Dover, Delaware 19901</p>
            <p>Email: <a href="mailto:privacy@bizvis.io" className="text-[#18A0FB]">privacy@bizvis.io</a></p>
          </div>
        </div>
      </div>

      {/* =================== FOOTER =================== */}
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
