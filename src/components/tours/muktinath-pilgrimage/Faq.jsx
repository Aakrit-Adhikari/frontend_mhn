"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Is the Muktinath helicopter tour available on a sharing basis?",
    answer:
      "In contrast to our helicopter tours with the ABC or EBC as destinations, the Muktinath tour functions as a private charter most of the time. Majority of visitors to Muktinath tour do it as a private group or family tour. From time to time it is possible to share a helicopter if multiple guests have booked a tour for the same day, please inform us in advance if you wish to be part of a group and we may be able to organize one for you. However, there are no guarantees of shared tour availability on certain dates.",
  },
  {
    question: "How long do we spend at Muktinath temple?",
    answer:
      "Our standard allocated time on the ground in Muktinath is 60 minutes  to ensure completion of all key pilgrimages, 108-taps bath, darshan at the main Vishnu temple, Jwala Mai temple darshan, and monastery visit. For pilgrims needing additional time, extra rounds of puja or dedicated long periods for meditation; extended private charter packages are available please contact us.",
  },
  {
    question: "Can the 60-minute ground time be extended?",
    answer:
      "Yes, in a private charter. If you charter the whole of the helicopter in private capacity, we can offer a longer ground stay (2 to 3 hours) at Muktinath as permitted by your time schedule and weather. This is of particular interest to elderly pilgrims desirous of a long puja or the groups, desirous to perform many rounds of 108 taps bath. Please let us know at the time of booking.",
  },
  {
    question: "Is there a Jomsom fuel stop on the Kathmandu route?",
    answer:
      "Yes. Helicopters flying from Kathmandu often stop briefly at Jomsom Airport (2,743m / 8,990 ft) for refueling. This is standard operational procedure for the Kathmandu-Muktinath distance and adds approximately 15-20 minutes to the one-way journey. The Jomsom stop is also scenic, you can see the Kali Gandaki valley from ground level before continuing to Muktinath.",
  },
  {
    question: "Can we get breakfast at Muktinath?",
    answer:
      "Yes. The village of Ranipauwa directly adjacent to the Muktinath temple has several teahouses and small restaurants serving basic Nepali food, Indian dal-bhat, instant noodles, egg dishes, and hot drinks (tea, coffee). Breakfast after the 108-taps bath (when you need to re-warm) is highly recommended. Budget approximately USD $3–8 per person for a basic meal. Payment is typically in Nepali rupees (NPR). Bring some small notes from Pokhara, card payment is not reliably available.",
  },
  {
    question: "What happens if weather cancels the flight?",
    answer:
      "At 4am of the day of departure we review the weather and at 5am of the same day we will notify the guests via whatsapp or viber with information on the flight status and possible options. In case of bad weather, if we need to cancel the flight due to bad weather, your options are: We will offer a full refund of your deposit if you are unable to reschedule during your Nepal trip You may reschedule for the next morning in case of clear weather, free of charge.In case of weather cancellation there will be no cancellation penalties, 100% weather guarantee guaranteed.",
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
