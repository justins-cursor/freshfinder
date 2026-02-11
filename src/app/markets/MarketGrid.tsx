"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { StarRating } from "@/components/StarRating";
import { getAverageRating, DAY_NAMES, DAY_NAMES_SHORT, formatTime } from "@/lib/utils";

interface MarketHour {
  id: string;
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
}

interface Review {
  id: string;
  rating: number;
}

interface MarketVendorWithVendor {
  id: string;
  vendor: {
    id: string;
    name: string;
    category: string;
  };
}

interface Market {
  id: string;
  name: string;
  slug: string;
  description: string;
  city: string;
  season: string;
  hours: MarketHour[];
  reviews: Review[];
  vendors: MarketVendorWithVendor[];
}

type SortOption = "name" | "rating" | "vendors";

export function MarketGrid({
  markets,
  cities,
}: {
  markets: Market[];
  cities: string[];
}) {
  const [search, setSearch] = useState("");
  const [dayFilter, setDayFilter] = useState<number | null>(null);
  const [cityFilter, setCityFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("name");

  const filtered = useMemo(() => {
    let result = markets;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      );
    }

    if (dayFilter !== null) {
      result = result.filter((m) =>
        m.hours.some((h) => h.dayOfWeek === dayFilter)
      );
    }

    if (cityFilter) {
      result = result.filter((m) => m.city === cityFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return getAverageRating(b.reviews) - getAverageRating(a.reviews);
        case "vendors":
          return b.vendors.length - a.vendors.length;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [markets, search, dayFilter, cityFilter, sortBy]);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filter Sidebar */}
      <div className="lg:w-64 shrink-0">
        <div className="bg-fog rounded-xl p-5 shadow-sm sticky top-20">
          <h2
            className="font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Filters
          </h2>

          {/* Search */}
          <div className="mb-5">
            <label className="text-sm font-medium text-charcoal-light block mb-1">
              Search
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Market name or city..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
            />
          </div>

          {/* Day filter */}
          <div className="mb-5">
            <label className="text-sm font-medium text-charcoal-light block mb-2">
              Day of Week
            </label>
            <div className="flex flex-wrap gap-1">
              {DAY_NAMES_SHORT.map((day, i) => (
                <button
                  key={i}
                  onClick={() => setDayFilter(dayFilter === i ? null : i)}
                  className={`px-2 py-1 text-xs rounded-md font-medium transition-colors ${
                    dayFilter === i
                      ? "bg-ocean text-fog"
                      : "bg-gray-100 text-charcoal-light hover:bg-gray-200"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* City filter */}
          <div className="mb-5">
            <label className="text-sm font-medium text-charcoal-light block mb-1">
              City
            </label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
            >
              <option value="">All cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="mb-4">
            <label className="text-sm font-medium text-charcoal-light block mb-1">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
            >
              <option value="name">Name</option>
              <option value="rating">Highest Rated</option>
              <option value="vendors">Most Vendors</option>
            </select>
          </div>

          {/* Reset */}
          {(search || dayFilter !== null || cityFilter || sortBy !== "name") && (
            <button
              onClick={() => {
                setSearch("");
                setDayFilter(null);
                setCityFilter("");
                setSortBy("name");
              }}
              className="text-sm text-tomato hover:text-tomato/80 font-medium transition-colors"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Market Grid */}
      <div className="flex-1">
        <div className="text-sm text-charcoal-light mb-4">
          {filtered.length} market{filtered.length !== 1 ? "s" : ""} found
        </div>

        {filtered.length === 0 ? (
          <div className="bg-fog rounded-xl p-12 text-center shadow-sm">
            <p className="text-charcoal-light text-lg">
              No markets match your filters.
            </p>
            <p className="text-charcoal-light text-sm mt-2">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((market) => {
              const avg = getAverageRating(market.reviews);
              return (
                <Link
                  key={market.id}
                  href={`/markets/${market.slug}`}
                  className="bg-fog rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                >
                  {/* Color header */}
                  <div className="h-28 bg-gradient-to-br from-ocean to-sea-glass relative">
                    <div className="absolute inset-0 flex items-end p-5">
                      <div>
                        <h3
                          className="font-bold text-lg text-fog"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {market.name}
                        </h3>
                        <p className="text-fog/80 text-sm">{market.city}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-charcoal-light line-clamp-2">
                      {market.description}
                    </p>

                    {/* Hours */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {market.hours.map((h) => (
                        <span
                          key={h.id}
                          className="inline-flex items-center gap-1 text-xs bg-ocean-light text-ocean px-2 py-1 rounded-full font-medium"
                        >
                          {DAY_NAMES[h.dayOfWeek]}s {formatTime(h.openTime)} -{" "}
                          {formatTime(h.closeTime)}
                        </span>
                      ))}
                    </div>

                    {/* Stats row */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {avg > 0 && (
                          <>
                            <StarRating rating={Math.round(avg)} size="sm" />
                            <span className="text-sm text-charcoal-light">
                              {avg.toFixed(1)} ({market.reviews.length})
                            </span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-charcoal-light">
                        <span>{market.vendors.length} vendors</span>
                        <span>·</span>
                        <span>{market.season}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
