// CustomersContact.jsx
import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function CustomersContact() {
    return (
        <section className="w-full px-5 py-9">

            <div className="max-w-7xl mx-auto relative px-12">
                {/* outer rounded white container with subtle border */}
                <div className="rounded-2xl border  border-gray-200 overflow-hidden p-3 bg-white">

                    {/* top center pill (overlapping) */}
                    <div className="flex justify-center absolute left-1/2  transform -translate-x-1/2 z-10">
                        <div className="relative -top-6">
                            {/* pill - matches screenshot: small, rounded, lime */}
                            <span className="inline-block bg-lime-400 text-xs  font-semibold px-4 py-1 rounded-full shadow-sm tracking-wide">
                                OUR BRANCHES
                            </span>
                        </div>
                    </div>

                    {/* branch icons row */}
                    <div className="mt-2 flex justify-center gap-8 items-center mb-8">
                        {/* selected */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-lg border-2 border-lime-200 bg-lime-50 flex items-center justify-center p-2 shadow-sm">
                                <img
                                    src="https://i.ibb.co/99Y2jBM7/Frame.png"
                                    alt="Coimbatore"
                                    className="max-h-12"
                                />
                            </div>
                            <span className="text-xs mt-2 font-semibold">COIMBATORE</span>
                        </div>

                        {/* other icons grouping */}
                        <div className="flex gap-6 items-center">
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-lg border border-gray-200 flex items-center justify-center p-2">
                                    <img src="https://i.ibb.co/GGtDPzh/Frame-1.png" alt="Chennai" className="max-h-12" />
                                </div>
                                <span className="text-xs mt-2">CHENNAI</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-lg border border-gray-200 flex items-center justify-center p-2">
                                    <img src="https://i.ibb.co/dwCKHbFL/Frame-2.png" alt="Hyderabad" className="max-h-12" />
                                </div>
                                <span className="text-xs mt-2">HYDERABAD</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-lg border border-gray-200 flex items-center justify-center p-2">
                                    <img src="https://i.ibb.co/S7rVYpr6/Frame-3.png" alt="Goa" className="max-h-12" />
                                </div>
                                <span className="text-xs mt-2">GOA</span>
                            </div>
                        </div>
                    </div>

                    {/* main content: left contact form (40%) + right map (60%) */}
                    <div className="flex flex-col md:flex-row gap-5 items-stretch mt-4">
                        {/* left: contact form card - 40% on md+ */}
                        <div className="w-full md:w-2/5 bg-gradient-to-b from-[#043266] to-[#002b5a] rounded-2xl p-8 text-white flex flex-col justify-between md:min-h-[440px]">
                            <div>
                                <h3 className="text-3xl font-semibold mb-6">Contact Us</h3>

                                {/* Inputs */}
                                <div className="space-y-4">
                                    <input
                                        className="w-full bg-[#212516]/30 placeholder-white/60 rounded-3xl px-5 py-3 outline-none border border-transparent focus:border-white/20"
                                        placeholder="Your Name"
                                    />
                                    <input
                                        className="w-full bg-[#212516]/30 placeholder-white/60 rounded-3xl px-5 py-3 outline-none border border-transparent focus:border-white/20"
                                        placeholder="Email"
                                    />
                                    <input
                                        className="w-full bg-[#212516]/30 placeholder-white/60 rounded-3xl px-5 py-3 outline-none border border-transparent focus:border-white/20"
                                        placeholder="Phone *"
                                    />
                                    <textarea
                                        rows={4}
                                        className="w-full bg-[#212516]/30 placeholder-white/60 rounded-3xl px-5 py-4 outline-none border border-transparent focus:border-white/20"
                                        placeholder="Write message"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <button className="bg-lime-400 text-black font-semibold px-6 py-3 rounded-full shadow-lg">
                                    Submit
                                </button>

                                {/* empty spacer to match the screenshot layout */}
                                <div></div>
                            </div>
                        </div>

                        {/* right: map background with rounded white info bubble - 60% on md+ */}
                        <div className="w-full md:w-3/5 relative rounded-2xl overflow-hidden md:min-h-[440px] bg-gray-100">
                            {/* background map image */}
                            <img
                                src="https://i.ibb.co/jZL3hH81/image-5.png"
                                alt="Map background"
                                className="w-full h-120 object-cover opacity-90"
                            />

                            {/* bottom info bubble - full width inner padding to match screenshot */}
                            <div className="absolute left-6 bottom-6 right-6 md:left-4 md:right-4">
                                <div className="bg-white rounded-xl  p-5 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border border-lime-300 flex items-center justify-center">
                                        <FaMapMarkerAlt className="text-lime-500" />
                                    </div>
                                    <div className="text-sm">

                                        <div className="text-gray-800 text-xl">
                                            <span className="font-semibold">JRR Towers</span>
                                            (2nd Floor), Pattalamma Temple Rd, Basavangudi, Bangalore, 560004
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> {/* end main flex */}
                </div> 
                {/* end rounded container */}
            </div>
        </section>
    );
}
