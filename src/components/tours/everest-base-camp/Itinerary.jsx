"use client";

import { useState } from "react";

const itinerary = [
  {
    id: 0,
    time: "06:00",
    title: "Kathmandu Departure",
    desc: "Depart at first light from Tribhuvan International",
    altitude: "1,400m",
    x: "22%",
    y: "86%",
  },
  {
    id: 1,
    time: "06:50",
    title: "Namche Bazaar Flyover",
    desc: "Sherpa capital in mountain amphitheatre",
    altitude: "3,440m",
    x: "50%",
    y: "52%",
  },
  {
    id: 2,
    time: "07:15",
    title: "Everest Base Camp Landing",
    desc: "Land at the foot of the world's highest peak",
    altitude: "5,364m",
    x: "68%",
    y: "25%",
  },
  {
    id: 3,
    time: "08:00",
    title: "Kala Patthar Panorama",
    desc: "Everest, Lhotse, Nuptse massif views",
    altitude: "5,545m",
    x: "65%",
    y: "31%",
  },
  {
    id: 4,
    time: "08:30",
    title: "Breakfast at Everest View",
    desc: "Luxury breakfast with panoramic windows",
    altitude: "3,780m",
    x: "48%",
    y: "53%",
  },
  {
    id: 5,
    time: "09:30",
    title: "Return to Kathmandu",
    desc: "Scenic return over Himalayan foothills",
    altitude: "1,400m",
    x: "22%",
    y: "86%",
  },
];

export default function ItinerarySection() {
  const [active, setActive] = useState(null);

  return (
    <section
    id="itinerary"
    onClick={() => setActive(null)}
    className="scroll-mt-36 relative overflow-hidden bg-[#002347] bg-cover bg-center px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-20 cursor-pointer"
      style={{
        backgroundImage:
          "linear-gradient(rgba(3, 39, 73, 0.9), rgba(3, 39, 73, 0.9)), url('/images/everesetbasecamp.png')",
      }}
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-4 bg-[#F2B632]" />
            <p className="text-[9px] font-manrope font-bold uppercase text-[#F2B632] tracking-[2.2px] sm:text-[10px] sm:tracking-[2.8px]">
              Know Your Destination
            </p>
          </div>

          <h2 className="font-fraunces text-[40px] font-bold leading-[0.95] text-white sm:text-[56px] tracking-[-1.4px]">
            Your Journey,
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

            <div className="absolute bottom-5 left-5 right-5 top-20 bg-[#0C2234] opacity-80 [clip-path:polygon(0_70%,13%_45%,27%_55%,45%_14%,59%_37%,74%_52%,100%_64%,100%_100%,0_100%)] sm:bottom-8 sm:left-8 sm:right-8 sm:top-24" />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 500 640"
              fill="none"
            >
              <path
                d="M110 550 L250 333 L340 160"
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
                    item.id === 2 ? "bg-[#0B84D8]" : "bg-[#F2B632]"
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

            <div className="pointer-events-none absolute left-[48%] top-[53%] z-30 text-[7px] text-white/35 sm:text-[8px]">
              Namche : 3,440m
            </div>

            <div className="pointer-events-none absolute left-[62%] top-[19%] z-30">
              <p className="text-[8px] font-bold uppercase text-white sm:text-[9px]">
                Base Camp
              </p>
              <p className="text-[7px] text-white/35 sm:text-[8px]">5,364m</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative cursor-pointer">
            <div className="absolute left-[18px] top-3 h-[calc(100%-28px)] w-[1px] bg-[#D8B24A]/60 lg:left-[38px] cursor-pointer" />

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
                    <div className="mb-1 flex items-center justify-between gap-4 cursor-pointer">
                      <p className="font-manrope text-[10px] font-bold tracking-[0.18em] text-[#F2B632] cursor-pointer">
                        {item.time}
                      </p>

                      <p className="font-manrope text-[11px] font-bold text-white/80 sm:text-[12px]">
                        {item.altitude}
                      </p>
                    </div>

                    <h3 className="font-fraunces text-[15px] font-bold leading-tight text-white cursor-pointer sm:text-[16px]">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-manrope text-[11px] text-white/35 cursor-pointer sm:text-[12px]">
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