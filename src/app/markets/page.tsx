import { prisma } from "@/lib/prisma";
import { MarketGrid } from "./MarketGrid";

export const metadata = {
  title: "All Markets",
  description: "Browse all farmers' markets in Marin County. Filter by day, location, and season.",
};

async function getMarkets() {
  const markets = await prisma.market.findMany({
    include: {
      hours: true,
      reviews: true,
      vendors: {
        include: { vendor: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return markets;
}

export default async function MarketsPage() {
  const markets = await getMarkets();

  const cities = [...new Set(markets.map((m) => m.city))].sort();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1
          className="text-3xl md:text-4xl font-bold text-charcoal"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Marin County Farmers&apos; Markets
        </h1>
        <p className="text-charcoal-light mt-2">
          Discover {markets.length} farmers&apos; markets across Marin County
        </p>
      </div>

      <MarketGrid markets={JSON.parse(JSON.stringify(markets))} cities={cities} />
    </div>
  );
}
