export default function EarlyAccessForm() {
  return (
    <div className="bg-gradient-to-b from-[#0e1a2b] to-[#1b3052] py-16 px-4 sm:px-8 md:px-12 lg:px-32 text-white text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-2">
        Unlock Early
      </h2>
      <h3 className="text-3xl md:text-4xl font-extrabold text-green-500 mb-10">
        Access to Bizvis
      </h3>

      <form className="w-full max-w-4xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-left">
            <label className="block text-sm mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter Your name"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-white/30 focus:outline-none"
            />
          </div>
          <div className="text-left">
            <label className="block text-sm mb-2">Email Address<span className="text-red-500">*</span></label>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-white/30 focus:outline-none"
            />
          </div>
          <div className="text-left md:col-span-2">
            <label className="block text-sm mb-2">Phone Number (Optional)</label>
            <input
              type="text"
              placeholder="Enter phone number"
              className="w-full px-4 py-3 rounded-md bg-transparent border border-white/30 focus:outline-none"
            />
          </div>
          <div className="text-left">
            <label className="block text-sm mb-2">Zip Code Or City</label>
            <div className="relative">
              <select className="w-full px-4 py-3 rounded-md bg-transparent border border-white/30 pr-10 appearance-none focus:outline-none">
                <option>Geo-targeting</option>
              </select>
              {/* Custom SVG icon */}
              <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg
                  className="h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          <div className="text-left">
            <label className="block text-sm mb-2">How did you hear about us?</label>
            <div className="relative">
              <select className="w-full px-4 py-3 rounded-md bg-transparent border border-white/30 pr-10 appearance-none focus:outline-none">
                <option>Track referral sources</option>
              </select>
              {/* Custom SVG icon */}
              <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg
                  className="h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="text-left mt-6">
          <p className="mb-4">
            What types of places are you most excited to preview live on Bizvis?
          </p>
          <div className="space-y-3">
            {[
              "Nightlife – Bars, clubs, lounges, and nightlife venues",
              "Restaurants – Dining spots, cafés, food halls, etc.",
              "Gyms – Fitness centers, boutique studios, yoga classes",
              "Events & Festivals – Live music, pop-ups, public gatherings",
              "Retail Experiences – In-store events, new drops, shopping energy",
            ].map((item, i) => (
              <label key={i} className="flex items-start space-x-2">
                <input type="checkbox" className="mt-1 accent-green-500" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-center pt-6">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 px-10 py-3 rounded-md text-white font-semibold shadow-lg transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
