"use client";

export default function Frame() {
  return (
    <section
      className="relative min-h-[225px] overflow-hidden bg-cover bg-center px-5 py-[74px] md:px-[58px]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 51, 102, 0.78), rgba(0, 51, 102, 0.78)), url('/images/gosaikunda-lake/gosaikunda-lake.jpg')",
      }}
    >
      <div className="mx-auto flex max-w-[1305px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <h2 className="font-fraunces text-[34px] font-bold leading-tight tracking-[-0.03em] text-white md:text-[44px]">
          Ready to visit Gosaikunda Lake?
        </h2>

        <a
          href="/contact"
          className="group relative overflow-hidden bg-[#F2B632] px-[40px] py-[18px] font-manrope text-[20px] font-extrabold text-[#003366]"
        >
          <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />

          <span className="relative z-10 transition-colors duration-500 group-hover:text-[#F2B632]">
            Plan Your Gosaikunda Tour →
          </span>
        </a>
      </div>
    </section>
  );
}