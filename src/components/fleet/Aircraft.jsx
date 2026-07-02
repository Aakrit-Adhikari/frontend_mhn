const aircraftImage1 = "/images/fleet/fleet.png";
const aircraftImage2 = "/images/fleet/fleet2.jpg";

const airbusFeatures = [
  "High-altitude certified CAAN",
  "Medical evacuation capable",
  "Supplemental oxygen system onboard",
  "HTAWS terrain-avoidance system",
  "Rescue-equipped with long-line capability",
  "Panoramic multi-directional windows",
  "Advanced weather radar",
  "VIP interior configuration available",
];

const bellFeatures = [
  "Every seat is a window seat — guaranteed",
  "Wide-body cabin for six with full comfort",
  "Noise attenuated for passenger comfort",
  "Night VFR capable",
  "Garmin G1000H glass cockpit avionics",
  "Climate-controlled interior",
  "ADS-B Out transponder",
  "Ideal for group and family charters",
];

const idealForAirbus = [
  "Everest Base Camp",
  "Kailash Darshan",
  "Langtang Valley",
  "Charter Flights",
  "Rescue Operations",
];

const idealForBell = [
  "Annapurna Base Camp",
  "Scenic Mountain Flight",
  "Muktinath Pilgrimage",
  "Group Charter",
  "VIP Experiences",
];

export default function Aircraft() {
  return (
    <section
      id="fleet"
      className="bg-white px-6 py-20 md:px-12 lg:px-[125px] lg:py-[80px]"
    >
      <div className="mx-auto max-w-[1190px]">
        <div className="grid gap-0 lg:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden bg-[#e8edf1]">
            <img
              src={aircraftImage1}
              alt="Airbus AS350 B3e helicopter"
              className="h-full w-full object-cover"
            />

            <span className="absolute left-6 top-6 bg-[#f5b82e] px-4 py-2 font-manrope text-[0.56rem] font-bold uppercase tracking-[0.22em] text-[#071825]">
              Flagship Aircraft
            </span>
          </div>

          <div className="flex items-center bg-white px-8 py-12 md:px-12 lg:px-[58px]">
            <div className="w-full max-w-[480px]">
              <p className="mb-4 font-manrope text-[0.58rem] font-bold uppercase tracking-[0.28em] text-[#f5a623]">
                The Altitude Record Holder
              </p>

              <h2 className="mb-4 font-fraunces text-[42px] font-medium leading-[0.95] tracking-[-0.04em] text-[#0b2238]">
                Airbus AS350 B3e
              </h2>

              <p className="mb-7 font-manrope text-[13px] font-light leading-7 text-[#5d6b77]">
                The AS350 B3e holds the world record for the highest helicopter
                landing in history — the summit of Mount Everest. Purpose-built
                for extreme altitude with a single Turbomeca Arriel 2D engine
                delivering exceptional power-to-weight performance above 5,000
                metres. It is the only helicopter that makes our most ambitious
                tours possible.
              </p>

              <FeatureBlock title="Key Capabilities" features={airbusFeatures} />

              <SpecificationBar />

              <IdealFor items={idealForAirbus} />

              <ActionButtons />
            </div>
          </div>

          <div className="order-4 flex items-center bg-[#f5f7f9] px-8 py-12 md:px-12 lg:order-3 lg:px-[58px]">
            <div className="w-full max-w-[480px]">
              <p className="mb-4 font-manrope text-[0.58rem] font-bold uppercase tracking-[0.28em] text-[#f5a623]">
                The Panoramic Cruiser
              </p>

              <h2 className="mb-4 font-fraunces text-[42px] font-medium leading-[0.95] tracking-[-0.04em] text-[#0b2238]">
                Bell 407GXi
              </h2>

              <p className="mb-7 font-manrope text-[13px] font-light leading-7 text-[#5d6b77]">
                Six seats. Six window seats. No passenger sits without a direct
                view of the Himalayas. The Bell 407GXi’s wide-body cabin and
                floor-to-ceiling glass deliver uncompromised panoramas for every
                guest. Powered by a Rolls-Royce turbine and fitted with a full
                Garmin G1000H glass cockpit suite, it combines commercial-grade
                comfort with serious mountain performance.
              </p>

              <FeatureBlock title="Key Capabilities" features={bellFeatures} />

              <SpecificationBar />

              <IdealFor items={idealForBell} />

              <ActionButtons />
            </div>
          </div>

          <div className="relative order-3 min-h-[560px] overflow-hidden bg-[#e8edf1] lg:order-4">
            <img
              src={aircraftImage2}
              alt="Bell 407GXi helicopter"
              className="h-full w-full object-cover"
            />

            <span className="absolute left-6 top-6 bg-[#f5b82e] px-4 py-2 font-manrope text-[0.56rem] font-bold uppercase tracking-[0.22em] text-[#071825]">
              Best for Groups
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({ title, features }) {
  return (
    <div className="mb-7">
      <h3 className="mb-4 font-manrope text-[0.6rem] font-bold uppercase tracking-[0.22em] text-[#0b2238]">
        {title}
      </h3>

      <div className="grid gap-x-7 gap-y-3 sm:grid-cols-2">
        {features.map((feature) => (
          <div key={feature} className="flex items-start gap-2">
            <span className="mt-[3px] font-manrope text-[12px] font-bold text-[#f5a623]">
              ✓
            </span>
            <span className="font-manrope text-[11px] font-light leading-5 text-[#5d6b77]">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpecificationBar() {
  return (
    <details className="mb-6 border-y border-[#d9e1e8] py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between font-manrope text-[0.6rem] font-bold uppercase tracking-[0.22em] text-[#0b2238] [&::-webkit-details-marker]:hidden">
        Full Specifications
        <span className="text-[12px]">⌄</span>
      </summary>

      <div className="mt-4 grid grid-cols-2 gap-4 font-manrope text-[11px] text-[#5d6b77]">
        <div>
          <span className="font-bold text-[#0b2238]">Engine:</span> Turbine
        </div>
        <div>
          <span className="font-bold text-[#0b2238]">Mission:</span> Mountain
          operations
        </div>
      </div>
    </details>
  );
}

function IdealFor({ items }) {
  return (
    <div className="mb-7">
      <h3 className="mb-3 font-manrope text-[0.6rem] font-bold uppercase tracking-[0.22em] text-[#0b2238]">
        Ideal For
      </h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="bg-[#eaf0f5] px-3 py-2 font-manrope text-[0.6rem] font-bold text-[#0b2238]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ActionButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="/contact"
        className="inline-flex h-[42px] items-center justify-center bg-[#f5b82e] px-6 font-manrope text-[0.68rem] font-bold uppercase text-[#071825] transition hover:bg-[#071825] hover:text-white"
      >
        Book this aircraft +
      </a>

      <a
        href="/contact"
        className="inline-flex h-[42px] items-center justify-center border border-[#071825] px-6 font-manrope text-[0.68rem] font-bold uppercase text-[#071825] transition hover:bg-[#071825] hover:text-white"
      >
        Inquiry
      </a>
    </div>
  );
}