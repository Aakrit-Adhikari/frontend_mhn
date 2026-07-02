"use client";

import { useState } from "react";

const stats = [
  { value: "4–5 hrs", label: "Duration" },
  { value: "5,545m", label: "Max Altitude" },
  { value: "5", label: "Passengers" },
  { value: "$1,100", label: "From Per Seat" },
  { value: "Mar - Nov", label: "Best Season" },
];

export default function StatsSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="relative z-10 bg-[#00152B] py-[24px] sm:py-[32px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[16px] px-5 cursor-pointer sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-[20px]">
        {stats.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`cursor-pointer group flex h-[145px] w-full flex-col items-center justify-center bg-[#002448] px-[16px] py-[28px] border-[0.83px] transition-all duration-300 hover:border-[#F2B632] hover:shadow-[0_0_11px_rgba(242,182,50,0.75)] sm:h-[165px] lg:h-[175.42px] ${
                isActive
                  ? "border-[#F2B632] shadow-[0_0_18px_rgba(242,182,50,0.75)]"
                  : "border-transparent"
              }`}
            >
              <div
                className={`mb-[13px] flex h-[42px] w-[42px] items-center justify-center rounded-[7px] transition-all duration-300 group-hover:border group-hover:border-[#F2B632] sm:h-[46px] sm:w-[46px] ${
                  isActive
                    ? "border border-[#F2B632]"
                    : "border border-transparent"
                }`}
              >
                <svg
                  className={`h-[24px] w-[24px] transition-colors duration-300 group-hover:text-[#F2B632] sm:h-[26px] sm:w-[26px] ${
                    isActive ? "text-[#F2B632]" : "text-white/55"
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <g
                    className={`origin-center transition-transform duration-300 group-hover:rotate-45 ${
                      isActive ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <path
                      d="M12 12V7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 12L15 14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
              </div>

              <h3 className="font-fraunces text-[24px] font-semibold leading-none text-[#F2B632] tracking-normal cursor-pointer sm:text-[28px]">
                {item.value}
              </h3>

              <p className="mt-[7px] font-manrope text-[10px] font-semibold uppercase text-white/45 tracking-[1.8px] cursor-pointer">
                {item.label}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}