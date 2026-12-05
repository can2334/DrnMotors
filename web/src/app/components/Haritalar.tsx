"use client";

import { useState } from "react";
import { MapPin, Navigation, Map, Satellite } from "lucide-react";
import { site } from "@/lib/site";

type GorunumTipi = "normal" | "uydu";

const KOORDINAT = {
  lat: 39.9024439,
  lng: 32.9260412,
};

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/DRN+MOTORS/@39.9024439,32.9260412,17z/data=!3m1!4b1!4m6!3m5!1s0x14d351b222ed1dd9:0x875ab0cb9a924f23!8m2!3d39.9024439!4d32.9260412!16s%2Fg%2F11nr7ypngz?hl=tr";

const EMBED_NORMAL =
  "https://www.google.com/maps?q=39.9024439,32.9260412(DRN+MOTORS)&hl=tr&z=17&output=embed";

const EMBED_UYDU =
  "https://www.google.com/maps?q=39.9024439,32.9260412(DRN+MOTORS)&hl=tr&t=k&z=17&output=embed";

const GORUNUM_SECENEKLERI: {
  tip: GorunumTipi;
  label: string;
  icon: typeof Map;
  url: string;
}[] = [
  { tip: "normal", label: "Harita", icon: Map, url: EMBED_NORMAL },
  { tip: "uydu", label: "Uydu", icon: Satellite, url: EMBED_UYDU },
];

export default function Haritalar() {
  const [aktifGorunum, setAktifGorunum] = useState<GorunumTipi>("normal");
  const [yukleniyor, setYukleniyor] = useState(false);

  const aktif =
    GORUNUM_SECENEKLERI.find((g) => g.tip === aktifGorunum) ??
    GORUNUM_SECENEKLERI[0];

  function gorunumDegistir(tip: GorunumTipi) {
    if (tip === aktifGorunum) return;
    setYukleniyor(true);
    setAktifGorunum(tip);
  }

  const filterStyle =
    aktifGorunum === "normal"
      ? "saturate(1.2) contrast(1.05)"
      : "saturate(1.1) brightness(1.05)";

  return (
    <div className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0D]">
      {/* Üst Bar */}
      <div className="absolute top-0 right-0 left-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-b from-black/85 via-black/45 to-transparent px-4 py-3 backdrop-blur-sm">
        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-black/75 px-3 py-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-red-500" />
          <span className="truncate text-xs font-bold text-white">
            DRN MOTORS — {site.address ?? "Mamak, Ankara"}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/75 p-1">
          {GORUNUM_SECENEKLERI.map(({ tip, label, icon: Icon }) => (
            <button
              key={tip}
              type="button"
              onClick={() => gorunumDegistir(tip)}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                aktifGorunum === tip
                  ? "bg-red-600 text-white"
                  : "text-neutral-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Harita Alanı */}
      <div className="relative h-[360px] w-full md:h-[440px]">
        {yukleniyor && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-red-500" />
          </div>
        )}
        <iframe
          key={aktifGorunum}
          src={aktif.url}
          className="block h-full w-full border-0"
          style={{ filter: filterStyle }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="DRN MOTORS konum"
          onLoad={() => setYukleniyor(false)}
        />
      </div>

      {/* Alt Bilgi ve Yol Tarifi Barı */}
      <div className="flex flex-col justify-between gap-3 border-t border-white/10 bg-neutral-950/95 px-4 py-3 sm:flex-row sm:items-center">
        <div className="text-xs text-neutral-400">
          {site.hours && (
            <span className="mr-3 text-neutral-300">{site.hours}</span>
          )}
          <span className="font-mono text-[11px] text-neutral-500">
            {KOORDINAT.lat.toFixed(5)}° K, {KOORDINAT.lng.toFixed(5)}° D
          </span>
        </div>

        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-red-700"
        >
          <Navigation className="h-3.5 w-3.5" />
          Yol Tarifi
        </a>
      </div>
    </div>
  );
}