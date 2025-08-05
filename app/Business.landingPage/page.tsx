import Image from "next/image";
import Navbar from "./navbar2";
import Main2 from "./main2";
import BusinessSectionText from "./BusinessSectionText";
import EarlyAccessBenefits from "./EarlyAccessBenefits";
import ShowcaseForm from "./ShowcaseForm";
import Footer2 from "./footer2";

export default function Page() {
  return (
    <div className="flex flex-col w-full"> {/* ✅ Page wrapper for stacking sections */}

      {/* ✅ HERO SECTION (Updated) */}
      <div className="relative min-h-screen w-full flex items-start">
        {/* Background Image */}
        <Image
          src="/hero.jpg"
          alt="Hero Background"
          fill
          className="object-cover brightness-75"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 w-full">
          <Navbar />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row items-start justify-between mt-28 px-6 lg:px-20 text-white w-full">
            {/* LEFT SIDE (Text) */}
            <div
              className="flex-1 max-w-[700px] text-center lg:text-left mx-auto lg:mx-0"
              style={{ lineHeight: '1.1' }}
            >
              <h1 className="text-[32px] sm:text-[38px] md:text-[44px] lg:text-[48px] font-extrabold tracking-tight leading-tight">
               <span className="whitespace-nowrap">
                  STREAM TO BE <span className="text-blue-400">CHOSEN</span>.
                </span>
              </h1>

             <div className="mt-5 space-y-4 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0">
  <p className="text-gray-200 leading-relaxed">
    <strong>Direct marketing, drive more traffic, and boost revenue</strong> — all through real-time streaming, AI-powered insights, and smart analytics. Gain a deeper understanding of your customer patterns and preferences to grow smarter with Bizvis.
  </p>
  <br />
  <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md font-medium shadow-md transition">
    Business Early Access – Sign Up Now
  </button>
  <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
</div>


              {/* ✅ Mobile: Video Icon + Watch Video text INLINE */}
              <div className="mt-10 lg:hidden flex justify-center items-center gap-3">
                <label htmlFor="video-modal" className="cursor-pointer flex items-center gap-3">
                  <img src="/videoplaye1.png" alt="Play Video" className="w-14 h-14" />
                  <span className="font-medium text-white text-lg">Watch Video</span>
                </label>
              </div>
            </div>

            {/* ✅ Desktop: Video Icon on right side */}
            <div className="hidden lg:flex flex-1 justify-end items-center">
              <label
                htmlFor="video-modal"
                className="cursor-pointer mt-[90px] ml-6"
              >
                <img src="/videoplaye1.png" alt="Play Video" className="w-28 h-28" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ VIDEO MODAL */}
      <input type="checkbox" id="video-modal" className="hidden peer" />
      <div className="hidden peer-checked:flex fixed inset-0 bg-black bg-opacity-80 z-50 items-center justify-center px-4">
        <div className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden">
          {/* Close Button */}
          <label
            htmlFor="video-modal"
            className="absolute top-2 right-4 text-white text-3xl font-bold cursor-pointer z-10"
          >
            &times;
          </label>

          {/* Video */}
          <video
            src="/hero.mp4.mp4"
            autoPlay
            controls
            className="w-full h-full rounded-md"
          ></video>
        </div>
      </div>

      {/* Other Sections */}
      <Main2 />
      <BusinessSectionText />
      <EarlyAccessBenefits />
      <ShowcaseForm />
      <Footer2 />
    </div>
  );
}
