const notes = [
  {
    title: "Weather dependency",
    description:
      "All helicopter tours operate subject to visibility conditions. Flights cancelled for safety receive a full refund. We monitor weather from 04:00 on departure day.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.3 9.4 4.5 4.5 0 0 0 7 18Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 2v3M4.9 4.9 7 7M2 12h3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Early morning departure",
    description:
      "All tours depart between 5:30–6:30 AM without exception. Himalayan weather deteriorates in the afternoon — morning is the only safe and clear window.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle
          cx="12"
          cy="12"
          r="8"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12 7v5l3 2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Weight check at airport",
    description:
      "Every passenger is weighed at the helipad. Combined weight limits for high-altitude flight are strictly enforced by the pilot for safety. This is non-negotiable.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M7 8v11M17 8v11M4 12h16M9 6h6M9 6l-2 2M15 6l2 2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Travel insurance is mandatory",
    description:
      "Emergency evacuations in the Khumbu cost USD 5,000+. Minimum 6,000 m altitude coverage required. The sightseeing helicopter cannot be used for rescue — a dedicated rescue aircraft must be called.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 3l7 3v5c0 4.5-2.8 8.5-7 10-4.2-1.5-7-5.5-7-10V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Landing is at Kala Patthar",
    description:
      "Your actual landing is at Kala Patthar (5,545 m), not on the Everest Base Camp glacier. CAAN regulations prohibit tourist landings on the glacier. Kala Patthar has superior views of the Everest summit face.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M3 17h18M5 17l4-7 3 4 2-3 5 6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "No preparation required",
    description:
      "For the 10–15 minute ground time at Kala Patthar, no physical training is needed. Standard good health is sufficient. Consult a doctor if you have heart conditions, uncontrolled hypertension, or severe respiratory conditions.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 4v4M8 8h8M7 20h10M9 8l-4 7h14l-4-7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function BeforeBook() {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 md:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-[1050px]">
        <header className="mb-8 text-center md:mb-10">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#f5a623]" />
            <span className="font-manrope text-[0.62rem] font-bold uppercase tracking-[0.35em] text-[#f5a623]">
              Important Notes
            </span>
          </div>

          <h2 className="font-fraunces text-[34px] font-medium leading-tight tracking-[-0.03em] text-[#003366] sm:text-[42px]">
            Before you book
          </h2>
        </header>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {notes.map((note) => (
            <div
              key={note.title}
              className="flex gap-5 border border-[#e2e8f0] bg-[#f8fafc] p-6 transition-all duration-300 hover:border-[#f5a623]/60 hover:bg-white hover:shadow-[0_10px_30px_rgba(0,51,102,0.06)] sm:p-7"
            >
              <div className="shrink-0 pt-1 text-[#071825]">{note.icon}</div>

              <div>
                <h3 className="mb-3 font-manrope text-[14px] font-bold leading-snug text-[#003366]">
                  {note.title}
                </h3>

                <p className="font-manrope text-[13px] font-light leading-7 text-[#7b8792]">
                  {note.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}