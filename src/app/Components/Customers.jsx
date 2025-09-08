"use client";
import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";

export default function Customers() {
  return (
    <section className="w-full py-10 px-4 bg-white">
      <div className="max-w-7xl mx-auto md:px-12 lg:px-12">
        {/* Heading */}
        <h2 className="text-center text-2xl md:text-3xl font-semibold mb-8 md:mb-10">
          Why Customers Love
          <span className="inline-block w-4 h-4 bg-black ml-2 align-middle" />
          <span className="sr-only"> Us?</span>
        </h2>

        {/* Layout */}
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          {/* Left: Testimonial Card (80%) */}
          <div className="w-full md:w-4/5 bg-[#F2F4F6] rounded-2xl p-6 md:p-8 relative flex flex-col">
            <div>
              {/* Quote Icon */}
              <FaQuoteLeft className="text-green-500 text-4xl md:text-6xl mb-4" />

              {/* Review Text */}
              <p className="text-gray-700 leading-relaxed mb-6 text-sm md:text-lg lg:text-xl">
                I had initial issue with stock availability and delivery. Once the product
                arrived on site the work has completed very fast (400ft.) Value for money and
                easy to install. Happy with the product
              </p>
            </div>

            {/* Name area with background image */}
            <div
              className="mt-auto rounded-xl border border-gray-200 py-4 px-4 w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url("https://i.ibb.co.com/5Ws9jP7R/image-8.png")',
              }}
            >
              <span className="font-semibold text-gray-900 text-base md:text-2xl">
                – Samuel Varughese
              </span>
            </div>

            {/* Arrows (bottom-right) */}
            <div className="absolute right-4 md:right-12 bottom-4 md:bottom-10 flex items-center gap-3">
              <button
                aria-label="previous testimonial"
                className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-50 shadow-sm transition"
              >
                <MdOutlineArrowBackIos size={16} />
              </button>
              <button
                aria-label="next testimonial"
                className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-50 shadow-sm transition"
              >
                <MdOutlineArrowForwardIos size={16} />
              </button>
            </div>
          </div>

          {/* Right: Customer Image (20%) */}
          <div className="w-full md:w-1/5 flex items-center justify-center mt-6 md:mt-0">
            <img
              src="https://i.ibb.co.com/KxSrbvVS/image-43.png"
              alt="Customer"
              className="rounded-2xl shadow-md w-full h-48 md:h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
