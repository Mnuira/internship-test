import React from 'react';

const PartnerForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b0c2a] to-[#2a45c4] px-4 py-10">
      <div className="w-full max-w-[700px] rounded-[20px] bg-gradient-to-b from-[#1d1d54] to-[#2d5ee8] p-8 text-white shadow-lg">

        {/* Heading */}
        <h2 className="text-[28px] md:text-[32px] font-bold text-center leading-tight mb-2">
          Partner with Bizvis — 
          <span className="text-[#00E3F6]">Let’s Build
            <br />
             the Future Together</span>
        </h2>
<br />
        {/* Subheading */}
        <p className="text-center text-[15px] text-gray-200 mb-6 leading-relaxed">
          This officially opens a dialogue between Bizvis and the <br className="hidden md:block" />
          potential partner, showing intent to work together — <br className="hidden md:block" />
          whether that’s through camera integration, technology, <br className="hidden md:block" />
          promotion, or data-sharing.
        </p>
   <br />
        {/* Form */}
        <form className="space-y-6 text-[16px]">

          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className="text-sm font-medium block mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Company / Organization</label>
              <input
                type="text"
                placeholder="Enter your email"
                className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className="text-sm font-medium block mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Phone Number (Optional)</label>
              <input
                type="tel"
                placeholder="Enter phone number"
                className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
              />
            </div>
          </div>

          {/* Dropdown */}
          <div>
            <label className="text-sm font-medium block mb-2">Type of Partnership</label>
            <select className="w-full rounded-[10px] bg-white/10 text-white px-4 py-2 outline-none focus:ring-2 ring-blue-300">
              <option className="text-black">Tech Integration</option>
              <option className="text-black">Marketing</option>
              <option className="text-black">Data Sharing</option>
              <option className="text-black">Other</option>
            </select>
          </div>

          {/* Website / LinkedIn */}
          <div>
            <label className="text-sm font-medium block mb-2">Website / LinkedIn (Optional)</label>
            <input
              type="url"
              placeholder="Enter links"
              className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
            />
          </div>

          {/* Idea Text */}
          <div>
            <label className="text-sm font-medium block mb-2">Tell us why you're idea</label>
            <textarea
              rows={4}
              placeholder="Write"
              className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
            ></textarea>
          </div>

          {/* Radio Group */}
          <div>
            <label className="text-sm font-medium block mb-2">Availability for a quick call?</label>
            <div className="flex space-x-6">
              <label className="flex items-center space-x-2">
                <input type="radio" name="availability" value="yes" className="accent-cyan-400" />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="availability" value="no" className="accent-cyan-400" />
                <span>No</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold py-2 rounded-full hover:opacity-90 transition"
          >
            Send Proposal
          </button>
        </form>
      </div>
    </div>
  );
};

export default PartnerForm;
