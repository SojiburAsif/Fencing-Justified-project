import React from "react";
import { FiAward } from "react-icons/fi";
import { AiOutlineSmile } from "react-icons/ai";
import { GiNetworkBars } from "react-icons/gi";

export default function WhySection() {
    return (
        <section className="py-16 px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                {/* Top trusted banner */}
                <div className="rounded-2xl bg-gradient-to-r from-[#032f4d] via-[#166491] to-[#08314b] text-white p-12 md:p-16 shadow-lg min-h-[250px] md:min-h-[250px]">
                    <h3 className="text-center text-2xl md:text-4xl font-semibold mb-8">
                        Trusted by over 6K+ customers
                    </h3>

                    <div className="flex items-center justify-center gap-10 md:gap-40">
                        {/* Premium Products */}
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center">
                                <FiAward className="text-[#06283a] text-lg" />
                            </div>
                            <div className="text-left">
                                <div className="font-semibold text-xl">Premium</div>
                                <div className=" text-white/80">Products</div>
                            </div>
                        </div>

                        {/* 4000+ Google Review & Delivery */}
                        <div className="flex items-center gap-10 md:gap-20 justify-center">
                            {/* 4000+ Google Review */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center">
                                    <AiOutlineSmile className="text-[#06283a] text-lg" />
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold text-xl">4000+</div>
                                    <div className=" text-white/80">Google Review</div>
                                </div>
                            </div>

                            {/* Delivery Across India */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center">
                                    <GiNetworkBars className="text-[#06283a] text-lg" />
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold text-xl">Delivery</div>
                                    <div className="text-sm text-white/80">Across India</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Why Us heading */}
                <div className="text-center mt-12">
                    <h2 className="text-2xl md:text-3xl font-semibold">Why Us</h2>
                    <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-600 mt-4">
                        We specialize in delivering durable and innovative fencing solutions built to last. With a focus on quality and
                        trust, we help secure spaces across industries and communities.
                    </p>
                </div>

                {/* cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 items-stretch">
                    {/* left card */}
                    <div className="rounded-xl p-8 bg-gradient-to-r from-[#e6e7eb] to-[#8faac5] flex flex-col justify-start">
                        {/* icon at top */}
                        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4">
                            <FiAward className="text-[#00080c] h-18 w-15" />
                        </div>
                        <h4 className="font-semibold text-lg md:text-2xl mb-2">
                            Unmatched Durability with Corrosion-Free Technology
                        </h4>
                        <p className="text-sm md:text-base text-slate-500">
                            Our JF-270 barbed wire features a robust 270 GSM zinc coating, ensuring superior resistance against rust and
                            corrosion. Paired with stainless steel binding wire, our fencing solutions are designed to withstand harsh
                            environmental conditions, offering longevity and reliability.
                        </p>
                    </div>

                    {/* center card */}
                    <div className="rounded-xl p-8 md:pt-12 md:pb-12 bg-gradient-to-br from-[#06283a] via-[#0f4b6d] to-[#0b3a57]  text-white transform -translate-y-4 md:-translate-y-6 flex flex-col justify-start">
                        <div className="w-16 h-16 rounded-full  flex items-center justify-center shadow-sm mb-4">
                            <AiOutlineSmile className="text-white text-2xl md:text-3xl  h-18 w-15" />
                        </div>
                        <h4 className="font-semibold text-white text-lg md:text-2xl mb-2">Customer-Centric Approach</h4>
                        <p className="text-sm md:text-base text-white/80">
                            At JF Products, customer satisfaction is paramount. We pride ourselves on delivering timely services,
                            maintaining transparent communication, and ensuring a seamless purchasing experience. Our commitment to
                            excellence is reflected in the positive feedback from our valued clients.
                        </p>
                    </div>

                    {/* right card */}
                    <div className="rounded-xl p-8 bg-gradient-to-r from-white to-[#a7bbce]  flex flex-col justify-start">
                        <div className="w-16 h-16 flex items-center justify-center  mb-4">
                            <GiNetworkBars className="text-[#10232e] h-18 w-15" />
                        </div>
                        <h4 className="font-semibold text-lg md:text-2xl mb-2">Innovative and Diverse Product Range</h4>
                        <p className="text-sm md:text-base text-slate-500">
                            We offer a wide array of fencing solutions, including Polyhex Mesh, Australian Trellis, and GI Poultry Mesh,
                            catering to various needs from agricultural to residential applications. Our products combine functionality
                            with aesthetic appeal, ensuring both security and style.
                        </p>
                    </div>
                </div>

                {/* contact button */}
                <div className="flex justify-center mt-8">
                    <button className="bg-[#b7d733] hover:bg-[#aeda2a] text-[#06283a] px-8 py-3 rounded-full font-medium shadow-md text-base md:text-lg">
                        Contact Us
                    </button>
                </div>
            </div>
        </section>
    );
}
