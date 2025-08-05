import React from "react";

const ShowcaseForm = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b2d55] to-[#0f3c72] text-white px-4 py-28">
      <div className="w-full max-w-4xl p-10 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-center">Showcase Your Space.</h1>
        <h2 className="text-2xl font-bold text-center text-blue-400 mt-2">Drive More Foot Traffic.</h2>
        <p className="text-center text-gray-300 mt-4 mb-8">
          Early access for venues to join the future of live visibility.
        </p>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Enter your business name"
              className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="tel"
            placeholder="Enter phone number"
            className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Enter code / name"
              className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              className="w-full p-4 rounded-md bg-[#10294d] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Restaurant</option>
              <option>Bar</option>
              <option>Cafe</option>
              <option>Retail</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="url"
              placeholder="Paste links"
              className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="url"
              placeholder="Paste links"
              className="w-full p-4 rounded-md bg-[#10294d] text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-md mt-6 transition duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ShowcaseForm;
