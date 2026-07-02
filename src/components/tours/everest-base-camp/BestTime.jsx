const seasons = [
  {
    icon: "🌸",
    title: "Spring",
    months: "March – May",
    badge: "Best Season",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    dotColor: "text-emerald-400",
    highlight: "Ideal. Book early — fills fast in April.",
    highlightColor: "text-emerald-400",
    points: [
      "Crystal clear skies",
      "Perfect visibility for photography",
      "Colourful rhododendron valleys",
      "Warm temperatures",
    ],
  },
  {
    icon: "🍂",
    title: "Autumn",
    months: "Sept – November",
    badge: "Peak Season",
    badgeColor: "bg-[#f5a623]/15 text-[#f5a623] border-[#f5a623]/30",
    dotColor: "text-[#f5a623]",
    highlight: "Ideal. Book at least 2–3 weeks in advance.",
    highlightColor: "text-[#f5a623]",
    points: [
      "Stable, crisp air",
      "Sharpest mountain views of the year",
      "Busy season — vibrant atmosphere",
      "October is the most popular month",
    ],
  },
  {
    icon: "❄️",
    title: "Winter",
    months: "December – Feb",
    badge: "Possible",
    badgeColor: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    dotColor: "text-sky-400",
    highlight: "Possible. Early departure critical.",
    highlightColor: "text-sky-400",
    points: [
      "Sharp views, fewer tourists",
      "Cold but clear mornings",
      "Shorter daylight window",
      "Some routes weather-dependent",
    ],
  },
  {
    icon: "🌧️",
    title: "Monsoon",
    months: "June – August",
    badge: "Not Recommended",
    badgeColor: "bg-white/5 text-white/35 border-white/10",
    dotColor: "text-white/30",
    highlight: "Not recommended for the helicopter tour.",
    highlightColor: "text-white/45",
    points: [
      "Heavy cloud cover limits visibility",
      "Lush green valleys below",
      "Dynamic, dramatic skies",
      "High flight cancellation rate",
    ],
  },
];

export default function BestTime() {
  return (
    <section className="bg-[#071825] px-5 py-20 text-white sm:px-6 md:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-[820px]">
        <header className="mb-8 text-center md:mb-10">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#f5a623]" />
            <span className="font-manrope text-[0.62rem] font-bold uppercase tracking-[0.35em] text-[#f5a623]">
              Best Time To Visit
            </span>
          </div>

          <h2 className="font-fraunces text-[32px] font-medium leading-tight tracking-[-0.03em] text-white sm:text-[40px] md:text-[46px]">
            When to fly to Everest
          </h2>

          <p className="mx-auto mt-3 max-w-[720px] font-manrope text-[13px] font-light leading-6 text-white/40 sm:text-sm">
            Himalayan visibility is weather-driven. Choose your season carefully
            — it determines whether you see Everest or clouds.
          </p>
        </header>

        <div className="grid gap-3 md:grid-cols-2">
          {seasons.map((season) => (
            <div
              key={season.title}
              className="border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:border-[#f5a623]/40 hover:bg-white/[0.06] sm:p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-fraunces text-[22px] font-medium tracking-[-0.02em] text-white">
                    <span className="mr-2 text-[17px]">{season.icon}</span>
                    {season.title}
                  </h3>

                  <p className="mt-1 font-manrope text-[12px] text-white/35">
                    {season.months}
                  </p>
                </div>

                <span
                  className={`shrink-0 border px-3 py-1 font-manrope text-[0.55rem] font-bold uppercase tracking-[0.16em] ${season.badgeColor}`}
                >
                  {season.badge}
                </span>
              </div>

              <ul className="space-y-2.5">
                {season.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 font-manrope text-[12px] font-light leading-5 text-white/45"
                  >
                    <span className={`${season.dotColor}`}>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p
                className={`mt-4 font-manrope text-[12px] font-semibold ${season.highlightColor}`}
              >
                {season.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}