"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const slides = [
  {
    bg: "https://i.ibb.co.com/5Ws9jP7R/image-8.png",
    img: "https://i.ibb.co.com/mCY4QcLb/image-6.png",
    title: "JF Privezy Grass Wall",
    desc: "The Perfect Blend Of Greenery",
    btn: "Shop Now",
  },
  {
    bg: "https://i.ibb.co.com/5Ws9jP7R/image-8.png",
    img: "https://i.ibb.co.com/1tTLBTMG/image-7.png",
    title: "JF Italian Grass",
    desc: "Unmatched Durability",
    btn: "Shop Now",
  },
  {
    bg: "https://i.ibb.co.com/5Ws9jP7R/image-8.png",
    img: "https://i.ibb.co.com/mCY4QcLb/image-6.png",
    title: "JF Premium Turf",
    desc: "Soft Touch, Long Life",
    btn: "Shop Now",
  },
  {
    bg: "https://i.ibb.co.com/5Ws9jP7R/image-8.png",
    img: "https://i.ibb.co.com/mCY4QcLb/image-6.png",
    title: "JF Premium Turf",
    desc: "Soft Touch, Long Life",
    btn: "Shop Now",
  },
];

export default function Hero() {
  return (
    <section className="w-full bg-white py-6 sm:py-8 md:py-2">
      <div className="mx-auto relative px-2 sm:px-4">
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          slidesPerView={"auto"}
          centeredSlides={true}
          loop={true}
          spaceBetween={16}
          className="relative"
        >
          {slides.map((s, idx) => (
            <SwiperSlide
              key={idx}
              className="!w-[95%] sm:!w-[88%] md:!w-[78%] lg:!w-[70%] xl:!w-[65%] flex justify-center"
            >
              {/* Slide card */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-center rounded-2xl sm:rounded-3xl bg-[#F2F4F6] p-4 sm:p-6 md:p-2">
                {/* Left — Image Section */}
                <div className="flex justify-center">
                  <div className="rounded-2xl p-2 sm:p-4 md:p-3 w-full max-w-[540px]">
                    <div
                      style={{
                        backgroundImage: `url("${s.bg}")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                      }}
                      className="bg-white rounded-xl overflow-hidden p-3 sm:p-4 md:p-6"
                    >
                      <img
                        src={s.img}
                        alt={s.title}
                        className="w-full h-[220px] sm:h-[280px] md:h-[360px] lg:h-[420px] object-contain rounded-lg block"
                      />
                    </div>
                  </div>
                </div>

                {/* Right — Text Content */}
                <div className="flex flex-col justify-center px-1 sm:px-2 md:px-6 text-center md:text-left">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
                    {s.title}
                  </h2>
                  <p className="mt-3 sm:mt-4 text-gray-800 text-base sm:text-lg">
                    {s.desc}
                  </p>

                  <div className="mt-6 sm:mt-8">
                    <button className="w-full sm:w-auto bg-[#B0DD1D] hover:bg-lime-500 text-black font-semibold px-5 sm:px-6 py-2.5 rounded-full shadow-lg transition">
                      {s.btn}
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Navigation */}
          <button
            aria-label="Previous"
            className="prev-btn absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-lime-400 flex items-center justify-center shadow-lg hover:bg-lime-500 transition"
          >
            <FiArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-black" />
          </button>

          <button
            aria-label="Next"
            className="next-btn absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-lime-400 flex items-center justify-center shadow-lg hover:bg-lime-500 transition"
          >
            <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-black" />
          </button>
        </Swiper>
      </div>
    </section>
  );
}
