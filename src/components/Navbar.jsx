"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, UserRound, X, ShoppingCart } from "lucide-react";

const navLinks = [
  { label: "Tours", href: "/tours" },
  { label: "Experiences", href: "/experiences" },
  { label: "Fleet", href: "/fleet" },
  { label: "Our Services", href: "/services" },
  { label: "Safety", href: "/safety" },
];

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomeTransparent = pathname === "/" && !isScrolled;

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isHomeTransparent
          ? "bg-transparent"
          : "bg-[#071825]/80 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-[74px] w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 md:px-8 lg:h-[82px] lg:px-10 xl:px-12 2xl:px-[60px]">
        {/* Logo */}
        <Link href="/" className="relative z-10 flex shrink-0 items-center">
          <Image
            src="/images/logo.png"
            alt="Mountain Helicopters Nepal"
            width={150}
            height={60}
            className="h-auto w-[112px] sm:w-[128px] lg:w-[145px]"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 font-manrope text-[13px] font-semibold uppercase tracking-[0.04em] text-white xl:flex 2xl:gap-10 2xl:text-[15px]">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap transition hover:text-[#f7b51e]"
              >
                {link.label}

                <span
                  className={`absolute -bottom-2 left-0 h-0.5 bg-[#f5b82e] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-5 text-white xl:flex 2xl:gap-7">
          <button aria-label="Menu" className="transition hover:text-[#f7b51e]">
            <Menu size={27} strokeWidth={2.4} />
          </button>

          <div className="flex items-center gap-3">
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                showSearch
                  ? "w-[220px] opacity-100 2xl:w-[290px]"
                  : "w-0 opacity-0"
              }`}
            >
              <input
                type="text"
                placeholder="Search..."
                autoFocus={showSearch}
                className="h-[38px] w-[220px] rounded-full bg-white/90 px-5 font-manrope text-[14px] font-normal normal-case text-[#333] outline-none placeholder:text-[#8c8c8c] 2xl:w-[290px]"
              />
            </div>

            <button
              aria-label="Search"
              onClick={() => setShowSearch((prev) => !prev)}
              className="cursor-pointer transition hover:text-[#f7b51e]"
            >
              <Search size={25} strokeWidth={2.4} />
            </button>
          </div>

          <button aria-label="Cart" className="transition hover:text-[#f7b51e]">
            <ShoppingCart size={24} strokeWidth={2.2} />
          </button>

          <button
            aria-label="Account"
            className="transition hover:text-[#f7b51e]"
          >
            <UserRound size={24} strokeWidth={2.2} />
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-4 text-white xl:hidden">
          <button
            aria-label="Search"
            onClick={() => {
              setShowSearch((prev) => !prev);
              setShowMobileMenu(false);
            }}
            className="transition hover:text-[#f7b51e]"
          >
            <Search size={24} strokeWidth={2.4} />
          </button>

          <button
            aria-label="Mobile Menu"
            onClick={() => {
              setShowMobileMenu((prev) => !prev);
              setShowSearch(false);
            }}
            className="transition hover:text-[#f7b51e]"
          >
            {showMobileMenu ? (
              <X size={30} strokeWidth={2.4} />
            ) : (
              <Menu size={32} strokeWidth={2.4} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Search */}
      <div
        className={`mx-auto w-full max-w-[1500px] overflow-hidden px-4 transition-all duration-500 ease-in-out sm:px-6 md:px-8 xl:hidden ${
          showSearch ? "max-h-[70px] pb-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <input
          type="text"
          placeholder="Search..."
          className="h-11 w-full rounded-full bg-white/95 px-5 font-manrope text-[15px] text-[#333] outline-none placeholder:text-[#8c8c8c]"
        />
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`mx-4 overflow-hidden rounded-b-2xl bg-[#071825]/95 backdrop-blur-md transition-all duration-500 ease-in-out sm:mx-6 md:mx-8 xl:hidden ${
          showMobileMenu ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-5 font-manrope text-[14px] font-semibold uppercase tracking-[0.04em] text-white sm:text-[15px]">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setShowMobileMenu(false)}
                className={`group relative border-b border-white/10 py-4 transition hover:text-[#f7b51e] ${
                  active ? "text-[#f7b51e]" : "text-white"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-2 left-0 h-0.5 bg-[#f5b82e] transition-all duration-300 ${
                    active ? "w-20" : "w-0 group-hover:w-20"
                  }`}
                />
              </Link>
            );
          })}

          <button className="mt-5 flex items-center gap-3 text-white transition hover:text-[#f7b51e]">
            <ShoppingCart size={22} />
            Cart
          </button>

          <button className="mt-5 flex items-center gap-3 text-white transition hover:text-[#f7b51e]">
            <UserRound size={22} />
            Account
          </button>
        </div>
      </div>
    </header>
  );
}