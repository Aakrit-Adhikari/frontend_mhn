const rows = [
  {
    factor: "Duration",
    helicopter: "4–5 hours",
    trek: "12–16 days",
  },
  {
    factor: "Cost",
    helicopter: "USD 1,100–1,500 / person",
    trek: "USD 1,500–4,000+ all-inclusive",
  },
  {
    factor: "Physical requirement",
    helicopter: "None — seated throughout",
    trek: "Moderate to high, 5–7 hrs hiking/day",
  },
  {
    factor: "Acclimatisation",
    helicopter: "Not required",
    trek: "Built into the itinerary",
  },
  {
    factor: "Age suitability",
    helicopter: "All ages, min. 5 years",
    trek: "Generally 18–60, fit exceptions",
  },
  {
    factor: "Everest summit view",
    helicopter: "Excellent — direct face-on from Kala Patthar",
    trek: "Excellent — panoramic after trekking",
  },
  {
    factor: "Cultural experience",
    helicopter: "Aerial views of Sherpa villages",
    trek: "Extensive — village stays & teahouses",
  },
  {
    factor: "Time at altitude",
    helicopter: "10–15 min at Kala Patthar, 45–60 min at EV Hotel",
    trek: "1–2 full days at Base Camp area",
  },
  {
    factor: "Altitude sickness risk",
    helicopter: "Low — short exposure",
    trek: "Moderate to high — prolonged stay",
  },
  {
    factor: "Best for",
    helicopter: "Limited time, families, seniors, non-trekkers",
    trek: "Adventure seekers wanting a full Himalayan experience",
  },
];

export default function HelicopterVsTrek() {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 md:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-[980px]">
        <header className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#f5a623]" />
            <span className="font-manrope text-[0.62rem] font-bold uppercase tracking-[0.35em] text-[#f5a623]">
              Helicopter VS Trek
            </span>
          </div>

          <h2 className="font-fraunces text-[34px] font-medium leading-tight tracking-[-0.03em] text-[#003366] sm:text-[42px]">
            Two ways to reach Everest
          </h2>

          <p className="mx-auto mt-4 max-w-[900px] font-manrope text-[13px] font-light leading-7 text-[#7b8792] sm:text-sm">
            Neither is better — they are simply different experiences. If you
            have 12–16 days and good health, consider the trek. If time is
            limited, you are travelling with family, or you want to see Everest
            without weeks of preparation, the helicopter tour is the clear
            choice.
          </p>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse font-manrope">
            <thead>
              <tr className="bg-[#f8fafc] text-left">
                <th className="w-[28%] px-5 py-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#7b8792]">
                  Factor
                </th>

                <th className="w-[36%] border-b-2 border-[#f5a623] bg-[#fffaf0] px-5 py-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#003366]">
                  🚁 Helicopter Tour
                </th>

                <th className="w-[36%] px-5 py-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#7b8792]">
                  🥾 EBC Trek
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={row.factor}
                  className={`border-b border-[#edf1f5] transition hover:bg-[#f8fafc] ${
                    index % 2 === 0 ? "bg-white" : "bg-[#fbfcfd]"
                  }`}
                >
                  <td className="px-5 py-4 font-manrope text-[13px] font-medium text-[#8a98a6]">
                    {row.factor}
                  </td>

                  <td className="bg-[#fffdf8] px-5 py-4 font-manrope text-[13px] font-semibold leading-6 text-[#003366]">
                    {row.helicopter}
                  </td>

                  <td className="px-5 py-4 font-manrope text-[13px] font-light leading-6 text-[#8a98a6]">
                    {row.trek}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}