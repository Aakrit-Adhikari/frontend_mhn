import Image from "next/image";

const peaks = [
  {
    rank: "WORLD'S HIGHEST",
    name: "Mount Everest",
    altitude: "8,849 m",
    image: "/images/everest-base-camp/everest-gallary.jpg",
  },
  {
    rank: "4TH HIGHEST",
    name: "Lhotse",
    altitude: "8,516 m",
    image: "/images/everest-base-camp/everest-gallary1.jpg",
  },
  {
    rank: "5TH HIGHEST",
    name: "Makalu",
    altitude: "8,485 m",
    image: "/images/everest-base-camp/everest-gallary2.png",
  },
  {
    rank: "6TH HIGHEST",
    name: "Cho Oyu",
    altitude: "8,188 m",
    image: "/images/everest-base-camp/everest-gallary3.jpg",
  },
  {
    rank: "7TH HIGHEST",
    name: "Dhaulagiri",
    altitude: "8,167 m",
    image: "/images/everest-base-camp/everest-gallary4.jpg",
  },
  {
    rank: "8TH HIGHEST",
    name: "Manaslu",
    altitude: "8,163 m",
    image: "/images/everest-base-camp/everest-gallary5.jpg",
  },
  {
    rank: "BEAUTIFUL PEAK",
    name: "Ama Dablam",
    altitude: "6,812 m",
    image: "/images/everest-base-camp/everest-gallary6.jpg",
  },
  {
    rank: "KHUMBU PEAK",
    name: "Nuptse",
    altitude: "7,861 m",
    image: "/images/everest-base-camp/everest-gallary7.jpg",
  },
];

const highlights = [
  {
    icon: "▲",
    title: "Kala Patthar Landing",
    image: "/images/everest-base-camp/everest-gallary7.jpg",
  },
  {
    icon: "❄",
    title: "Everest Base Camp Glacier",
    image: "/images/everest-base-camp/everest-gallary1.jpg",
  },
  {
    icon: "☕",
    title: "Luxury Breakfast at 3,780 m",
    image: "/images/everest-base-camp/everest-gallary5.jpg",
  },
  {
    icon: "◎",
    title: "Aerial Photography",
    image: "/images/everest-base-camp/everest-gallary4.jpg",
  },
];

export default function PeaksSection() {
  return (
    <section className="border-b border-[#003366]/10 bg-white px-5 py-14 md:px-10 lg:py-16">
      <div className="mx-auto w-full max-w-[920px] lg:ml-[125px] lg:mr-auto">
        {/* PEAKS SECTION */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#E3A51A]" />
            <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.42em] text-[#E3A51A]">
              Peaks You&apos;ll Witness
            </p>
          </div>

          <h2 className="font-fraunces text-[32px] font-normal leading-tight tracking-[-0.02em] text-[#003B71] md:text-[36px]">
            Four of the world&apos;s highest summits
          </h2>

          <p className="mt-2 font-manrope text-[13px] leading-6 text-[#7B8794] md:text-[14px]">
            On a clear morning you fly alongside eight peaks — including four of
            the world&apos;s six highest mountains.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">
            {peaks.map((peak, index) => (
              <div
                key={index}
                className="relative h-[190px] overflow-hidden bg-[#001b33]"
              >
                <Image
                  src={peak.image}
                  alt={peak.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 205px"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-[#001b33]/45" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#00182e] to-transparent" />

                <span className="absolute right-2 top-2 bg-[#0B1E2E]/90 px-2 py-1 font-fraunces text-[10px] leading-none text-[#E3A51A]">
                  {peak.altitude}
                </span>

                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-manrope text-[8px] font-semibold uppercase tracking-[0.25em] text-white/55">
                    {peak.rank}
                  </p>

                  <h3 className="mt-1 font-fraunces text-[14px] leading-tight text-white">
                    {peak.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-14 h-px w-full bg-[#003366]/10" />

        {/* HIGHLIGHTS SECTION */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#E3A51A]" />
            <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.42em] text-[#E3A51A]">
              Experience Highlights
            </p>
          </div>

          <h2 className="font-fraunces text-[32px] font-normal leading-tight tracking-[-0.02em] text-[#003B71] md:text-[36px]">
            What sets this flight apart
          </h2>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="relative h-[220px] overflow-hidden bg-[#001b33]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 410px"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-[#001b33]/45" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#00182e] to-transparent" />

                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center border border-[#E3A51A] bg-[#E3A51A]/20 font-manrope text-[13px] text-[#E3A51A]">
                  {item.icon}
                </div>

                <h3 className="absolute bottom-5 left-5 right-5 font-fraunces text-[19px] leading-tight text-white">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}