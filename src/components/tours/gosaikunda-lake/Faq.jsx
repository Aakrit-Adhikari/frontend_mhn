"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Is Gosaikunda Lake frozen?",
    answer:
      "Depending on the season, of course! During December, January, and February, the lake is frozen all over with snow and ice. The other months, late March through to November, will reveal the stunning crystal blue lake waters.",
  },
  {
    question: "Can I take old people and kids on this tour?",
    answer:
      "Absolutely. Since there is no physical trekking involved, this tour is very popular for senior pilgrims seeking religious devotion as well as family members with small children. The only recommendation is that children should be at least 5 years old, as there will be ear pressure fluctuations on the speedy climb up.",
  },
  {
    question: " Do we get sufficient time for a holy bath or puja?",
    answer:
      "Yes. You have plenty of time with our landing at the lake of 40 minutes. There will be enough time for you to touch the holy waters and carry out any brief holy baths and/or pujas at the lake.",
  },
  {
    question: "What is the weight limit on the helicopter?",
    answer:
      "On an Airbus H125, the max payload weight for a landing on the mountain at this height (4,380m) is around 450-500 kg. This allows for 5 passengers on average to board the chopper comfortably. Any more than that, and we will be using 2 choppers.",
  },
  {
    question: "What should I wear for the Gosaikunda flight?",
    answer:
      "Regardless of the season, it can be very cold and windy at 4,380m. We will need all passengers to bring along a heavy down, windproof jacket; a warm beanie; gloves; and warm thermal wear. Polarised sunglasses are recommended due to glare on the snow.",
  },
  {
    question: "What if my flight is cancelled due to the weather?",
    answer:
      "If the weather in Kathmandu or Langtang does not permit a safe flight, your flight will be cancelled and rescheduled for the next morning. You may also get a full 100% refund, no questions asked.",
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
    <section className="flex min-h-screen items-center justify-center bg-[#f9f8f6] px-6 py-20 text-[#0d1f3c] lg:px-20 lg:py-24">
      <div
        ref={faqRef}
        className="grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[320px_1fr] lg:gap-50" >
        <aside >
          <p className="mb-5 text-[16px] font-semibold uppercase tracking-[0.28em] text-[#F2B632] font-manrope">
            Questions
          </p>

          <h2 className="font-fraunces text-[36.95px] font-bold leading-[33.99px] tracking-[-0.92px] text-[#0A1929] ">
            Everything you
            <br />
            need to know.
          </h2>

          <p className="mt-6 max-w-162.5 text-sm font-medium leading-7 text-gray-500 font-manrope tracking-normal">
            Still have questions? Our team is available 7 days a week.
          </p>

          <a
            href="contact"
            className="mt-6.5 inline-flex items-center gap-2.5 bg-[#0d1f3c] text-white text-[16px] font-bold  uppercase px-8 py-3 border-2 border-[#0d1f3c] transition-all duration-300 group hover:bg-[#fbfbfb] hover:border-[#F2B632] hover:text-[#F2B632] font-manrope tracking-[-0.01em]"
            >
            ASK US DIRECTLY
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
           
        </aside>

        <div className="max-h-155 border-t border-[#d1cfc9] pr-2 font-manrope">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#d1cfc9]">
              <button
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[16px] font-semibold leading-snug text-[#0d1f3c] transition group-hover:text-[#C49A3C] font-manrope tracking-normal ">
                  {faq.question}
                </span>

                <span
  className="flex h-7 w-7 shrink-0 items-center justify-center text-[#0A1929]"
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
                  <p className="max-w-2xl pb-7 text-sm leading-7 text-gray-500">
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
