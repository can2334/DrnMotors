"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { site } from "@/lib/site";

export default function Reviews() {
  // null = henüz karar verilmedi, true = yerel, false = yayın
  const [isLocal, setIsLocal] = useState<boolean | null>(null);

  useEffect(() => {
    const hostname = window.location.hostname;
    const localHost =
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.endsWith(".local");

    setIsLocal(process.env.NODE_ENV === "development" || localHost);
  }, []);

  const hasWidget = site.elfsightId && !site.elfsightId.includes("BURAYA");
  const hasPlace = site.placeId && !site.placeId.includes("BURAYA");

  if (isLocal === null) {
    return <div className="min-h-[300px]" aria-hidden="true" />;
  }

  if (!hasWidget || isLocal) {
    return (
      <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-neutral-400">
        {isLocal
          ? "Google yorumları yerel ortamda devre dışı bırakıldı."
          : "Google yorumları yakında burada olacak."}
      </div>
    );
  }

  return (
    <div>
      <div className="min-h-[300px] rounded-3xl border border-white/10 bg-white/5 p-2 md:p-4">
        <div className={site.elfsightId} data-elfsight-app-lazy />
      </div>
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />

      {hasPlace && (
        <div className="mt-8 text-center">
          <p className="mb-4 text-sm text-neutral-500">
            Siz de deneyiminizi paylaşabilirsiniz.
          </p>
          <a
            href={`https://search.google.com/local/writereview?placeid=${site.placeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-orange-500 px-6 py-3 font-semibold text-black hover:bg-orange-400 active:bg-orange-600"
          >
            Google&apos;da yorum yaz
          </a>
        </div>
      )}
    </div>
  );
}