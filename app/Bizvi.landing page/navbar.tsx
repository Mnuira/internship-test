import Image from "next/image";
import { FaBars } from "react-icons/fa";
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-16 py-4 text-white relative z-50">
      
      {/* Logo with tiny BIZVIS below */}
      <div className="flex flex-col items-center leading-none">
        <Image src="/biz logo.png" alt="Bizvis Logo" width={95} height={95} />
        <span className="text-[6px] -mt-[22px] tracking-tight">BIZVIS</span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex items-center gap-10">
        <li className="hover:text-gray-200 cursor-pointer">
          <Link href="/">Home</Link>
        </li>
        <li className="hover:text-gray-200 cursor-pointer">
          <Link href="/ContactUs">Contact us</Link>
        </li>
        <li className="text-green-400 font-semibold cursor-pointer">
          <Link href="/bync-ai">BYNC AI</Link>
        </li>

        {/* Buttons with extra gap */}
        <div className="flex items-center gap-4 ml-12">
          <Link href="/CustomerSignupLandingPage">
            <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-md font-medium shadow-md transition">
              Customer Early Access – Sign Up Now
            </button>
          </Link>
          <Link href="/Business.landingPage">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md font-medium shadow-md transition">
              Business Early Access – Sign Up Now
            </button>
          </Link>
        </div>
      </ul>

      {/* Mobile Hamburger */}
      <label htmlFor="menu-toggle" className="lg:hidden text-2xl cursor-pointer absolute right-6 top-1/2 -translate-y-1/2">
        <FaBars />
      </label>
      <input type="checkbox" id="menu-toggle" className="hidden peer" />

      {/* Mobile Menu */}
      <div className="hidden peer-checked:flex lg:hidden mt-4 flex-col gap-4 bg-black/80 p-4 rounded-md text-center absolute top-full right-6 w-48">
        <Link href="/">Home</Link>
        <Link href="/contact">Contact us</Link>
        <Link href="/bync-ai">BYNC AI</Link>
      </div>
    </nav>
  );
}
