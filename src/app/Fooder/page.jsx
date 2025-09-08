// FooterComponent.jsx
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function FooterComponent() {
  return (
    <div className="p-3">
      <footer className="bg-gradient-to-br rounded-3xl from-[#022a47] via-[#023e66] to-[#010c11] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-18">
          <div className="relative rounded-2xl overflow-hidden">
            {/* soft radial glow on the left */}
            <div
              aria-hidden
              className="absolute -left-36 top-6 w-[420px] h-[420px] rounded-full filter blur-3xl opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(176,221,29,0.18), rgba(11,40,60,0.02) 40%, transparent 60%)",
              }}
            />

            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
                {/* Newsletter / big left */}
                <div className="md:col-span-2 flex flex-col items-center md:items-start">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center md:text-left">
                    Join Our JF Products
                  </h3>
                  <p className="text-slate-200 mt-2 text-center md:text-left max-w-xl">
                    We'll tell you about store updates and discounts
                  </p>

                  <div className="w-full max-w-md mt-4">
                    <div className="bg-[#051d2b] rounded-3xl px-3 py-2 flex items-center w-full">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="bg-transparent placeholder-slate-300 text-base md:text-lg w-full outline-none px-2 py-1"
                        aria-label="email"
                      />
                    </div>

                    <label className="flex items-center gap-3 mt-3 text-base text-slate-300">
                      <input type="checkbox" className="w-4 h-4 accent-blue-500" />
                      <span>Yes, subscribe me to your newsletter.</span>
                    </label>

                    <button className="mt-4 bg-white text-black rounded-full px-6 py-2 w-full md:w-auto font-medium text-base">
                      Join Now
                    </button>
                  </div>

                  {/* Logo + branches */}
                  <div className="mt-6 md:mt-8 flex items-center gap-4">
                    <div className="rounded-full flex items-center justify-center shadow-md ">
                      <img
                        src="https://i.ibb.co.com/W46PGNDQ/Group-395.png"
                        alt="JF Logo"
                        className="w-20 h-20 object-contain"
                      />
                    </div>

                    <div className="text-slate-200">
                      <div className="font-semibold text-white">Our Branches</div>
                      <div className="opacity-80 text-sm md:text-base">
                        Coimbatore, Chennai, Hyderabad, Goa, Kochi
                      </div>
                    </div>
                  </div>
                </div>

                {/* Information */}
                <div className="md:col-span-1">
                  <h4 className="text-lg md:text-xl font-semibold mb-4">Information</h4>
                  <ul className="space-y-3 text-base md:text-lg text-slate-200">
                    <li className="hover:text-white cursor-pointer">Home</li>
                    <li className="hover:text-white cursor-pointer">Shop</li>
                    <li className="hover:text-white cursor-pointer">Our Story</li>
                    <li className="hover:text-white cursor-pointer">Blogs</li>
                    <li className="hover:text-white cursor-pointer">Contact</li>
                  </ul>
                </div>

                {/* Helpful */}
                <div className="md:col-span-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg md:text-xl font-semibold mb-4">Helpful</h4>
                    <ul className="space-y-3 text-base md:text-lg text-slate-200">
                      <li className="hover:text-white cursor-pointer">FAQs</li>
                      <li className="hover:text-white cursor-pointer">Terms &amp; Conditions</li>
                      <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                      <li className="hover:text-white cursor-pointer">Shipping Policy</li>
                      <li className="hover:text-white cursor-pointer">My Account</li>
                    </ul>
                  </div>

                  <div className="mt-6 md:mt-0 md:self-end">
                    <button className="bg-[#b7d733] hover:bg-[#aeda2a] text-[#06283a] px-5 py-2 rounded-full font-medium text-base shadow-sm">
                      Contact Us
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}

      </footer>
      <div className="bg-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-2 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-700 text-sm md:text-base text-center md:text-left w-full md:w-auto">
            Copyright © 2025 JF Products. All rights reserved
          </p>

          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"
            >
              <FaFacebookF className="text-base md:text-lg text-[#111827]" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"
            >
              <FaInstagram className="text-base md:text-lg text-[#111827]" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"
            >
              <FaYoutube className="text-base md:text-lg text-[#111827]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
