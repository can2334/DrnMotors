"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Merhaba, bilgi almak istiyorum."
)}`;

const nav = [
  { id: "hizmetler", label: "Hizmetler" },
  { id: "yorumlar", label: "Yorumlar" },
  { id: "iletisim", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Kaydırınca header değişsin
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hangi bölümdeyiz
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Esc ile menüyü kapat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-30 pt-[env(safe-area-inset-top)] transition-all duration-300 motion-reduce:transition-none ${
        solid
          ? "border-b border-white/10 bg-neutral-950/85 shadow-lg shadow-black/30 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 motion-reduce:transition-none ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <a
          href="#"
          aria-label="DRN MOTORS ana sayfa"
          className="flex items-center transition-transform duration-300 hover:scale-105 motion-reduce:transition-none"
        >
          <Image
            src="/logo.png"
            alt="DRN MOTORS"
            width={180}
            height={48}
            priority
            className={`w-auto transition-all duration-300 motion-reduce:transition-none ${
              scrolled ? "h-9 md:h-10" : "h-11 md:h-14"
            }`}
          />
        </a>

        {/* Masaüstü menü */}
        <nav className="hidden gap-8 text-sm md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`group relative py-1 transition-colors ${
                active === n.id ? "text-orange-500" : "text-neutral-300 hover:text-white"
              }`}
            >
              {n.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange-500 transition-transform duration-300 motion-reduce:transition-none ${
                  active === n.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink}
            className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-lg hover:shadow-orange-500/30 active:translate-y-0 active:bg-orange-600 motion-reduce:transition-none"
          >
            WhatsApp
          </a>

          {/* Hamburger (telefon) */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="mobil-menu"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 active:bg-white/10 md:hidden"
          >
            <span
              className={`absolute h-0.5 w-5 rounded bg-white transition-all duration-300 motion-reduce:transition-none ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-white transition-all duration-300 motion-reduce:transition-none ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-white transition-all duration-300 motion-reduce:transition-none ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Telefon menüsü: yumuşakça açılır */}
      <div
        id="mobil-menu"
        className={`grid transition-all duration-300 motion-reduce:transition-none md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" {...(!open ? { inert: true } : {})}>
          <nav className="flex flex-col px-4 pb-4">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`border-t border-white/10 py-4 text-lg font-semibold ${
                  active === n.id ? "text-orange-500" : "text-white"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}