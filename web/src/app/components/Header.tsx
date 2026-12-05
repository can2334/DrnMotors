"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Merhaba, bilgi almak istiyorum."
)}`;
const telHref = `tel:+90${site.phone.replace(/\D/g, "").replace(/^0/, "")}`;
const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;

const display = "font-[family-name:var(--font-display)]";

const nav = [
  { id: "hizmetler", label: "Hizmetler" },
  { id: "yorumlar", label: "Yorumlar" },
  { id: "iletisim", label: "İletişim" },
];

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hover, setHover] = useState<number | null>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Sayfa açılınca header yukarıdan kayarak gelir
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Kaydırma: kapsül şekli + ilerleme çubuğu
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (y < 300) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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

  // Menü açıkken sayfa kaymasın, Esc ve geniş ekranda kapansın
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;
  const activeIndex = nav.findIndex((n) => n.id === active);
  const indicatorIndex = hover ?? activeIndex;

  return (
    <>
      {/* Header sabit olduğu için içerik altında kalmasın diye boşluk */}
      <div aria-hidden="true" className="h-20 md:h-24" />

      {/* Menü açılınca arkayı karart */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] md:px-4 md:pt-3">
        <div
          className={`relative mx-auto flex w-full flex-col border transition-all duration-500 ease-out motion-reduce:transition-none ${
            scrolled ? "max-w-4xl" : "max-w-6xl"
          } ${open ? "rounded-3xl" : "rounded-full"} ${
            solid
              ? "border-white/10 bg-neutral-950/75 shadow-xl shadow-black/40 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          } ${mounted ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}`}
        >
          <div
            className={`flex items-center justify-between gap-4 pl-5 pr-3 transition-all duration-500 motion-reduce:transition-none ${
              scrolled ? "py-2" : "py-3"
            }`}
          >
            {/* Logo */}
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
                className={`w-auto transition-all duration-500 motion-reduce:transition-none ${
                  scrolled ? "h-8 md:h-9" : "h-10 md:h-12"
                }`}
              />
            </a>

            {/* Masaüstü menü: kayan hap göstergesi */}
            <nav
              className="relative hidden items-center md:flex"
              onMouseLeave={() => setHover(null)}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 h-full w-24 rounded-full bg-orange-500/15 ring-1 ring-orange-500/30 transition-all duration-300 ease-out motion-reduce:transition-none ${
                  indicatorIndex >= 0 ? "opacity-100" : "opacity-0"
                }`}
                style={{ transform: `translateX(${Math.max(indicatorIndex, 0) * 100}%)` }}
              />
              {nav.map((n, i) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className={`relative z-10 w-24 py-2 text-center text-sm font-medium transition-colors duration-300 ${
                    indicatorIndex === i ? "text-orange-400" : "text-neutral-300"
                  }`}
                >
                  {n.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {/* WhatsApp: canlı nokta + parlama */}
              <a
                href={waLink}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/40 active:translate-y-0 active:bg-orange-600 motion-reduce:transition-none"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black/40 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-black/70" />
                </span>
                WhatsApp
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/40 transition-transform duration-700 group-hover:translate-x-[400%] motion-reduce:transition-none"
                />
              </a>

              {/* Hamburger (telefon) */}
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
                aria-expanded={open}
                aria-controls="mobil-menu"
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors active:bg-white/10 md:hidden"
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

          {/* Telefon menüsü: açılır, linkler sırayla gelir */}
          <div
            id="mobil-menu"
            className={`grid transition-all duration-500 ease-out motion-reduce:transition-none md:hidden ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden" {...(!open ? { inert: true } : {})}>
              <nav className="flex flex-col px-5 pb-5 pt-1">
                {nav.map((n, i) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    style={{ transitionDelay: open ? `${100 + i * 70}ms` : "0ms" }}
                    className={`${display} flex items-center justify-between border-t border-white/10 py-4 text-3xl font-bold transition-all duration-500 motion-reduce:transition-none ${
                      open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    } ${active === n.id ? "text-orange-500" : "text-white"}`}
                  >
                    {n.label}
                    <span aria-hidden="true" className="text-xl text-neutral-600">
                      ›
                    </span>
                  </a>
                ))}

                <div
                  style={{ transitionDelay: open ? `${100 + nav.length * 70}ms` : "0ms" }}
                  className={`mt-4 grid grid-cols-2 gap-3 transition-all duration-500 motion-reduce:transition-none ${
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <a
                    href={telHref}
                    className="rounded-full border border-white/15 py-3 text-center text-sm font-semibold active:bg-white/10"
                  >
                    Ara
                  </a>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 py-3 text-center text-sm font-semibold active:bg-white/10"
                  >
                    Yol tarifi
                  </a>
                </div>
              </nav>
            </div>
          </div>

          {/* Sayfa ilerleme çubuğu */}
          <span
            ref={bar}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-0.5 origin-left rounded-full bg-orange-500"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>
    </>
  );
}