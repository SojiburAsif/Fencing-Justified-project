import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";

export default function Customers() {
    return (
        <section className="w-full py-12 px-4 bg-white">
            <div className="max-w-7xl px-14 mx-auto">
                {/* Heading */}
                <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10">
                    Why Customers Love <span className="inline-block w-4 h-4 bg-black ml-2 align-middle"></span> Us?
                </h2>

                {/* Layout: stack on small, 80/20 on md+ */}
                <div className="flex flex-col md:flex-row gap-8 items-stretch">
                    {/* Left: Testimonial Card (80%) */}
                    <div className="w-full md:w-4/5 bg-[#F2F4F6] rounded-2xl p-8 relative flex flex-col justify-between md:h-106">
                        <div>
                            {/* Quote Icon */}
                            <FaQuoteLeft className="text-green-500 text-6xl mb-4" />

                            {/* Review Text */}
                            <p className="text-gray-700 leading-relaxed mb-6 text-sm md:text-2xl">
                                I had initial issue with stock availability and delivery.
                                Once the product arrived on site the work has completed very fast
                                (400ft.) Value for money and easy to install. Happy with the product
                            </p>
                        </div>

                        {/* Name area (styled box like screenshot) */}
                        <div className="mt-4">
                            <div className="rounded-xl border border-gray-200 py-3 px-5 inline-flex items-center justify-between w-full max-w-xs ">
                                <span className="font-semibold text-gray-900">– Samuel Varughese</span>
                            </div>
                        </div>

                        {/* Arrows (bottom-right) */}
                        <div className="absolute bottom-6 right-6 flex items-center gap-3">
                            <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
                                <MdOutlineArrowBackIos size={18} />
                            </button>
                            <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
                                <MdOutlineArrowForwardIos size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Right: Customer Image (20%) */}
                    <div className="w-full md:w-1/5 flex items-center justify-center md:h-106">
                        <img
                            src="https://i.ibb.co.com/KxSrbvVS/image-43.png"
                            alt="Customer"
                            className="rounded-2xl shadow-md w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
