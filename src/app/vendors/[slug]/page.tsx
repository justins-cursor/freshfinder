import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CategoryBadge } from "@/components/CategoryBadge";
import { StarRating } from "@/components/StarRating";
import { getAverageRating, DAY_NAMES, formatTime } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getVendor(slug: string) {
  const vendor = await prisma.vendor.findUnique({
    where: { slug },
    include: {
      markets: {
        include: {
          market: {
            include: {
              hours: true,
              reviews: true,
              vendors: true,
            },
          },
        },
      },
    },
  });

  return vendor;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vendor = await getVendor(slug);
  if (!vendor) return { title: "Vendor Not Found" };

  return {
    title: vendor.name,
    description: vendor.description || `${vendor.name} - ${vendor.category} vendor at Marin County farmers' markets`,
  };
}

export default async function VendorPage({ params }: Props) {
  const { slug } = await params;
  const vendor = await getVendor(slug);

  if (!vendor) {
    notFound();
  }

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-avocado to-sea-glass relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/markets"
            className="inline-flex items-center gap-1 text-fog/70 hover:text-fog transition-colors text-sm mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Markets
          </Link>
          <h1
            className="text-3xl md:text-4xl font-bold text-fog"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {vendor.name}
          </h1>
          <div className="mt-3">
            <span className="inline-block bg-fog/20 text-fog text-sm font-medium px-3 py-1 rounded-full">
              {vendor.category}
            </span>
          </div>
        </div>
        <svg
          viewBox="0 0 1440 40"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,15 C360,35 720,5 1080,20 C1260,28 1380,10 1440,15 L1440,40 L0,40 Z"
            className="fill-sand"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            {vendor.description && (
              <div className="bg-fog rounded-xl p-6 shadow-sm">
                <h2
                  className="text-lg font-semibold text-charcoal mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  About
                </h2>
                <p className="text-charcoal-light leading-relaxed">
                  {vendor.description}
                </p>
              </div>
            )}

            {/* Markets */}
            <div className="bg-fog rounded-xl p-6 shadow-sm">
              <h2
                className="text-lg font-semibold text-charcoal mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Find {vendor.name} at These Markets
              </h2>
              <div className="space-y-3">
                {vendor.markets.map(({ market }) => {
                  const avg = getAverageRating(market.reviews);
                  return (
                    <Link
                      key={market.id}
                      href={`/markets/${market.slug}`}
                      className="block p-4 rounded-lg border border-gray-100 hover:border-ocean/20 hover:bg-ocean-light/30 transition-all group"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3
                            className="font-semibold text-charcoal group-hover:text-ocean transition-colors"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {market.name}
                          </h3>
                          <p className="text-sm text-charcoal-light mt-1">
                            {market.city} · {market.season}
                          </p>
                        </div>
                        {avg > 0 && (
                          <div className="flex items-center gap-1">
                            <StarRating rating={Math.round(avg)} size="sm" />
                            <span className="text-xs text-charcoal-light">
                              {avg.toFixed(1)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {market.hours.map((h) => (
                          <span
                            key={h.id}
                            className="text-xs bg-ocean-light text-ocean px-2 py-0.5 rounded-full font-medium"
                          >
                            {DAY_NAMES[h.dayOfWeek]}s {formatTime(h.openTime)} - {formatTime(h.closeTime)}
                          </span>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info card */}
            <div className="bg-fog rounded-xl p-6 shadow-sm">
              <h2
                className="text-lg font-semibold text-charcoal mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Vendor Info
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-charcoal-light">Category</span>
                  <div className="mt-1">
                    <CategoryBadge category={vendor.category} />
                  </div>
                </div>
                <div>
                  <span className="text-sm text-charcoal-light">Markets</span>
                  <p className="font-medium text-sm mt-1">
                    {vendor.markets.length} market{vendor.markets.length !== 1 ? "s" : ""}
                  </p>
                </div>
                {vendor.website && (
                  <div>
                    <span className="text-sm text-charcoal-light">Website</span>
                    <p className="mt-1">
                      <a
                        href={vendor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ocean text-sm font-medium hover:text-ocean-dark transition-colors"
                      >
                        {vendor.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
