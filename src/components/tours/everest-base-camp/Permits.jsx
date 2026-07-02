const permits = [
  {
    title: "Sagarmatha National Park Entry Permit",
    authority: "Dept. of National Parks & Wildlife Conservation",
    price: "NPR 3,000 (approx. USD 22)",
  },
  {
    title: "Khumbu Pasang Lahmu Rural Municipality Permit",
    authority: "Khumbu Pasang Lahmu Rural Municipality",
    price: "NPR 2,000 (approx. USD 15)",
  },
];

export default function Permits() {
  return (
    <section className="bg-[#073f73] px-5 py-20 text-white sm:px-6 md:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-[820px]">
        <header className="mb-7">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-6 bg-[#f5a623]" />
            <span className="font-manrope text-[0.62rem] font-bold uppercase tracking-[0.35em] text-[#f5a623]">
              Permits
            </span>
          </div>

          <h2 className="font-fraunces text-[30px] font-medium leading-tight tracking-[-0.03em] text-white sm:text-[38px]">
            Required permits — both included
          </h2>

          <p className="mt-2 max-w-[760px] font-manrope text-[13px] font-light leading-6 text-white/35">
            Two permits are mandatory for this tour. Both are included in your
            package price. No TIMS card is required — TIMS is only for trekkers
            on foot.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {permits.map((permit) => (
            <div
              key={permit.title}
              className="border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:border-[#f5a623]/40 hover:bg-white/[0.08]"
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] text-emerald-400">
                  ✓
                </span>

                <h3 className="font-fraunces text-[18px] font-medium leading-snug tracking-[-0.02em] text-white">
                  {permit.title}
                </h3>
              </div>

              <p className="mb-5 font-manrope text-[11px] font-light leading-5 text-white/35">
                {permit.authority}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-manrope text-[12px] font-light text-white/50">
                  {permit.price}
                </span>

                <span className="bg-emerald-500/15 px-4 py-2 font-manrope text-[0.55rem] font-bold uppercase tracking-[0.18em] text-emerald-400">
                  Included
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 flex gap-2 font-manrope text-[12px] font-light leading-6 text-white/35">
          <span className="text-[#f5a623]">•</span>
          <span>
            Permit processing is completed by our team the day before your
            flight. You receive both permits at the helipad on departure morning.
          </span>
        </p>
      </div>
    </section>
  );
}