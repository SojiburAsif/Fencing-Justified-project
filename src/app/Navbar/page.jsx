"use client";
import React, { useState } from "react";
import { FaUser, FaSearch, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white text-black shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-20 flex items-center justify-between">
          {/* LEFT - desktop links */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-lg">
            <Link href="#" className="hover:text-blue-600">Home</Link>
            <Link href="#" className="hover:text-blue-600">Shop</Link>
            <Link href="#" className="hover:text-blue-600">Blog</Link>
            <Link href="#" className="hover:text-blue-600">Contact</Link>
          </div>

          {/* CENTER - logo */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <img
              src="https://i.ibb.co/b9sNpf0/Group.png"
              alt="Logo"
              className="w-18 h-18 sm:w-32 md:w-36 object-contain"
            />
          </div>


          {/* RIGHT - desktop actions */}
          <div className="hidden md:flex items-center space-x-9 text-lg">
            <div className="flex items-center space-x-1">
              <button className="hover:text-blue-600 font-medium">Login</button>
              <FaUser className="text-lg cursor-pointer hover:text-blue-600" />
            </div>
            <FaSearch className="text-lg cursor-pointer hover:text-blue-600" />
            <FaShoppingCart className="text-lg cursor-pointer hover:text-blue-600" />
          </div>

          {/* MOBILE - hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="p-2 rounded-md focus:outline-none"
            >
              {open ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`md:hidden transition-max-h duration-300 overflow-hidden ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="px-4 pb-4 pt-2 space-y-3 text-lg">
          <Link href="#" className="block py-2 font-medium hover:text-blue-600">Home</Link>
          <Link href="#" className="block py-2 font-medium hover:text-blue-600">Shop</Link>
          <Link href="#" className="block py-2 font-medium hover:text-blue-600">Blog</Link>
          <Link href="#" className="block py-2 font-medium hover:text-blue-600">Contact</Link>

          <div className="border-t pt-3 flex items-center justify-between">
            <button className="font-medium hover:text-blue-600">Login</button>
            <div className="flex items-center space-x-4">
              <FaUser className="text-lg" />
              <FaSearch className="text-lg" />
              <FaShoppingCart className="text-lg" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
