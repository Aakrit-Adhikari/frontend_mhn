"use client";

const plans = [
  {
    title: "Shared Seat",
    subtitle: "Join a scheduled Annapurna Base Camp departure",
    price: "$500",
    unit: "per person",
    button: "Book Shared Seat",
    href: "/contact",
    featured: false,
    features: [
      "Hotel pickup & drop in Kathmandu",
      "Pre-flight safety briefing",
      "Window seat helicopter experience",
      "Scenic flight over Pokhara and Annapurna region",
      "Landing near Annapurna Base Camp",
      "Base Camp visit and photo time",
      "Oxygen on board if needed",
    ],
  },
  {
    title: "Private Charter",
    subtitle: "The whole helicopter for your group",
    price: "$2,500",
    unit: "per helicopter",
    button: "Charter the Helicopter",
    href: "/charter",
    featured: true,
    features: [
      "Everything in Shared Seat",
      "Private helicopter for your group",
      "Flexible departure time",
      "Dedicated ground coordinator",
      "Extended Base Camp time where possible",
      "Views of Annapurna, Machhapuchhre, and Hiunchuli",
      "Up to 5 passengers full aircraft",
      "Priority weather rescheduling",
    ],
  },
];

function PriceCard({ plan }) {
  return (
    <div
      className={`relative h-auto min-h-[579px] w-full border bg-white px-8 py-8 md:w-[414px] ${
        plan.featured ? "border-[#F2B632]" : "border-[#e1e8ef]"
      }`}
    >
      {plan.featured && (
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-[#F2B632] px-8 py-[11px] font-manrope text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#003366]">
          Most Exclusive
        </div>
      )}

      <h3
        className={`font-fraunces text-[27px] font-semibold leading-none ${
          plan.featured ? "text-[#F2B632]" : "text-[#003366]"
        }`}
      >
        {plan.title}
      </h3>

      <p
        className={`mt-3 font-manrope text-[13px] ${
          plan.featured ? "text-[#7b8795]" : "text-[#F2B632]"
        }`}
      >
        {plan.subtitle}
      </p>

      <div className="mt-7 flex items-end gap-3">
        <span className="mb-[7px] font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-[#7b8795]">
          From
        </span>

        <span className="font-fraunces text-[44px] font-semibold leading-none tracking-[-0.04em] text-[#003366]">
          {plan.price}
        </span>

        <span className="mb-[7px] font-manrope text-[12px] text-[#7b8795]">
          {plan.unit}
        </span>
      </div>

      <div className="mt-7 h-px w-full bg-[#e8edf2]" />

      <ul className="mt-6 space-y-[15px]">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex gap-3 font-manrope text-[13px] leading-[1.35] text-[#6f7c8d]"
          >
            <span className="mt-[1px] text-[14px] font-bold text-[#F2B632]">
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.href}
        className={`absolute bottom-8 left-8 right-8 flex h-[52px] items-center justify-center font-manrope text-[11px] font-extrabold tracking-[0.18em] transition-all duration-300 ${
          plan.featured
            ? "bg-[#F2B632] text-[#003366] hover:bg-[#003366] hover:text-white"
            : "border border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white"
        }`}
      >
        {plan.button}
        {plan.featured && <span className="ml-2 text-[16px]">→</span>}
      </a>
    </div>
  );
}

export default function PriceSection() {
  return (
    <section className="bg-[#f4f8fc] py-[88px]">
      <div className="mx-auto max-w-[896px] px-6">
        <div className="text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-5 bg-[#F2B632]" />
            <p className="font-manrope text-[10px] font-bold uppercase tracking-[0.42em] text-[#F2B632]">
              Fares
            </p>
          </div>

          <h2 className="font-fraunces text-[40px] font-semibold leading-none tracking-[-0.03em] text-[#003366] md:text-[52px]">
            Two ways to visit Annapurna Base Camp
          </h2>

          <p className="mt-5 font-manrope text-[14px] leading-[1.6] text-[#7b8795]">
            Join a shared Annapurna Base Camp helicopter tour or charter the
            full aircraft for a private Himalayan journey into the heart of the
            Annapurna Sanctuary.
          </p>
        </div>

        <div className="mt-12 grid gap-[20px] md:grid-cols-2">
          {plans.map((plan) => (
            <PriceCard key={plan.title} plan={plan} />
          ))}
        </div>

        <p className="mt-8 text-center font-manrope text-[12px] text-[#7b8795]">
          Fares exclude: Travel insurance · Personal expenses · Gratuities
        </p>
      </div>
    </section>
  );
}