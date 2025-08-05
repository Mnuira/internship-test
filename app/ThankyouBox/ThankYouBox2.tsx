import React from 'react';

const ThankYouBox2 = () => {
  return (
    <div className="max-w-md w-full rounded-[20px] bg-gradient-to-br from-[#1b2c84] to-[#3a6af4] p-6 text-white relative">
      <button className="absolute top-4 right-4 text-white text-xl font-bold">×</button>
      <div className="flex justify-center mb-4">
        <img src="/thankyou-icon.svg" alt="icon" className="w-14 h-14" />
      </div>
      <h3 className="text-center text-2xl font-semibold mb-2">Thank you</h3>
      <p className="text-center text-sm">
        Thank you for your interest in Bizvis and the future of customer and business connections!
      </p>
    </div>
  );
};

export default ThankYouBox2;
