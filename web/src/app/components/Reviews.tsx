"use client";

import { site } from "@/lib/site";

export default function Reviews() {
  const hasWidget = site.elfsightId && !site.elfsightId.includes("BURAYA");
  const hasPlace = site.placeId && !site.placeId.includes("BURAYA");

  if (!hasWidget) {
    return (
      <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-neutral-400">
        Google yorumları yakında burada olacak.
      </div>
    );
  }

  return (
    <div>
      <div className="elfsight-clip-box min-h-[300px] rounded-3xl border border-white/10 bg-white/5 p-2 md:p-4">
        <div className={site.elfsightId} data-elfsight-app-lazy />
      </div>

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