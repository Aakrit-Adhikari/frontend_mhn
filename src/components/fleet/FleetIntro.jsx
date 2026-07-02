const features = [
  {
    number: "01",
    title: "Modern Aircraft",
    description:
      "Every helicopter is within its operational decade, equipped with current avionics and safety technology.",
  },
  {
    number: "02",
    title: "High-Altitude Certified",
    description:
      "Our AS350 B3e holds the world altitude landing record. We operate above 5,000 m as standard practice.",
  },
  {
    number: "03",
    title: "Passenger Comfort",
    description:
      "Panoramic windows, leather interiors, and noise-attenuated cabins. Every seat faces the Himalayas.",
  },
  {
    number: "04",
    title: "Certified Operations",
    description:
      "CAAN licensed. ICAO compliant. External safety audits every 24 months without exception.",
  },
  {
    number: "05",
    title: "Rescue Readiness",
    description:
      "All aircraft are configured for rapid deployment in search-and-rescue operations across Nepal.",
  },
];

export default function FleetIntro() {
  return (
    <section className="bg-[#001b30] px-6 py-24 text-white lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px] bg-[#0a1d2c] px-6 py-20 md:px-10 lg:px-6 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-5 bg-[#f5a623]" />
              <span className="font-manrope text-[0.62rem] font-bold uppercase tracking-[0.35em] text-[#f5a623]">
                The Fleet
              </span>
            </div>

            <h2 className="font-fraunces text-[42px] font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-[52px]">
              Built for the
              <br />
              <span className="italic text-white/35">Himalayas</span>
            </h2>
          </div>

          <div className="max-w-[560px] font-manrope text-[15px] font-light leading-8 text-white/45 lg:pt-2">
            <p>
              Not every helicopter belongs in the Himalayas. Ours were selected
              specifically because they do — for their power reserves at
              altitude, their safety architecture, and their ability to land
              where most aircraft cannot.
            </p>

            <p className="mt-6">
              Three aircraft. Three complementary capabilities. One shared
              standard that has delivered 17 years of operations without a
              single passenger incident.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-0 md:grid-cols-2 lg:grid-cols-5">
          {features.map((item, index) => (
            <div
              key={item.number}
              className={`border-white/5 px-7 py-7 ${
                index !== 0 ? "lg:border-l" : ""
              }`}
            >
              <div className="mb-4 font-fraunces text-[28px] font-medium leading-none text-[#f5a623]">
                {item.number}
              </div>

              <h3 className="mb-4 font-fraunces text-[18px] font-medium tracking-[-0.02em] text-white">
                {item.title}
              </h3>

              <p className="font-manrope text-[12px] font-light leading-6 text-white/35">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}