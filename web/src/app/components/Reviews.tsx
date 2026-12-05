"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { site } from "@/lib/site";

const HIDDEN_PHRASES = [
  "free google reviews widget",
  "panel only seen by widget owner",
  "edit widget",
  "views",
  "share",
  "reviews widget",
];

function hideElfsightBadge(root: HTMLElement | null) {
  if (!root) return;

  const hideElement = (el: HTMLElement) => {
    el.style.setProperty("display", "none", "important");
    el.style.setProperty("visibility", "hidden", "important");
    el.style.setProperty("opacity", "0", "important");
    el.style.setProperty("pointer-events", "none", "important");
  };

  // 1. Elfsight bağlantıları
  root.querySelectorAll<HTMLAnchorElement>('a[href*="elfsight.com"]').forEach((link) => {
    const text = link.textContent?.toLowerCase().trim() ?? "";
    const href = link.href.toLowerCase();
    if (
      href.includes("google-reviews-widget") ||
      HIDDEN_PHRASES.some((phrase) => text.includes(phrase))
    ) {
      hideElement(link);
    }
  });

  // 2. "Panel only seen by widget owner", "Edit widget", "Views", "Share" vb. satırlar
  const candidates = root.querySelectorAll<HTMLElement>("div, span, button, a, p");
  candidates.forEach((el) => {
    // Ana yorum kartlarını/kapsayıcılarını gizlememek için kısa/yaprak metinleri hedefle
    const text = el.textContent?.toLowerCase().trim() ?? "";
    if (!text || text.length > 90) return;

    const matchesPhrase = HIDDEN_PHRASES.some((phrase) => text.includes(phrase));
    const isViewsPercent = /^views\s*\d+%$/i.test(text) || /^\d+%$/.test(text);

    if (matchesPhrase || isViewsPercent) {
      const row =
        el.closest<HTMLElement>('[class*="toolbar"], [class*="panel"], [class*="badge"], [class*="footer"]') ??
        el;
      hideElement(row);
    }
  });
}

export default function Reviews() {
  const containerRef = useRef<HTMLDivElement>(null);

  const hasWidget = site.elfsightId && !site.elfsightId.includes("BURAYA");
  const hasPlace = site.placeId && !site.placeId.includes("BURAYA");

  useEffect(() => {
    if (!hasWidget) return;

    const target = containerRef.current;
    hideElfsightBadge(target);

    const observer = new MutationObserver(() => {
      hideElfsightBadge(target);
    });

    if (target) {
      observer.observe(target, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, [hasWidget]);

  if (!hasWidget) {
    return (
      <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-neutral-400">
        Google yorumları yakında burada olacak.
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <div className="min-h-[300px] rounded-3xl border border-white/10 bg-white/5 p-2 md:p-4">
        <div className={site.elfsightId} data-elfsight-app-lazy />
      </div>
      <Script
        src="https://elfsightcdn.com/platform.js"
        strategy="lazyOnload"
        onLoad={() => hideElfsightBadge(containerRef.current)}
      />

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