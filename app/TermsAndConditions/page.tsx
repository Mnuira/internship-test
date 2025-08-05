import React from 'react';
import Navbar from '../PrivacyPolicy/Navbar6';
import Image from 'next/image'; // Make sure to import Image from next/image

export default function TermsConditionsPage() {
  return (
    <div className="bg-[#0D1025] min-h-screen text-white">
      <Navbar />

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
          <button className="bg-white text-black px-3 py-1 rounded-full cursor-default font-semibold">
            Terms & Conditions
          </button>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-3">Terms & Conditions</h1>
        <p className="text-[#18A0FB] font-semibold mb-6 text-lg">May 1-2025</p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          These Terms and Conditions (the “Terms”) govern your access to and use of the early access website operated by Bizvis Inc., a Delaware corporation (“Bizvis,” “we,” “us,” or “our”), located at{' '}
          <a href="https://www.bizvis.io" target="_blank" rel="noopener noreferrer" className="text-[#18A0FB] hover:underline">
            www.bizvis.io
          </a>{' '}
          (the “Site”). By accessing or using the Site, or by submitting your information through any sign-up, investor, or partnership form, you agree to be bound by these Terms and our [Privacy Policy].
        </p>

        <p className="text-gray-300 mb-6 leading-relaxed">
          If you do not agree to these Terms, you may not access or use the Site.
        </p>

        {/* 1. Purpose of the Site */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">1. Purpose of the Site</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The Site is designed to collect early interest from individuals and businesses in the Bizvis platform, which is under development. The Site provides a preliminary overview of the product concept and allows potential customers, business participants, investors, and partners to express interest in future engagement.
        </p>
        <p className="text-gray-300 font-semibold mt-3">
          Submission of your information does not create a binding business relationship, nor does it grant any right of access to the final product, service-level commitments, or partnership agreements.
        </p>

        {/* 2. Eligibility */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">2. Eligibility</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          By using the Site, you represent that you are:
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-6 space-y-1">
          <li>At least 18 years of age;</li>
          <li>Providing information that is truthful, accurate, and submitted on your own behalf or with proper authority on behalf of an entity.</li>
        </ul>

        {/* 3. Account Creation and Communication */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">3. Account Creation and Communication</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          While no full user account is created at this stage, you may be added to a communication list to receive:
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1">
          <li>Early access invitations;</li>
          <li>Platform updates;</li>
          <li>Investor or partnership materials (if applicable).</li>
        </ul>
        <p className="text-gray-300 mb-6">
          You may unsubscribe at any time via the instructions in our emails or by contacting us at{' '}
          <a href="mailto:privacy@bizvis.io" className="text-[#18A0FB] font-medium">privacy@bizvis.io</a>.
        </p>

        {/* 4. Ownership and Intellectual Property */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">4. Ownership and Intellectual Property</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          All content, branding, trademarks, and concepts presented on the Site are the sole property of Bizvis Inc. or its licensors. 
          You may not copy, reproduce, modify, or distribute any part of the Site or its content without prior written consent from Bizvis.
        </p>

        {/* 5. Restrictions on Use */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">5. Restrictions on Use</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          You agree not to:
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-6 space-y-1">
          <li>Interfere with or disrupt the operation of the Site;</li>
          <li>Attempt to gain unauthorized access to any system or data;</li>
          <li>Use the Site to submit unlawful or harmful content;</li>
          <li>Impersonate any other individual or entity in your submissions.</li>
        </ul>

        {/* 6. Disclaimer of Warranties */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">6. Disclaimer of Warranties</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The Site and all related information are provided on an “as is” and “as available” basis. Bizvis makes no representations or warranties of any kind, express or implied, including but not limited to the implied warranties of merchantability, fitness for a particular purpose, or non infringement.
        </p>
        <p className="text-gray-300 leading-relaxed mb-6">
          Bizvis does not guarantee that the platform described will be launched, or that any submitted expression of interest will result in future access, investment opportunities, or partnerships.
        </p>

        {/* 7. Limitation of Liability */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">7. Limitation of Liability</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          To the maximum extent permitted by applicable law, Bizvis shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your use of or inability to use the Site or any communications received as a result of your submission.
        </p>

        {/* 8. Third-Party Tools and Links */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">8. Third-Party Tools and Links</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          The Site may incorporate third-party tools (e.g., Google Analytics) or links to third-party websites. Bizvis is not responsible for the content, availability, or data practices of third parties.
        </p>

        {/* 9. Governing Law and Jurisdiction */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">9. Governing Law and Jurisdiction</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          These Terms shall be governed by the laws of the State of Delaware, without regard to its conflict of laws principles. Any dispute arising under these Terms shall be brought exclusively in the courts of competent jurisdiction located in Delaware, unless otherwise required by applicable consumer protection law.
        </p>

        {/* 10. Changes to Terms */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">10. Changes to Terms</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          Bizvis reserves the right to modify these Terms at any time. Updates will be posted on this page with the revised “Effective Date.” Continued use of the Site after such changes constitutes acceptance of the revised Terms.
        </p>

        {/* 11. Contact Information */}
        <h2 className="text-[#18A0FB] font-semibold text-lg mb-3 mt-10">11. Contact Information</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          For questions about these Terms, contact:
        </p>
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
              <Image src="/biz logo.png" alt="Bizvis Logo" width={95} height={95} />
              <span className="text-[6px] -mt-[22px] tracking-tight">BIZVIS</span>
            </div>
            <span className="text-xl font-semibold tracking-wide -ml-2 -translate-y-3">BIZVIS</span>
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
