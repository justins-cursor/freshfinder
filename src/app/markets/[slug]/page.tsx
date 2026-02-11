import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { MarketProfile } from "./MarketProfile";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getMarket(slug: string) {
  const market = await prisma.market.findUnique({
    where: { slug },
    include: {
      hours: { orderBy: { dayOfWeek: "asc" } },
      vendors: {
        include: { vendor: true },
      },
      reviews: {
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return market;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const market = await getMarket(slug);
  if (!market) return { title: "Market Not Found" };

  return {
    title: market.name,
    description: market.description.slice(0, 160),
    openGraph: {
      title: market.name,
      description: market.description.slice(0, 160),
      type: "website",
    },
  };
}

export default async function MarketPage({ params }: Props) {
  const { slug } = await params;
  const market = await getMarket(slug);

  if (!market) {
    notFound();
  }

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: market.name,
    description: market.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: market.address,
      addressLocality: market.city,
      addressRegion: "CA",
      addressCountry: "US",
    },
    ...(market.latitude &&
      market.longitude && {
        geo: {
          "@type": "GeoCoordinates",
          latitude: market.latitude,
          longitude: market.longitude,
        },
      }),
    ...(market.website && { url: market.website }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MarketProfile market={JSON.parse(JSON.stringify(market))} />
    </>
  );
}
