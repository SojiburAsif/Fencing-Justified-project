"use client";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function FooterComponent() {
  return (
    <div className="px-5">
      <footer className="relative py-16  rounded-2xl  bg-gradient-to-br from-[#044e83] via-[#023e66] to-[#010c11]">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden relative">
          <div className="relative text-white p-12 md:p-16 rounded-2xl">
            {/* soft radial glow on the left */}
            <div
              className="absolute -left-36 top-6 w-[520px] h-[520px] rounded-full filter blur-3xl opacity-30"
            />

            <div className="grid md:grid-cols-4 gap-10 relative z-10">
              {/* Newsletter */}
              <div className="space-y-6 flex flex-col items-center md:items-start md:col-span-2 col-span-4">
                <h3 className="text-white text-xl md:text-2xl font-semibold text-center md:text-left">
                  Join Our JF Products
                </h3>
                <p className="text-slate-200 text-base md:text-lg text-center md:text-left">
                  We'll tell you about store updates and discounts
                </p>

                <div className="w-full max-w-md">
                  <div className="bg-[#051d2b] rounded-3xl px-4 py-3 flex items-center w-full">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="bg-transparent placeholder-slate-300 text-base md:text-lg w-full outline-none"
                      aria-label="email"
                    />
                  </div>

                  <label className="flex items-center  gap-3 mt-3 text-base md:text-lg text-slate-300 justify-center md:justify-start">
                    <input type="checkbox" className="w-5 h-5  accent-blue-500" />
                    <span>Yes, subscribe me to your newsletter.</span>
                  </label>

                  <button className="mt-4 bg-white text-black rounded-full px-10 py-2 w-full font-medium text-base md:text-lg">
                    Join Now
                  </button>
                </div>

                {/* Logo and branches */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="rounded-full flex items-center justify-center shadow-md ">
                    <img
                      src="https://i.ibb.co.com/W46PGNDQ/Group-395.png"
                      alt="JF Logo"
                      className="w-24 h-27 "
                    />
                  </div>
                  <div className="text-slate-200 text-base md:text-lg">
                    <div className="font-semibold text-white">Our Branches</div>
                    <div className="opacity-80">Coimbatore, Chennai, Hyderabad, Goa, Kochi</div>
                  </div>
                </div>
              </div>

              {/* Information */}
              <div className="md:col-span-1 col-span-4">
                <h4 className="text-lg md:text-xl font-semibold mb-4">Information</h4>
                <ul className="space-y-3 text-base md:text-lg text-slate-200">
                  <li>Home</li>
                  <li>Shop</li>
                  <li>Our Story</li>
                  <li>Blogs</li>
                  <li>Contact</li>
                </ul>
              </div>

              {/* Helpful */}
              <div className="md:col-span-1 col-span-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg md:text-xl font-semibold mb-4">Helpful</h4>
                  <ul className="space-y-3 text-base md:text-lg text-slate-200">
                    <li>FAQs</li>
                    <li>Terms &amp; Conditions</li>
                    <li>Privacy Policy</li>
                    <li>Shipping Policy</li>
                    <li>My Account</li>
                  </ul>
                </div>

                <div className="mt-6 md:mt-0 md:self-end">
                  <button className="bg-[#b7d733] hover:bg-[#aeda2a] text-[#06283a] px-6 py-2 rounded-full font-medium text-base md:text-lg shadow-sm">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Bar */}
      <div className="bg-white border-t border-white/10 p-2">
        <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-700 mx-44 text-base md:text-lg text-center md:text-left w-full md:w-auto">
            Copyright © 2025 JF Products. All rights reserved
          </p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
              <FaFacebookF className="text-base md:text-lg text-[#111827]" />
            </div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
              <FaInstagram className="text-base md:text-lg text-[#111827]" />
            </div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
              <FaYoutube className="text-base md:text-lg text-[#111827]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
