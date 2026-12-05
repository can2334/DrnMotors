import { site } from "@/lib/site";

const digits = site.phone.replace(/\D/g, "").replace(/^0/, "");
const telHref = `tel:+90${digits}`;
const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Merhaba, bilgi almak istiyorum."
)}`;
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;
const appleMapsLink = `https://maps.apple.com/?daddr=${encodeURIComponent(site.address)}`;
const display = "font-[family-name:var(--font-display)]";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

const contactCards = [
  { href: telHref, icon: <PhoneIcon />, label: "Hemen ara", value: site.phone, external: false },
  { href: waLink, icon: <ChatIcon />, label: "Mesaj gönder", value: "WhatsApp ile yaz", external: true },
  { href: mapsLink, icon: <PinIcon />, label: "Dükkana gel", value: "Yol tarifi al", external: true },
];

export default function Home() {
  return (
    <div className="min-h-dvh bg-neutral-950 pb-20 text-white md:pb-0">
      {/* Üst menü */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/90 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className={`${display} text-2xl font-bold tracking-wide`}>
            DRN <span className="text-orange-500">MOTORS</span>
          </a>
          <nav className="hidden gap-8 text-sm text-neutral-300 md:flex">
            <a href="#hizmetler" className="hover:text-white">Hizmetler</a>
            <a href="#yorumlar" className="hover:text-white">Yorumlar</a>
            <a href="#iletisim" className="hover:text-white">İletişim</a>
          </nav>
          <a
            href={waLink}
            className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black hover:bg-orange-400 active:bg-orange-600"
          >
            WhatsApp
          </a>
        </div>
        {/* Sadece telefonda */}
        <nav className="flex gap-6 overflow-x-auto border-t border-white/10 px-4 py-3 text-sm text-neutral-300 md:hidden">
          <a href="#hizmetler" className="shrink-0">Hizmetler</a>
          <a href="#yorumlar" className="shrink-0">Yorumlar</a>
          <a href="#iletisim" className="shrink-0">İletişim</a>
        </nav>
      </header>

      <main>
        {/* Açılış */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 md:pb-28 md:pt-28">
          <p className="mb-4 text-sm text-neutral-400">Mamak, Ankara</p>
          <h1 className={`${display} max-w-4xl text-5xl font-bold leading-[0.95] sm:text-6xl md:text-8xl`}>
            Motosikletin için <span className="text-orange-500">güvenilir</span> adres.
          </h1>
          <p className="mt-6 max-w-xl text-base text-neutral-300 md:text-lg">
            Motor satışı, servis ve bakım, yedek parça. Hepsi tek yerde, {site.owner} güvencesiyle.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink}
              className="rounded-full bg-orange-500 px-6 py-3.5 text-center font-semibold text-black hover:bg-orange-400 active:bg-orange-600"
            >
              WhatsApp ile yaz
            </a>
            <a
              href={telHref}
              className="rounded-full border border-white/20 px-6 py-3.5 text-center font-semibold hover:bg-white/10 active:bg-white/20"
            >
              Hemen ara
            </a>
          </div>
        </section>

        {/* Hizmetler */}
        <section id="hizmetler" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className={`${display} mb-8 text-4xl font-bold md:text-5xl`}>Hizmetlerimiz</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {site.services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className={`${display} mb-2 text-2xl font-semibold text-orange-500`}>{s.title}</h3>
                <p className="text-neutral-300">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Google yorumları (sonra doldurulacak) */}
        <section id="yorumlar" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className={`${display} mb-8 text-4xl font-bold md:text-5xl`}>Müşteri yorumları</h2>
          <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-neutral-400">
            Google yorumları yakında burada olacak.
          </div>
        </section>

        {/* İletişim */}
        <section id="iletisim" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className={`${display} mb-8 text-4xl font-bold md:text-5xl`}>İletişim</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {contactCards.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-orange-500/60 hover:bg-white/10 active:bg-white/10"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-black">
                  {c.icon}
                </div>
                <p className="text-sm text-neutral-500">{c.label}</p>
                <p className="mt-1 text-lg font-semibold">{c.value}</p>
              </a>
            ))}
          </div>

          <div className="relative mt-6 overflow-hidden rounded-3xl border border-white/10">
            <iframe
              src={mapSrc}
              className="h-[360px] w-full border-0 grayscale invert-[0.9] contrast-[0.9] md:h-[440px]"
              loading="lazy"
              title="DRN MOTORS konum"
            />
            <div className="border-t border-white/10 bg-neutral-950/95 p-6 md:absolute md:bottom-6 md:left-6 md:max-w-sm md:rounded-2xl md:border">
              <p className={`${display} text-2xl font-bold`}>
                DRN <span className="text-orange-500">MOTORS</span>
              </p>
              <p className="mt-3 text-sm text-neutral-300">{site.address}</p>
              <div className="mt-4 flex items-start gap-2 text-sm text-neutral-400">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green-500" />
                <span>{site.hours}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-sm text-neutral-500">
        © 2026 {site.name}. Tüm hakları saklıdır.
      </footer>

      {/* Sadece telefonda görünen sabit alt çubuk */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-white/10 bg-neutral-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <a href={telHref} className="py-4 text-center text-sm font-semibold active:bg-white/10">
          Ara
        </a>
        <a href={waLink} className="bg-orange-500 py-4 text-center text-sm font-semibold text-black active:bg-orange-400">
          WhatsApp
        </a>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="py-4 text-center text-sm font-semibold active:bg-white/10"
        >
          Yol tarifi
        </a>
        <a
          href={appleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="py-4 text-center text-sm font-semibold active:bg-white/10"
        >
          Yol tarifi
        </a>
      </div>
    </div>
  );
}