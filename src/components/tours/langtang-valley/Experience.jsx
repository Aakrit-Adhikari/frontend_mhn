"use client";

import Image from "next/image";

export default function ExperienceSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-stretch bg-[#F8FAFC] lg:grid-cols-[1.35fr_0.9fr]">
          {/* Left Content */}
          <div className="flex flex-col justify-center px-6 py-36 sm:px-10 lg:px-0 lg:pl-0 lg:pr-14">
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[1px] w-4 bg-[#F2B632]" />
              <p className="text-[10px] font-manrope font-bold uppercase tracking-[2.8px] text-[#F2B632]">
                The Peak in Detail
              </p>
            </div>

            <h2 className="mb-5 font-fraunces text-[48px] font-bold leading-[1] text-[#0A1929] sm:text-[38px] lg:text-[48px] tracking-[-1.2px]">
              The Experience
            </h2>

            <div className="max-w-[650px] space-y-5 font-manrope text-[18px] leading-[1.8] text-[#6B7886]">
              <p>
               Depart Kathmandu at first light. Within a short flight, you will rise above green hills and snow-capped peaks to reach the peaceful Langtang Valley
                — one of Nepal’s most beautiful Himalayan valleys. What takes trekkers several days, you will experience in under an hour by helicopter.
              </p>

              <p>
                After landing near Kyanjin Gompa, enjoy breathtaking views of Langtang Lirung, Dorje Lakpa, and the surrounding Himalayan peaks. 
                Then take in the peaceful valley scenery, glaciers, and traditional mountain settlements before flying back to Kathmandu through the beautiful Langtang region.

              </p>

              <p>
                You will return to Kathmandu by mid-morning with unforgettable views of Langtang Valley, 
                snow-covered peaks, and peaceful Himalayan landscapes that few travellers ever experience in a single morning.

              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="overflow-hidden">
            <Image
              src="/images/langtang-valley/langtang.jpg"
              alt="Mountain helicopter experience"
              width={520}
              height={520}
              className="h-full min-h-[360px] w-full cursor-pointer object-cover transition-transform duration-500 ease-out hover:scale-105 active:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}