"use client";

import { useState } from "react";

const itinerary = [
  {
    id: 0,
    time: "06:30",
    title: "Kathmandu Departure",
    desc: "Depart from Tribhuvan International Airport at first light",
    altitude: "1,400m",
    x: "22%",
    y: "86%",
  },
  {
    id: 1,
    time: "06:50",
    title: "Trishuli Valley Flyover",
    desc: "Fly north above river valleys, hills, and terraced villages",
    altitude: "2,000m",
    x: "42%",
    y: "62%",
  },
  {
    id: 2,
    time: "07:05",
    title: "Langtang National Park",
    desc: "Enter the alpine valley with forests, ridgelines, and glaciers",
    altitude: "3,200m",
    x: "56%",
    y: "45%",
  },
  {
    id: 3,
    time: "07:20",
    title: "Kyanjin Gompa Landing",
    desc: "Land near the monastery beneath the Langtang Himal range",
    altitude: "3,870m",
    x: "68%",
    y: "28%",
  },
  {
    id: 4,
    time: "07:50",
    title: "Langtang Lirung Panorama",
    desc: "Enjoy close mountain views, glaciers, and high Himalayan scenery",
    altitude: "7,227m",
    x: "65%",
    y: "22%",
  },
  {
    id: 5,
    time: "08:30",
    title: "Return to Kathmandu",
    desc: "Scenic return flight over Helambu foothills and green valleys",
    altitude: "1,400m",
    x: "22%",
    y: "86%",
  },
];

export default function ItinerarySection() {
  const [active, setActive] = useState(null);

  return (
    <section
      onClick={() => setActive(null)}
      className="relative cursor-pointer overflow-hidden bg-[#002347] bg-cover bg-center px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(3, 39, 73, 0.9), rgba(3, 39, 73, 0.9)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-4 bg-[#F2B632]" />
            <p className="font-manrope text-[9px] font-bold uppercase tracking-[2.2px] text-[#F2B632] sm:text-[10px] sm:tracking-[2.8px]">
              Know Your Destination
            </p>
          </div>

          <h2 className="font-fraunces text-[40px] font-bold leading-[0.95] tracking-[-1.4px] text-white sm:text-[56px]">
            Your Langtang Journey,
            <br />
            <span className="text-[#F2B632]">Step by Step.</span>
          </h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          {/* Map */}
          <div className="relative mx-auto h-[430px] w-full max-w-[500px] bg-[#0A1929] p-5 sm:h-[560px] sm:p-8 lg:h-[640px]">
            <p className="mb-8 text-center text-[9px] uppercase tracking-[2.25px] text-white/20 sm:mb-12">
              Flight Route
            </p>

            <div className="absolute bottom-5 left-5 right-5 top-20 bg-[#0C2234] opacity-80 [clip-path:polygon(0_72%,12%_54%,26%_59%,42%_38%,56%_43%,69%_22%,82%_39%,100%_48%,100%_100%,0_100%)] sm:bottom-8 sm:left-8 sm:right-8 sm:top-24" />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 500 640"
              fill="none"
            >
              <path
                d="M110 550 L210 400 L280 290 L340 180"
                stroke="#B78B2D"
                strokeWidth="2"
                strokeDasharray="7 7"
              />
            </svg>

            {itinerary.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(item.id);
                }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                style={{ left: item.x, top: item.y }}
                aria-label={item.title}
              >
                {active === item.id && (
                  <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[#E0AC2B]/70" />
                )}

                <span
                  className={`relative block h-4 w-4 rounded-full ${
                    item.id === 3 ? "bg-[#0B84D8]" : "bg-[#F2B632]"
                  } shadow-[0_0_18px_rgba(224,172,43,0.9)]`}
                />
              </button>
            ))}

            <div className="pointer-events-none absolute left-[18%] top-[89%] z-30 text-center">
              <p className="text-[8px] font-bold uppercase text-white sm:text-[9px]">
                Kathmandu
              </p>
              <p className="text-[7px] text-white/35 sm:text-[8px]">1,400m</p>
            </div>

            <div className="pointer-events-none absolute left-[38%] top-[64%] z-30 text-[7px] text-white/35 sm:text-[8px]">
              Trishuli Valley
            </div>

            <div className="pointer-events-none absolute left-[52%] top-[43%] z-30 text-[7px] text-white/35 sm:text-[8px]">
              Langtang National Park
            </div>

            <div className="pointer-events-none absolute left-[62%] top-[19%] z-30">
              <p className="text-[8px] font-bold uppercase text-white sm:text-[9px]">
                Kyanjin Gompa
              </p>
              <p className="text-[7px] text-white/35 sm:text-[8px]">3,870m</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative cursor-pointer">
            <div className="absolute left-[18px] top-3 h-[calc(100%-28px)] w-[1px] cursor-pointer bg-[#D8B24A]/60 lg:left-[38px]" />

            <div className="space-y-6 sm:space-y-7">
              {itinerary.map((item) => (
                <div
                  key={item.id}
                  className="relative grid grid-cols-[38px_1fr] gap-4 sm:gap-5 lg:grid-cols-[78px_1fr]"
                >
                  <div className="relative z-10 flex justify-center pt-2">
                    <span className="h-3 w-3 rounded-full border-2 border-white bg-[#E0AC2B]" />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActive(item.id);
                    }}
                    className={`w-full bg-[#06447D] px-4 py-4 text-left transition sm:px-6 sm:py-5 ${
                      active === item.id ? "bg-[#075190]" : ""
                    }`}
                  >
                    <div className="mb-1 flex cursor-pointer items-center justify-between gap-4">
                      <p className="cursor-pointer font-manrope text-[10px] font-bold tracking-[0.18em] text-[#F2B632]">
                        {item.time}
                      </p>

                      <p className="font-manrope text-[11px] font-bold text-white/80 sm:text-[12px]">
                        {item.altitude}
                      </p>
                    </div>

                    <h3 className="cursor-pointer font-fraunces text-[15px] font-bold leading-tight text-white sm:text-[16px]">
                      {item.title}
                    </h3>

                    <p className="mt-2 cursor-pointer font-manrope text-[11px] text-white/35 sm:text-[12px]">
                      {item.desc}
                    </p>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}