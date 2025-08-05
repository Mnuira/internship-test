import Image from "next/image";
import Navbar from "./Bizvi.landing page/navbar";
import SecondSection from "./Bizvi.landing page/SecondSection";
import Desktop2 from "./Bizvi.landing page/Desktop-2"; 
import InfoSection from "./Bizvi.landing page/info-section";
import BusinessSection from "./Bizvi.landing page/business-section";
import SmarterConnections from "./Bizvi.landing page/SmarterConnections";
import ForCustomers from "./Bizvi.landing page/ForCustomers";
import FullPhonesSection from "./Bizvi.landing page/FullPhonesSection";
import ComingSoonSection from "./Bizvi.landing page/ComingSoonSection";
import FAQSection from "./Bizvi.landing page/FAQSection";
import CTASection from "./Bizvi.landing page/CTASection";

export default function Page() {
  return (
    <div className="flex flex-col w-full relative">
      {/* HERO SECTION */}
      <div className="relative min-h-screen w-full flex items-start">
        {/* Background Image */}
        <Image
          src="/new.png"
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
            <div className="flex-1 max-w-[700px] text-center lg:text-left mx-auto lg:mx-0">
              <h1 className="text-[32px] sm:text-[38px] md:text-[44px] lg:text-[48px] font-extrabold tracking-tight leading-tight">
                SEE BEFORE YOU <span className="text-green-400">GO</span>.™<br />
                <span className="whitespace-nowrap">
                  STREAM TO BE <span className="text-blue-400">CHOSEN</span>.
                </span>
              </h1>

              <div className="mt-6 space-y-4 text-sm sm:text-base md:text-lg text-gray-200 max-w-xl mx-auto lg:mx-0">
                <p>
                  Bizvis lets people explore restaurants, gyms, events, and more — live and in real
                  time before they decide where to go. For businesses, it's the fastest way to
                  showcase your space, post instant ads, attract more traffic, and get chosen by
                  customers.
                </p>
                <p className="font-semibold text-white">
                  Sign up now for early access and be first to stream, promote, and grow with Bizvis.
                </p>
              </div>

              {/* ✅ Mobile: Play Icon + "Watch Video" */}
              <div className="mt-8 lg:hidden flex justify-center items-center gap-3">
                <label htmlFor="video-modal" className="cursor-pointer flex items-center gap-3">
                  <img src="/videoplaye1.png" alt="Play Video" className="w-14 h-14" />
                  <span className="font-medium text-white text-lg">Watch Video</span>
                </label>
              </div>

              {/* ✅ Mobile: Original Buttons */}
              <div className="lg:hidden flex flex-col gap-4 mt-6 w-full">
                <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-md font-medium shadow-md transition w-full">
                  Customer Early Access – Sign Up Now
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-medium shadow-md transition w-full">
                  Business Early Access – Sign Up Now
                </button>
              </div>
            </div>

            {/* RIGHT SIDE - Desktop Play Icon */}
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

      {/* ✅ VIDEO MODAL (Shared) */}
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
            src="/hero.mp4.mp4" // 👈 Replace with your actual video file name
            autoPlay
            controls
            className="w-full h-full rounded-md"
          ></video>
        </div>
      </div>

      {/* REMAINING SECTIONS */}
      <SecondSection />
      <Desktop2 />
      <InfoSection />
      <BusinessSection />
      <SmarterConnections />
      <ForCustomers />
      <FullPhonesSection />
      <ComingSoonSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
