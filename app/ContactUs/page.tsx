import React from 'react';
import Navbar from '../PrivacyPolicy/Navbar6';  // Import the Navbar from the appropriate path

export default function ContactUsPage() {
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
          <button className="bg-[#0D1025] text-white px-3 py-1 border border-white/20 rounded-full cursor-pointer">
            Disclaimer
          </button>
          <span>{'>'}</span>
          <button className="bg-white text-black px-3 py-1 rounded-full cursor-default font-semibold">
            Contact Us
          </button>
        </div>
<br />
<br />
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-6">Contact Us - Bizvis Inc.</h1>

        {/* Text below the heading */}
        <p className="text-white mb-6 text-lg text-center">
          If you have questions about our platform, are interested in partnerships, investment opportunities, or early access, please fill out the form below and a member of our team will get back to you.
        </p>
<br />
<br />
        {/* Contact Form */}
        <form action="#" method="POST" className="space-y-6">
          {/* Full Name and Email Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-white mb-2">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                className="w-full px-4 py-2 rounded-md bg-[#1e2233] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#18A0FB]"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 rounded-md bg-[#1e2233] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#18A0FB]"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Organization */}
          <div>
            <label htmlFor="organization" className="block text-sm font-semibold text-white mb-2">Organization (Optional)</label>
            <input
              type="text"
              id="organization"
              name="organization"
              className="w-full px-4 py-2 rounded-md bg-[#1e2233] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#18A0FB]"
              placeholder="Your business name or affiliation"
            />
          </div>

          {/* Inquiry Type */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Inquiry Type *</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center text-white">
                <input
                  type="radio"
                  name="inquiryType"
                  value="Business Interest"
                  className="form-radio text-[#18A0FB]"
                  defaultChecked
                />
                <span className="ml-2">Business Interest</span>
              </label>
              <label className="inline-flex items-center text-white">
                <input
                  type="radio"
                  name="inquiryType"
                  value="Business Partnership"
                  className="form-radio text-[#18A0FB]"
                />
                <span className="ml-2">Business Partnership</span>
              </label>
              <label className="inline-flex items-center text-white">
                <input
                  type="radio"
                  name="inquiryType"
                  value="Investor Inquiry"
                  className="form-radio text-[#18A0FB]"
                />
                <span className="ml-2">Investor Inquiry</span>
              </label>
              <label className="inline-flex items-center text-white">
                <input
                  type="radio"
                  name="inquiryType"
                  value="Media / Press"
                  className="form-radio text-[#18A0FB]"
                />
                <span className="ml-2">Media / Press</span>
              </label>
              <label className="inline-flex items-center text-white">
                <input
                  type="radio"
                  name="inquiryType"
                  value="Other"
                  className="form-radio text-[#18A0FB]"
                />
                <span className="ml-2">Other</span>
              </label>
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">Tell us why you're here</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full px-4 py-2 rounded-md bg-[#1e2233] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#18A0FB]"
              placeholder="Enter your message or question here"
            />
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="agree"
              name="agree"
              required
              className="form-checkbox text-[#18A0FB]"
            />
            <label htmlFor="agree" className="ml-2 text-sm text-white">
              I have read and agree to the <a href="/terms-of-use" className="text-[#18A0FB]">Terms of Use</a> and <a href="/privacy-policy" className="text-[#18A0FB]">Privacy Policy</a>
            </label>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-[#18A0FB] text-white py-2 rounded-md mt-4"
            >
              Submit
            </button>
          </div>
        </form>

        <p className="mt-4 text-sm text-gray-400 text-center">
          Note: This form is intended for general inquiries. If you wish to exercise your privacy rights or request data removal, please contact us directly at{' '}
          <a href="mailto:contact@bizvis.io" className="text-[#18A0FB]">contact@bizvis.io</a>.
        </p>
        <br /><br />
      </div>
    </div>
  );
}
