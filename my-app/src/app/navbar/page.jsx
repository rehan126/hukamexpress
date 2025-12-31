"use client";

import Link from "next/link";
import { FaStore } from "react-icons/fa";
import { GrServices } from "react-icons/gr";
import { IoIosHome } from "react-icons/io";
import { MdLocalGroceryStore } from "react-icons/md";
import { RiMotorbikeFill } from "react-icons/ri";

export default function Navbar() {
  return (
    <header className="fixed top-5 left-10 right-10 mx-auto bg-white shadow-md rounded-4xl z-50">
      <div className="container mx-auto flex items-center justify-between gap-2 px-3 py-2">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <img
            src="https://hukamexpress.com/_next/image?url=%2Fimages%2Flogo.jpeg&w=128&q=75"
            alt="Logo"
            className="w-30 h-20 rounded-full"
          />
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-2 text-gray-700 font-medium">
          <Link href="/" className="flex items-center gap-1 bg-gray-100 p-2 rounded-xl text-blue-600">
            <IoIosHome /> Home
          </Link>
          <Link href="/services" className="flex items-center gap-1  hover:text-blue-600 hover:bg-gray-50 p-2 hover:rounded-xl">
            <GrServices /> Services
          </Link>
          <Link href="/become-rider" className="flex items-center gap-1  hover:text-blue-600 hover:bg-gray-50 p-2 hover:rounded-xl">
            <RiMotorbikeFill /> Become Rider
          </Link>
          <Link href="/register-store" className="flex items-center gap-1  hover:text-blue-600 hover:bg-gray-50 p-2 hover:rounded-xl">
            <FaStore /> Register Your Store
          </Link>
        {/* ORDER BUTTON */}
        <Link
          href="/order"
          className="flex items-center gap-2 bg-orange-500 text-white font-medium py-1 px-4 rounded-2xl hover:bg-orange-400"
        >
          <MdLocalGroceryStore /> Order Now
        </Link>
        </nav>


      </div>
    </header>
  );
}
