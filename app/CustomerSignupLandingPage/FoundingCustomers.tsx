import React from "react";

export default function FoundingCustomers() {
  return (
    <section className="bg-[#0a122f] py-16 px-6 md:px-12 lg:px-24 text-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-3">
          Founding Customers Perks
        </h2>
        <p className="text-2xl font-extrabold text-green-500 mb-12">
          — For Early Signups Only
        </p>

        {/* Cards Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {/* Card 1 */}
          <div className="bg-[#16204e] rounded-xl p-6 flex flex-col items-center gap-4 shadow-md border border-green-600">
            <div className="bg-green-500 rounded-full p-3">
              {/* Icon: Ribbon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 3v16l7-5 7 5V3H5z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg">Founding Member Badge</h3>
            <p className="text-gray-300 text-sm text-center">
              Your legacy status forever in-app
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#16204e] rounded-xl p-6 flex flex-col items-center gap-4 shadow-md border border-green-600">
            <div className="bg-green-500 rounded-full p-3">
              {/* Icon: Camera */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg">Early Beta Access</h3>
            <p className="text-gray-300 text-sm text-center">
              Be first to experience Bizvis
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#16204e] rounded-xl p-6 flex flex-col items-center gap-4 shadow-md border border-green-600">
            <div className="bg-green-500 rounded-full p-3">
              {/* Icon: Speakerphone */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 5l6 6-6 6M5 11v2a6 6 0 0012 0v-2a6 6 0 00-12 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg">VIP SMS Invites</h3>
            <p className="text-gray-300 text-sm text-center">
              Get launch drops and perks via text – email us at{" "}
              <a
                href="mailto:legal@bizvis.io"
                className="underline text-blue-400"
              >
                legal@bizvis.io
              </a>
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#16204e] rounded-xl p-6 flex flex-col items-center gap-4 shadow-md border border-green-600">
            <div className="bg-green-500 rounded-full p-3">
              {/* Icon: Speakerphone (same as card 3) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 5l6 6-6 6M5 11v2a6 6 0 0012 0v-2a6 6 0 00-12 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg">Local Venue Perks</h3>
            <p className="text-gray-300 text-sm text-center">
              Free access, discounts, and more <br />
              <em>(coming soon)</em>
            </p>
          </div>
        </div>

        {/* Button */}
        <button className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-md font-semibold shadow-md transition">
          Customer Early Access – Sign Up Now
        </button>
      </div>
    </section>
  );
}
