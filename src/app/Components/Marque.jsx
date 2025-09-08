"use client";

import React from "react";

const items = [
  { text: "Quality Product" },
  { text: "Shipping Across India" },
  { text: "Fast Delivery Service" },
  { text: "24/7 Customer Support" },
  { text: "Trusted by Thousands" },
  { text: "Affordable Pricing" },
  { text: "100% Satisfaction Guarantee" },
  { text: "Premium Quality Materials" },
  { text: "Eco-Friendly Packaging" },
  { text: "Easy Returns & Refunds" },
];

export default function Marquee() {
  return (
    <div className="w-full py-6 flex justify-center">
      {/* outer wrapper - rotated slightly */}
      <div
        className="relative overflow-hidden w-full max-w-full"
        style={{ transform: "rotate(-3deg)" }}
      >
        {/* background bar */}
        <div className="w-full py-4 bg-gradient-to-r from-[#D9ECFF] to-[#d7eeff] border">
          {/* marquee viewport */}
          <div className="overflow-hidden">
            {/* marquee track */}
            <div className="marquee-track flex">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex min-w-full items-center px-6 gap-14"
                >
                  {items.map((it, i) => (
                    <div
                      key={i}
                      className="flex items-center whitespace-nowrap gap-3"
                    >
                      {/* icon */}
                      <img
                        src="https://i.ibb.co.com/Yx1frny/Group-446.png"
                        alt=""
                        className="w-12 h-7 object-contain"
                      />
                      {/* text */}
                      <h1 className="font-bold text-[#0f3b62] text-2xl">
                        {it.text}
                      </h1>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* animation styles */}
      <style jsx>{`
        .marquee-track {
          animation: marquee-scroll 20s linear infinite;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
