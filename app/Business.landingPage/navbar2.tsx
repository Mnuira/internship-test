import Image from "next/image";
import { FaBars } from "react-icons/fa";
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-16 py-4 text-white relative z-50 w-full">
      
      {/* LEFT: Logo + Menu */}
      <div className="flex items-center gap-10">
        {/* Logo with tiny BIZVIS below */}
        <div className="flex flex-col items-center leading-none">
          <Image src="/biz logo.png" alt="Bizvis Logo" width={95} height={95} />
          <span className="text-[6px] -mt-[22px] tracking-tight">BIZVIS</span>
        </div>

        {/* Desktop Menu (Left aligned) */}
        <ul className="hidden lg:flex items-center gap-8">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">
           <Link href="/ContactUs">Contact us</Link>
           </li>
        </ul>
      </div>

      {/* RIGHT: Desktop Button */}
      <div className="hidden lg:flex items-center">
        <a
          href="Business.landingPage"  // Add your desired URL here
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md font-medium shadow-md transition"
        >
          Business Early Access – Sign Up Now
        </a>
      </div>

      {/* Mobile Hamburger */}
      <label
        htmlFor="menu-toggle"
        className="lg:hidden text-2xl cursor-pointer absolute right-6 top-1/2 -translate-y-1/2"
      >
        <FaBars />
      </label>
      <input type="checkbox" id="menu-toggle" className="hidden peer" />

      {/* Mobile Menu */}
      <div className="hidden peer-checked:flex lg:hidden mt-4 flex-col gap-4 bg-black/80 p-4 rounded-md text-center absolute top-full right-6 w-48">
        <a className="hover:text-gray-200 cursor-pointer">Home</a>
        <a className="hover:text-gray-200 cursor-pointer">Contact us</a>
        <a
          href="Business.landingPage"  // Add your desired URL here
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium shadow-md transition"
        >
          Business Early Access
        </a>
      </div>
    </nav>
  );
}
