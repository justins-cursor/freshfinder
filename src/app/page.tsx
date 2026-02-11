import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StarRating } from "@/components/StarRating";
import { getAverageRating, DAY_NAMES, formatTime } from "@/lib/utils";

async function getHomeData() {
  const markets = await prisma.market.findMany({
    include: {
      hours: true,
      reviews: true,
      vendors: true,
    },
  });

  const totalVendors = await prisma.vendor.count();
  const totalReviews = await prisma.review.count();

  return { markets, totalVendors, totalReviews };
}

export default async function HomePage() {
  const { markets, totalVendors, totalReviews } = await getHomeData();

  const today = new Date().getDay();

  const marketsOpenToday = markets.filter((m) =>
    m.hours.some((h) => h.dayOfWeek === today)
  );

  // Featured: top-rated markets
  const featured = [...markets]
    .sort((a, b) => getAverageRating(b.reviews) - getAverageRating(a.reviews))
    .slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-ocean overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(126,200,181,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(245,183,49,0.2) 0%, transparent 50%), radial-gradient(circle at 60% 80%, rgba(107,143,60,0.2) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1
              className="text-4xl md:text-6xl font-bold text-fog mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Discover the Freshest
              <br />
              <span className="text-gold">Farmers&apos; Markets</span>
              <br />
              in Marin County
            </h1>
            <p className="text-lg md:text-xl text-fog/80 max-w-2xl mx-auto mb-8">
              From San Rafael to Sausalito, explore local markets, meet amazing
              vendors, and find the best produce in the Bay Area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/markets"
                className="inline-flex items-center justify-center px-8 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 transition-colors text-lg"
              >
                Explore Markets
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-3 bg-fog/10 text-fog border border-fog/30 font-semibold rounded-lg hover:bg-fog/20 transition-colors text-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        {/* Wave bottom */}
        <svg
          viewBox="0 0 1440 60"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,20 C240,50 480,0 720,25 C960,50 1200,10 1440,30 L1440,60 L0,60 Z"
            className="fill-sand"
          />
        </svg>
      </section>

      {/* Quick Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
          <div className="bg-fog rounded-xl p-4 md:p-6 text-center shadow-sm">
            <div
              className="text-2xl md:text-3xl font-bold text-ocean"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {markets.length}
            </div>
            <div className="text-sm text-charcoal-light mt-1">Markets</div>
          </div>
          <div className="bg-fog rounded-xl p-4 md:p-6 text-center shadow-sm">
            <div
              className="text-2xl md:text-3xl font-bold text-avocado"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {totalVendors}
            </div>
            <div className="text-sm text-charcoal-light mt-1">Vendors</div>
          </div>
          <div className="bg-fog rounded-xl p-4 md:p-6 text-center shadow-sm">
            <div
              className="text-2xl md:text-3xl font-bold text-gold"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {totalReviews}
            </div>
            <div className="text-sm text-charcoal-light mt-1">Reviews</div>
          </div>
        </div>
      </section>

      {/* Markets Open Today */}
      {marketsOpenToday.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-block w-3 h-3 bg-avocado rounded-full animate-pulse" />
            <h2
              className="text-2xl md:text-3xl font-bold text-charcoal"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Open Today
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketsOpenToday.map((market) => {
              const todayHours = market.hours.find(
                (h) => h.dayOfWeek === today
              )!;
              const avg = getAverageRating(market.reviews);
              return (
                <Link
                  key={market.id}
                  href={`/markets/${market.slug}`}
                  className="bg-fog rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3
                        className="font-semibold text-lg text-charcoal group-hover:text-ocean transition-colors"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {market.name}
                      </h3>
                      <p className="text-sm text-charcoal-light mt-1">
                        {market.city}
                      </p>
                    </div>
                    <span className="bg-avocado-light text-avocado text-xs font-semibold px-2 py-1 rounded-full">
                      Open
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-4 text-sm text-charcoal-light">
                    <span>
                      {formatTime(todayHours.openTime)} -{" "}
                      {formatTime(todayHours.closeTime)}
                    </span>
                  </div>
                  {avg > 0 && (
                    <div className="mt-3 flex items-center gap-2">
                      <StarRating rating={Math.round(avg)} size="sm" />
                      <span className="text-sm text-charcoal-light">
                        {avg.toFixed(1)} ({market.reviews.length})
                      </span>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Featured Markets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2
          className="text-2xl md:text-3xl font-bold text-charcoal mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Featured Markets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((market) => {
            const avg = getAverageRating(market.reviews);
            const nextDay = market.hours[0];
            return (
              <Link
                key={market.id}
                href={`/markets/${market.slug}`}
                className="bg-fog rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                {/* Gradient header instead of image */}
                <div className="h-32 bg-gradient-to-br from-ocean to-sea-glass relative">
                  <div className="absolute inset-0 flex items-end p-6">
                    <h3
                      className="font-bold text-xl text-fog"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {market.name}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-charcoal-light line-clamp-2">
                    {market.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {avg > 0 && (
                        <>
                          <StarRating rating={Math.round(avg)} size="sm" />
                          <span className="text-sm text-charcoal-light">
                            {avg.toFixed(1)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="text-sm text-charcoal-light">
                      {nextDay && (
                        <span>
                          {DAY_NAMES[nextDay.dayOfWeek]}s{" "}
                          {formatTime(nextDay.openTime)} -{" "}
                          {formatTime(nextDay.closeTime)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <span className="text-ocean font-medium">
                      {market.vendors.length} vendors
                    </span>
                    <span className="text-charcoal-light">·</span>
                    <span className="text-charcoal-light">{market.city}</span>
                    <span className="text-charcoal-light">·</span>
                    <span className="text-charcoal-light">{market.season}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/markets"
            className="inline-flex items-center gap-2 text-ocean font-semibold hover:text-ocean-dark transition-colors"
          >
            View all markets
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* All Markets Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-8">
        <h2
          className="text-2xl md:text-3xl font-bold text-charcoal mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          All Marin County Markets
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {markets.map((market) => {
            const avg = getAverageRating(market.reviews);
            const nextDay = market.hours[0];
            return (
              <Link
                key={market.id}
                href={`/markets/${market.slug}`}
                className="bg-fog rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group"
              >
                <h3
                  className="font-semibold text-charcoal group-hover:text-ocean transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {market.name}
                </h3>
                <p className="text-sm text-charcoal-light mt-1">{market.city}</p>
                <div className="mt-3 flex items-center gap-3 text-sm text-charcoal-light">
                  {nextDay && (
                    <span>
                      {DAY_NAMES[nextDay.dayOfWeek]}s {formatTime(nextDay.openTime)}
                    </span>
                  )}
                  <span>·</span>
                  <span>{market.season}</span>
                </div>
                {avg > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    <StarRating rating={Math.round(avg)} size="sm" />
                    <span className="text-xs text-charcoal-light">
                      ({market.reviews.length} reviews)
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
