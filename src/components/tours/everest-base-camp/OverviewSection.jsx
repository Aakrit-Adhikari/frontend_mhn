"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download } from "lucide-react";

const tabs = [
  { label: "Overview", href: "#overview" },
  { label: "Itinerary", href: "#itinerary" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Review", href: "#review" },
];

const facts = [
  ["Duration", "4–5 hours"],
  ["Max Altitude", "5,545 m"],
  ["Starting Point", "Kathmandu"],
  ["Landings", "4 stops"],
  ["Group Size", "Up to 5"],
  ["Best Season", "Mar–Nov"],
  ["Difficulty", "Easy"],
  ["Tour Type", "Shared / Private"],
];

const loveItems = [
  [
    "🏔️",
    "Breakfast at Everest View Hotel",
    "Luxury mountain breakfast at 3,880m with panoramic Everest views.",
  ],
  [
    "👁️",
    "Close Views of Mount Everest",
    "Fly alongside the world’s highest peak at eye level.",
  ],
  [
    "❄️",
    "Scenic Glacier Flyover",
    "Glide above the Khumbu Icefall and Himalayan glaciers.",
  ],
  [
    "✈️",
    "Professional High-Altitude Pilots",
    "CAAN-certified pilots with Himalayan flight experience.",
  ],
  [
    "💎",
    "Luxury Helicopter Experience",
    "Comfortable window seats and premium aircraft.",
  ],
  [
    "⏱️",
    "Perfect for Limited Time",
    "Reach Everest Base Camp and return before noon.",
  ],
];

const perfectFor = [
  "Adventure Travelers",
  "Luxury Travelers",
  "Families",
  "Photographers",
  "Honeymoon Couples",
  "Senior Travelers",
  "First-time Nepal Visitors",
  "Corporate Groups",
];

const bookingFacts = [
  ["Duration", "5 Hours"],
  ["Max Guests", "5 Passengers"],
  ["Max Altitude", "5,545 m"],
  ["Best Season", "Spring & Autumn"],
];

const groupPricing = [
  ["1 Passenger", "USD 1,400"],
  ["2 Passengers", "USD 1,390"],
  ["3 Passengers", "USD 1,380"],
  ["4 Passengers", "USD 1,370"],
  ["5 Passengers", "USD 1,360"],
];

export default function OverviewSection() {
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const offset = 170;
      let currentTab = "";

      tabs.forEach((tab) => {
        const section = document.querySelector(tab.href);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= offset && rect.bottom > offset) {
          currentTab = tab.href;
        }
      });

      setActiveTab(currentTab);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* SECONDARY NAVBAR */}
      <section className="sticky top-[80px] z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-[58px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <nav className="flex h-full items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                onClick={() => setActiveTab(tab.href)}
                className={`flex h-[58px] shrink-0 items-center px-5 font-manrope text-[12px] font-bold uppercase tracking-[0.14em] transition md:px-6 ${
                  activeTab === tab.href
                    ? "bg-[#f6b51f] text-[#073763]"
                    : "text-slate-500 hover:bg-slate-50 hover:text-[#073763]"
                }`}
              >
                {tab.label}
              </a>
            ))}
          </nav>

        <a
          href="/pdfs/everest-base-camp-itinerary.pdf"
          download="Everest-Base-Camp-Itinerary.pdf"
          className="hidden h-10 shrink-0 items-center gap-2 border border-blue-100 px-5 font-manrope text-[12px] font-bold tracking-wide text-[#0066b3] transition hover:border-[#0066b3] md:flex"
        >
          <Download size={15} />
          Itinerary PDF
        </a>
        </div>
      </section>

      {/* OVERVIEW */}
      <section
        id="overview"
        className="scroll-mt-36 bg-white px-5 py-16 md:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
            {/* LEFT CONTENT */}
            <div>
              <p className="mb-4 font-manrope text-[12px] font-bold uppercase tracking-[0.32em] text-[#d89b1d]">
                — About This Journey
              </p>

              <h2 className="font-fraunces text-[42px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#073763] md:text-[54px]">
                The world&apos;s most coveted <br />
                <span className="italic text-[#0066b3]">aerial journey</span>
              </h2>

              <div className="mt-9 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="font-manrope text-[16px] leading-8 text-slate-600">
                    Depart Kathmandu at dawn and arc eastward into rising
                    Himalayan light. Within forty minutes you are above the
                    Khumbu — a landscape Hillary and Tenzing took weeks to
                    approach. Within ninety, you land on the glacier beside Base
                    Camp itself.
                  </p>

                  <div className="mt-7 flex border-l-4 border-[#f2b321] bg-slate-50 p-6">
                    <div className="pr-6 text-center">
                      <p className="font-fraunces text-[34px] text-[#073763]">
                        17
                      </p>
                      <p className="font-manrope text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                        Years
                      </p>
                    </div>

                    <p className="font-manrope text-[15px] leading-7 text-slate-500">
                      Zero passenger incidents. Our AS350 B3e holds the world
                      record for the highest helicopter landing in history.
                    </p>
                  </div>
                </div>

                <div className="relative h-64 overflow-hidden md:h-full">
                  <Image
                    src="/images/everest-base-camp/everest-base-camp.jpg"
                    alt="Everest from helicopter"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <p className="absolute bottom-4 left-4 font-manrope text-[11px] font-semibold uppercase tracking-[0.25em] text-white">
                    Everest from the air
                  </p>
                </div>
              </div>

              <p className="mt-8 font-manrope text-[16px] leading-8 text-slate-600">
                After the glacier we hover at Kala Patthar — the viewpoint
                trekkers spend eight days ascending — then descend to Hotel
                Everest View for a luxury breakfast with the massif framed
                through floor-to-ceiling glass. Return to Kathmandu before noon.
              </p>

              {/* SPECIAL BOX */}
              <div className="mt-9 grid gap-6 border border-[#0c67b7] p-6 md:grid-cols-4">
                <div>
                  <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.22em] text-[#073763]">
                    Why this tour is special
                  </p>
                </div>

                <div>
                  <p className="font-fraunces text-[30px] text-[#d89b1d]">
                    5,545 m
                  </p>
                  <p className="font-manrope text-[13px] leading-6 text-slate-500">
                    Kala Patthar landing — the viewpoint trekkers spend 8 days
                    to reach
                  </p>
                </div>

                <div>
                  <p className="font-fraunces text-[30px] text-[#d89b1d]">
                    4 hrs
                  </p>
                  <p className="font-manrope text-[13px] leading-6 text-slate-500">
                    Entire experience returns you to Kathmandu before noon
                  </p>
                </div>

                <div>
                  <p className="font-fraunces text-[30px] text-[#d89b1d]">0</p>
                  <p className="font-manrope text-[13px] leading-6 text-slate-500">
                    Passenger incidents in 17 years of high-altitude operations
                  </p>
                </div>
              </div>

              {/* QUICK FACTS */}
              <div className="mt-11">
                <h3 className="mb-6 font-manrope text-[12px] font-bold uppercase tracking-[0.25em] text-[#073763]">
                  Quick Facts
                </h3>

                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                  {facts.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex gap-3 border-b border-slate-200 pb-5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-[#073763]">
                        ⌾
                      </div>

                      <div>
                        <p className="font-manrope text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          {label}
                        </p>
                        <p className="mt-1 font-manrope text-[14px] font-bold leading-tight text-[#073763]">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WHY LOVE */}
              <div className="mt-11">
                <h3 className="mb-6 font-manrope text-[12px] font-bold uppercase tracking-[0.25em] text-[#073763]">
                  Why you&apos;ll love this tour
                </h3>

                <div className="grid gap-5 md:grid-cols-2">
                  {loveItems.map(([icon, title, desc]) => (
                    <div key={title} className="bg-slate-50 p-6">
                      <h4 className="font-manrope text-[15px] font-bold text-[#073763]">
                        {icon} {title}
                      </h4>
                      <p className="mt-2 font-manrope text-[14px] leading-7 text-slate-500">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* PERFECT FOR */}
              <div className="mt-11">
                <h3 className="mb-5 font-manrope text-[12px] font-bold uppercase tracking-[0.25em] text-[#073763]">
                  Perfect For
                </h3>

                <div className="flex flex-wrap gap-3">
                  {perfectFor.map((tag) => (
                    <span
                      key={tag}
                      className="border border-slate-200 px-4 py-2 font-manrope text-[13px] font-semibold text-[#073763]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* QUOTE */}
              <div className="relative mt-14 h-72 overflow-hidden">
                <Image
                  src="/images/everest-base-camp/everest-gallary.jpg"
                  alt="Helicopter sunset"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#071825]/60" />

                <div className="absolute left-8 top-10 max-w-xl text-white">
                  <p className="font-fraunces text-4xl text-[#f2b321]">“</p>
                  <p className="font-fraunces text-[28px] italic leading-relaxed">
                    In ninety minutes you reach what took Hillary&apos;s team
                    weeks of gruelling approach.
                  </p>
                  <p className="mt-4 font-manrope text-[11px] font-semibold uppercase tracking-widest">
                    — Everest Base Camp Helicopter Tour
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="space-y-5 lg:sticky lg:top-40 lg:self-start">
              <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">
                <div className="h-1 bg-[#f2b321]" />

                <div className="p-6">
                  <h3 className="font-fraunces text-[24px] leading-tight text-[#073763]">
                    Everest Base Camp <br />
                    Helicopter Tour
                  </h3>

                  <div className="mt-4 flex items-center gap-2 font-manrope text-[13px]">
                    <span className="text-[#f2b321]">★★★★★</span>
                    <span className="text-slate-400">
                      4.9 (120+ Verified Reviews)
                    </span>
                  </div>

                  <div className="mt-7">
                    <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                      Starting From
                    </p>

                    <p className="mt-1 font-fraunces text-[54px] text-[#073763]">
                      $1,400
                      <span className="font-manrope text-[15px] text-slate-400">
                        {" "}
                        / person
                      </span>
                    </p>

                    <p className="mt-1 font-manrope text-[13px] text-slate-400">
                      Shared & Private Charter Available
                    </p>
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-4 border-y border-slate-100 py-5">
                    {bookingFacts.map(([label, value]) => (
                      <div key={label} className="flex gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-[#073763]">
                          ⌾
                        </div>
                        <div>
                          <p className="font-manrope text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                            {label}
                          </p>
                          <p className="font-manrope text-[13px] font-bold leading-tight text-[#073763]">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <h4 className="font-manrope text-[11px] font-bold uppercase tracking-[0.25em] text-[#073763]">
                      Why Book With MHN
                    </h4>

                    <div className="mt-4 space-y-3 font-manrope text-[13px] text-slate-600">
                      {[
                        "Best Price Guarantee",
                        "No Hidden Charges",
                        "Flexible Booking Options",
                        "CAAN Certified Operations",
                        "Professional High-Altitude Pilots",
                      ].map((item) => (
                        <p key={item} className="flex gap-2">
                          <span className="text-green-500">✓</span>
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <h4 className="font-manrope text-[11px] font-bold uppercase tracking-[0.25em] text-[#073763]">
                      Group Pricing
                    </h4>

                    <div className="mt-4 space-y-3 font-manrope text-[13px]">
                      {groupPricing.map(([person, price]) => (
                        <div
                          key={person}
                          className="flex justify-between border-b border-slate-100 pb-2"
                        >
                          <span className="text-slate-500">{person}</span>
                          <span className="font-fraunces text-[#073763]">
                            {price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#"
                    className="mt-7 flex w-full items-center justify-center rounded bg-[#073763] py-4 font-manrope text-[13px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#05294a]"
                  >
                    Book Your Journey →
                  </a>

                  <a
                    href="#"
                    className="mt-3 flex w-full items-center justify-center rounded bg-[#25d366] py-4 font-manrope text-[13px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#1fb65a]"
                  >
                    WhatsApp Inquiry
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">
                <div className="p-6">
                  <h4 className="font-manrope text-[11px] font-bold uppercase tracking-[0.28em] text-[#073763]">
                    Talk to a Himalayan Expert
                  </h4>

                  <div className="mt-5 flex items-center gap-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-full">
                      <Image
                        src="/images/everest-base-camp/everest-gallary3.jpg"
                        alt="Pemba Sherpa"
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="font-fraunces text-[20px] text-[#073763]">
                        Pemba Sherpa
                      </h3>
                      <p className="font-manrope text-[13px] text-[#d89b1d]">
                        Senior Tour Consultant
                      </p>
                      <p className="mt-1 font-manrope text-[12px] text-green-500">
                        ● Usually replies within 15 min
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 font-manrope text-[14px] leading-7 text-slate-500">
                    Need help choosing the perfect helicopter experience? Our
                    Himalayan travel specialists are here to guide you.
                  </p>

                  <a
                    href="#"
                    className="mt-5 flex w-full items-center justify-center rounded bg-[#25d366] py-4 font-manrope text-[13px] font-bold text-white transition hover:bg-[#1fb65a]"
                  >
                    WhatsApp Pemba
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}