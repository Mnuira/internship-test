import React from 'react';

const InvestorForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b0c2a] to-[#2a45c4] px-4 py-10">
      <div className="w-full max-w-[700px] rounded-[20px] bg-gradient-to-b from-[#1d1d54] to-[#2d5ee8] p-8 text-white shadow-lg">

        {/* Heading */}
        <h2 className="text-[32px] leading-snug font-bold text-center mb-2">
          Become an Investor in the Future of<br />
          how business <span className="text-[#00E3F6]">and customers engage</span><br />
          <span className="text-[#00E3F6]">in real-time!</span>
        </h2>

        {/* Subheading */}
        <p className="text-center text-[15px] mb-6 text-gray-200">
          Join our visionary investor circle and be part <br className="hidden md:block" />
          of transforming how people explore the world <br className="hidden md:block" />
          around them.
        </p>

        {/* Form */}
        <form className="space-y-6 text-[16px]">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
    <div>
      <label className="text-sm font-medium block mb-2">
        Full Name<span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        placeholder="Enter full name"
        className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
        required
      />
    </div>
    <div>
      <label className="text-sm font-medium block mb-2">
        Email Address<span className="text-red-500">*</span>
      </label>
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
        required
      />
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
    <div>
      <label className="text-sm font-medium block mb-2">
        LinkedIn or website (Optional)
      </label>
      <input
        type="url"
        placeholder="Enters Links"
        className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
      />
    </div>
    <div>
      <label className="text-sm font-medium block mb-2">Type of Investor</label>
      <select className="w-full rounded-[10px] bg-white/10 text-white px-4 py-2 outline-none focus:ring-2 ring-blue-300">
        <option className="text-black">Angel</option>
        <option className="text-black">VC</option>
        <option className="text-black">Institutional</option>
        <option className="text-black">Other</option>
      </select>
    </div>
  </div>

  <div>
    <label className="text-sm font-medium block mb-2">
      Tell us a bit about your interest
    </label>
    <textarea
      rows={4}
      placeholder="Write"
      className="w-full rounded-[10px] bg-white/10 text-white placeholder-white px-4 py-2 outline-none focus:ring-2 ring-blue-300"
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold py-2 rounded-full hover:opacity-90 transition"
  >
    Submit Interest
  </button>
</form>

      </div>
    </div>
  );
};

export default InvestorForm;
