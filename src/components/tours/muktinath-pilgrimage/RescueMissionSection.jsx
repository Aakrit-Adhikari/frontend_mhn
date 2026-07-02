"use client";

const features = [
  {
    title: "Sacred Muktinath pilgrimage",
    description:
      "Visit one of Nepal’s most important Hindu and Buddhist pilgrimage sites in a single day, without the long road journey through Mustang.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M12 14c3 0 5-2.4 5-5.4S14.8 3 12 3 7 5.5 7 8.6 9 14 12 14Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 13.2v7l3-2 3 2v-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Mustang aerial route",
    description:
      "Fly across Pokhara, Jomsom, Kali Gandaki Valley, and the dramatic Mustang landscape with close views of Annapurna and Dhaulagiri.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 20.5 3.5S18 3 16.5 4.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 4 2 2 4 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Comfortable same-day darshan",
    description:
      "Avoid multiple days of difficult road travel. Reach near Muktinath Temple by helicopter, complete your visit, and return comfortably.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Safe high-altitude operation",
    description:
      "Our experienced flight team plans every Muktinath flight around weather, altitude, landing conditions, and passenger safety.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
        <path
          d="M12 3.5 19 6v5.5c0 4.4-2.8 7.5-7 9-4.2-1.5-7-4.6-7-9V6l7-2.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m9 12 2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function RescueMissionSection() {
  return (
    <section className="bg-[#f4f7fa] py-16 md:py-20">
      <div className="mx-auto max-w-[1190px] px-5 md:px-10 xl:px-0">
        <div className="mb-[44px] max-w-[520px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-5 bg-[#e2ad2f]" />
            <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.38em] text-[#e2ad2f]">
              Why Fly With Us
            </p>
          </div>

          <h2 className="font-fraunces text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#071827] md:text-[41px]">
            What sets the Muktinath flight apart
          </h2>

          <p className="mt-4 max-w-[500px] font-manrope text-[15px] leading-[1.7] text-[#7c8897]">
            A faster, safer, and more comfortable way to experience the sacred
            Muktinath Temple and the dramatic Himalayan landscapes of Mustang.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="h-[259px] border border-[#e4e9ee] bg-white px-[30px] py-[32px]"
            >
              <div className="mb-[23px] text-[#003366]">{item.icon}</div>

              <h3 className="mb-[15px] font-manrope text-[16px] font-extrabold leading-tight text-[#003366]">
                {item.title}
              </h3>

              <p className="font-manrope text-[14px] leading-[1.75] text-[#7b8795]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}