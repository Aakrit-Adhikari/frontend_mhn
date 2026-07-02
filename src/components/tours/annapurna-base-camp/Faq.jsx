"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Does the helicopter land at Annapurna Base Camp?",
    answer:
      "The helicopter does land at ABC on a concrete helipad located just next to the local mountain lodges (4,130 meters). As soon as the helicopter has landed, you will find yourself right inside of this holy mountain sanctuary.",
  },
  {
    question: "What length of time will be spent on the ground at ABC?",
    answer:
      "On-ground time at the helicopter helipad will be around 30 to 45 minutes, which is a safe duration to take photos of the majestic surrounding peaks and have some hot tea, breakfast, or soups without succumbing to any acute mountain sickness.",
  },
  {
    question: "Do I require any permits for the helicopter tours?",
    answer:
      "You require the Annapurna Conservation Area Project (ACAP) permit, which is included in your helicopter tour booking fee. We will arrange these permits on your behalf.",
  },
  {
    question: "Can I take a helicopter tour alone?",
    answer:
      "Yes. If you are a solo traveler, we include your names in our shared tour group. We always put together solo passengers and other passengers with similar preferences to share the helicopter cost for a safe landing. Shared tours depart daily in the peak season months like October, November, March, and April.",
  },
  {
    question: "What is the weight limit?",
    answer:
      "The maximum passenger limit on this tour is 5 persons with a total passenger weight limitation of 450-500 kg on average. If the overall group’s weight surpasses this maximum limit, the pilot will divide your group into 2 smaller shuttle flights.",
  },
  {
    question:
      "Is there an included breakfast at the lodge at the helicopter station?",
    answer:
      "Yes, our all-inclusive fee includes a hot traditional breakfast served at the lodge located in the base camp, including soups, bread, eggs, and tea/coffee at Annapurna Base Camp (4,130 m).",
  },
  {
    question: "What kind of clothing do I need?",
    answer:
      "Weather at ABC may be extremely cold, with below-zero temperatures even with the bright sunshine. You should wear thermal underclothes, an average-weight fleece jacket, a windproof down jacket, warm gloves, a warm beanie, comfortable walking shoes, and sunglasses for the reflecting snow.",
  },
  {
    question: "Is there an age limit for this tour?",
    answer:
      "There is no age limit, and we always organize a trip with seniors in their 70s or even 80s. We recommend a 5-year-old minimum age for the kids because of the cabin pressure changes during takeoff and descent.",
  },
  {
    question: "What if weather gets bad on the trip day?",
    answer:
      "If we cancelled your flight due to bad weather or low visibility, we shall offer you an option to postpone it for the next clear day or completely refund you your 100% booking deposit without any questions asked.",
  },
  {
    question: "Do I need travel insurance to do a helicopter tour?",
    answer:
      "Yes. Your travel insurance policy must cover helicopter emergency evacuations and medical rescue operations up to 5,000 meters in altitude. We include a group basic traveler insurance for your helicopter flight, but this insurance does not cover any kind of emergency medical issues on the ground while traveling individually.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqRef = useRef(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (faqRef.current && !faqRef.current.contains(event.target)) {
        setOpenIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <section className="flex min-h-screen items-start justify-center bg-[#f9f8f6] px-6 py-20 text-[#0d1f3c] lg:px-20 lg:py-24">
      <div
        ref={faqRef}
        className="grid w-full max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-[320px_1fr] lg:gap-[200px]"
      >
        <aside className="flex flex-col justify-center lg:min-h-[620px]">
          <p className="mb-5 font-manrope text-[16px] font-semibold uppercase tracking-[0.28em] text-[#F2B632]">
            Questions
          </p>

          <h2 className="font-fraunces text-[36.95px] font-bold leading-[33.99px] tracking-[-0.92px] text-[#0A1929]">
            Everything you
            <br />
            need to know.
          </h2>

          <p className="mt-6 max-w-[650px] font-manrope text-sm font-medium leading-7 tracking-normal text-gray-500">
            Still have questions? Our team is available 7 days a week.
          </p>

          <a
            href="/contact"
            className="group mt-[26px] inline-flex w-fit items-center gap-2.5 border-2 border-[#0d1f3c] bg-[#0d1f3c] px-8 py-3 font-manrope text-[16px] font-bold uppercase tracking-[-0.01em] text-white transition-all duration-300 hover:border-[#C49A3C] hover:bg-[#fbfbfb] hover:text-[#C49A3C]"
          >
            ASK US DIRECTLY
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </aside>

        <div className="border-t border-[#d1cfc9] pr-2 font-manrope">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#d1cfc9]">
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-manrope text-[16px] font-semibold leading-snug tracking-normal transition-colors duration-300 ${
                    openIndex === index
                      ? "text-[#C49A3C]"
                      : "text-[#0d1f3c] group-hover:text-[#C49A3C]"
                  }`}
                >
                  {faq.question}
                </span>

                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-300 ${
                    openIndex === index
                      ? "text-[#C49A3C]"
                      : "text-[#0A1929] group-hover:text-[#C49A3C]"
                  }`}
                >
                  {openIndex === index ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    >
                      <path d="M6 6L18 18" />
                      <path d="M18 6L6 18" />
                    </svg>
                  ) : (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    >
                      <path d="M12 5V19" />
                      <path d="M5 12H19" />
                    </svg>
                  )}
                </span>
              </button>

              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-7 font-manrope text-sm leading-7 text-gray-500">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}