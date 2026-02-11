"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { StarRating } from "@/components/StarRating";
import { CategoryBadge } from "@/components/CategoryBadge";
import { getAverageRating, DAY_NAMES, formatTime } from "@/lib/utils";

interface MarketHour {
  id: string;
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
}

interface Vendor {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  imageUrl: string | null;
  website: string | null;
}

interface Review {
  id: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  user: { id: string; name: string };
}

interface Market {
  id: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
  website: string | null;
  season: string;
  hours: MarketHour[];
  vendors: { id: string; vendor: Vendor }[];
  reviews: Review[];
}

type Tab = "overview" | "vendors" | "reviews";

export function MarketProfile({ market }: { market: Market }) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [vendorFilter, setVendorFilter] = useState<string>("");
  const { data: session } = useSession();
  const router = useRouter();

  const avg = getAverageRating(market.reviews);
  const categories = [
    ...new Set(market.vendors.map((v) => v.vendor.category)),
  ].sort();

  const filteredVendors = vendorFilter
    ? market.vendors.filter((v) => v.vendor.category === vendorFilter)
    : market.vendors;

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "vendors", label: "Vendors", count: market.vendors.length },
    { id: "reviews", label: "Reviews", count: market.reviews.length },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-ocean via-ocean-dark to-sea-glass relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <Link
            href="/markets"
            className="inline-flex items-center gap-1 text-fog/70 hover:text-fog transition-colors text-sm mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Markets
          </Link>
          <h1
            className="text-3xl md:text-4xl font-bold text-fog"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {market.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <span className="text-fog/80">{market.city}</span>
            <span className="text-fog/40">|</span>
            <span className="text-fog/80">{market.season}</span>
            {avg > 0 && (
              <>
                <span className="text-fog/40">|</span>
                <div className="flex items-center gap-2">
                  <StarRating rating={Math.round(avg)} size="sm" />
                  <span className="text-fog/80 text-sm">
                    {avg.toFixed(1)} ({market.reviews.length} reviews)
                  </span>
                </div>
              </>
            )}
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

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 border-b border-gray-200 -mt-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-ocean text-ocean"
                  : "border-transparent text-charcoal-light hover:text-charcoal hover:border-gray-300"
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-1.5 text-xs bg-gray-100 px-1.5 py-0.5 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="py-8">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Description */}
                <div className="bg-fog rounded-xl p-6 shadow-sm">
                  <h2
                    className="text-lg font-semibold text-charcoal mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    About This Market
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    {market.description}
                  </p>
                </div>

                {/* Hours */}
                <div className="bg-fog rounded-xl p-6 shadow-sm">
                  <h2
                    className="text-lg font-semibold text-charcoal mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Market Hours
                  </h2>
                  <div className="space-y-2">
                    {market.hours.map((hour) => {
                      const isToday = new Date().getDay() === hour.dayOfWeek;
                      return (
                        <div
                          key={hour.id}
                          className={`flex justify-between items-center py-2 px-3 rounded-lg ${
                            isToday ? "bg-avocado-light" : ""
                          }`}
                        >
                          <span
                            className={`font-medium ${
                              isToday ? "text-avocado" : "text-charcoal"
                            }`}
                          >
                            {DAY_NAMES[hour.dayOfWeek]}
                            {isToday && (
                              <span className="ml-2 text-xs bg-avocado text-fog px-2 py-0.5 rounded-full">
                                Today
                              </span>
                            )}
                          </span>
                          <span className="text-charcoal-light">
                            {formatTime(hour.openTime)} - {formatTime(hour.closeTime)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-sm text-charcoal-light mt-4">
                    Season: {market.season}
                  </p>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Location */}
                <div className="bg-fog rounded-xl p-6 shadow-sm">
                  <h2
                    className="text-lg font-semibold text-charcoal mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Location
                  </h2>
                  <p className="text-charcoal-light text-sm">{market.address}</p>
                  {market.latitude && market.longitude && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${market.latitude},${market.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ocean text-sm font-medium mt-3 hover:text-ocean-dark transition-colors"
                    >
                      Open in Google Maps
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* Website */}
                {market.website && (
                  <div className="bg-fog rounded-xl p-6 shadow-sm">
                    <h2
                      className="text-lg font-semibold text-charcoal mb-3"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Website
                    </h2>
                    <a
                      href={market.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ocean text-sm font-medium hover:text-ocean-dark transition-colors"
                    >
                      {market.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </a>
                  </div>
                )}

                {/* Quick Stats */}
                <div className="bg-fog rounded-xl p-6 shadow-sm">
                  <h2
                    className="text-lg font-semibold text-charcoal mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Quick Stats
                  </h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-charcoal-light text-sm">Vendors</span>
                      <span className="font-medium text-sm">{market.vendors.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-light text-sm">Reviews</span>
                      <span className="font-medium text-sm">{market.reviews.length}</span>
                    </div>
                    {avg > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-charcoal-light text-sm">Rating</span>
                        <div className="flex items-center gap-1">
                          <StarRating rating={Math.round(avg)} size="sm" />
                          <span className="font-medium text-sm">{avg.toFixed(1)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Vendors Tab */}
          {activeTab === "vendors" && (
            <div>
              {/* Category filter */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setVendorFilter("")}
                  className={`px-3 py-1.5 text-sm rounded-full font-medium transition-colors ${
                    !vendorFilter
                      ? "bg-ocean text-fog"
                      : "bg-gray-100 text-charcoal-light hover:bg-gray-200"
                  }`}
                >
                  All ({market.vendors.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setVendorFilter(vendorFilter === cat ? "" : cat)}
                    className={`px-3 py-1.5 text-sm rounded-full font-medium transition-colors ${
                      vendorFilter === cat
                        ? "bg-ocean text-fog"
                        : "bg-gray-100 text-charcoal-light hover:bg-gray-200"
                    }`}
                  >
                    {cat} ({market.vendors.filter((v) => v.vendor.category === cat).length})
                  </button>
                ))}
              </div>

              {/* Vendor grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredVendors.map(({ vendor }) => (
                  <Link
                    key={vendor.id}
                    href={`/vendors/${vendor.slug}`}
                    className="bg-fog rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3
                          className="font-semibold text-charcoal group-hover:text-ocean transition-colors"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {vendor.name}
                        </h3>
                        {vendor.description && (
                          <p className="text-sm text-charcoal-light mt-1 line-clamp-2">
                            {vendor.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="mt-3">
                      <CategoryBadge category={vendor.category} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div>
              <ReviewSection
                reviews={market.reviews}
                marketId={market.id}
                session={session}
                router={router}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewSection({
  reviews,
  marketId,
  session,
  router,
}: {
  reviews: Review[];
  marketId: string;
  session: ReturnType<typeof useSession>["data"];
  router: ReturnType<typeof useRouter>;
}) {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) {
      setError("Please select a rating");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ marketId, rating, title, body }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to submit review");
        setSubmitting(false);
        return;
      }

      setRating(0);
      setTitle("");
      setBody("");
      setShowForm(false);
      router.refresh();
    } catch {
      setError("Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* Write Review Button */}
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-lg font-semibold text-charcoal"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {reviews.length} Review{reviews.length !== 1 ? "s" : ""}
        </h2>
        {session ? (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-ocean text-fog px-4 py-2 rounded-lg text-sm font-medium hover:bg-ocean-dark transition-colors"
          >
            {showForm ? "Cancel" : "Write a Review"}
          </button>
        ) : (
          <Link
            href="/login"
            className="bg-ocean text-fog px-4 py-2 rounded-lg text-sm font-medium hover:bg-ocean-dark transition-colors"
          >
            Sign in to Review
          </Link>
        )}
      </div>

      {/* Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-fog rounded-xl p-6 shadow-sm mb-6 space-y-4"
        >
          {error && (
            <div className="bg-tomato-light text-tomato text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              Your Rating
            </label>
            <StarRating rating={rating} size="lg" interactive onChange={setRating} />
          </div>

          <div>
            <label
              htmlFor="review-title"
              className="block text-sm font-medium text-charcoal mb-1"
            >
              Title
            </label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Summarize your experience"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="review-body"
              className="block text-sm font-medium text-charcoal mb-1"
            >
              Your Review
            </label>
            <textarea
              id="review-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={4}
              placeholder="Tell others about your experience at this market..."
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-ocean text-fog px-6 py-2.5 rounded-lg font-semibold hover:bg-ocean-dark transition-colors disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="bg-fog rounded-xl p-8 text-center shadow-sm">
          <p className="text-charcoal-light">
            No reviews yet. Be the first to share your experience!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-fog rounded-xl p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <StarRating rating={review.rating} size="sm" />
                    <h3 className="font-semibold text-charcoal">
                      {review.title}
                    </h3>
                  </div>
                  <p className="text-sm text-charcoal-light mt-1">
                    by {review.user.name} ·{" "}
                    {new Date(review.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <p className="text-charcoal-light mt-3 leading-relaxed">
                {review.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
