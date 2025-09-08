"use client";
import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const IMAGES = [
    "https://i.ibb.co.com/KxmG3ZN1/image.png",
    "https://i.ibb.co.com/67v6j0qf/Group-424-1.png",
    "https://i.ibb.co.com/3mGY8Lh8/image-4.png",
    "https://i.ibb.co.com/Wp407YL1/image-3.png",
    "https://i.ibb.co.com/VWZvtf6t/image-2.png",
    "https://i.ibb.co.com/4Z3yLpRm/Group-424.png",
];

const productsA = Array.from({ length: 6 }).map((_, i) => ({
    id: `A-${i}`,
    title: [
        "JF Barbed Wire- 270 GSM",
        "FGC RustFree Fencing Poles",
        "GI Poultry Mesh",
        "JF Bluelink Mesh",
        "Antiqo Fence",
        "JF Australian Trellis",
    ][i % 6],
    price: `৳ ${1000 + i * 500} - ৳ ${2000 + i * 600}`,
    img: IMAGES[i % IMAGES.length],
}));

const productsB = Array.from({ length: 6 }).map((_, i) => ({
    id: `B-${i}`,
    title: [
        "JF Polyhex Mesh",
        "JF Privzey Grass Wall",
        "FGC RustFree Fencing Poles",
        "GI Poultry Mesh",
        "JF Barbed Wire",
        "JF Bluelink Mesh",
    ][i % 6],
    price: `৳ ${800 + i * 520} - ৳ ${2200 + i * 320}`,
    img: IMAGES[(i + 2) % IMAGES.length],
}));

function ProductCard({ p }) {
    return (
        <div className="w-full bg-white">
            <div className="rounded-xl overflow-hidden bg-[#F2F4F6]">
                <div className="h-44 p-2 md:h-48 lg:h-52 flex items-center justify-center">
                    <img
                        src={p.img}
                        alt={p.title}
                        className="object-contain bg-[#F2F4F6] rounded-2xl h-full w-full"
                    />
                </div>
                <div className="p-4">
                    <h3 className="text-sm md:text-base font-semibold text-gray-800">
                        {p.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">{p.price}</p>
                    <button className="mt-4 inline-block px-4 py-2 rounded-full bg-lime-400 text-xs md:text-sm font-medium shadow-sm hover:brightness-95">
                        Shop Now
                    </button>
                </div>
            </div>
        </div>
    );
}

function SectionCarousel({ title, items }) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <div className="relative my-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">{title}</h2>

            <div className="relative">
                {/* Nav buttons */}
                <button
                    ref={prevRef}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border bg-white shadow flex items-center justify-center focus:outline-none"
                >
                    <FaChevronLeft className="text-gray-700 text-lg" />
                </button>
                <button
                    ref={nextRef}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border bg-white shadow flex items-center justify-center focus:outline-none"
                >
                    <FaChevronRight className="text-gray-700 text-lg" />
                </button>
                <Swiper
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    spaceBetween={12} // gap কমানো হয়েছে 20px থেকে 12px
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 1.2 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1280: { slidesPerView: 4 },
                    }}
                    modules={[Navigation]}
                >

                    {items.map((p) => (
                        <SwiperSlide key={p.id} style={{ width: "auto" }}>
                            <div className="w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px]">
                                <ProductCard p={p} />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}

export default function Products() {
    return (
        <div className="py-3 bg-white w-full">
            <SectionCarousel title="Agricultural Products" items={productsA} />
            <SectionCarousel title="Landscape Products" items={productsB} />
        </div>
    );
}
