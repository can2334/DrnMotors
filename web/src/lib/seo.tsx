import { site } from "@/lib/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://drn-motors.vercel.app";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["MotorcycleDealer", "AutoRepair"],
    name: site.name,
    url: siteUrl,
    telephone: `+${site.whatsapp}`,
    description:
      "Mamak/Ankara'da motosiklet servis, bakım ve yedek parça.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cengizhan, 863. Sk. 10-E",
      addressLocality: "Mamak",
      addressRegion: "Ankara",
      postalCode: "06620",
      addressCountry: "TR",
    },
    areaServed: "Ankara",
    founder: { "@type": "Person", name: site.owner },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}