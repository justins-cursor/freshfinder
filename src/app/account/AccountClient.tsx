"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StarRating } from "@/components/StarRating";

interface User {
  id: string;
  name: string;
  email: string;
}

interface Review {
  id: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  market: { name: string; slug: string };
}

export function AccountClient({
  user,
  reviews,
}: {
  user: User;
  reviews: Review[];
}) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to update profile");
      } else {
        setMessage("Profile updated successfully!");
        router.refresh();
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteReview(reviewId: string) {
    if (!confirm("Are you sure you want to delete this review?")) return;

    try {
      const res = await fetch(`/api/reviews/${reviewId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.refresh();
      }
    } catch {
      alert("Failed to delete review");
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1
        className="text-3xl font-bold text-charcoal mb-8"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        My Account
      </h1>

      <div className="space-y-8">
        {/* Profile Section */}
        <div className="bg-fog rounded-xl p-6 shadow-sm">
          <h2
            className="text-lg font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Profile
          </h2>

          <form onSubmit={handleSave} className="space-y-4 max-w-md">
            {message && (
              <div className="bg-avocado-light text-avocado text-sm p-3 rounded-lg">
                {message}
              </div>
            )}
            {error && (
              <div className="bg-tomato-light text-tomato text-sm p-3 rounded-lg">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-charcoal mb-1"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-charcoal mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean/30 focus:border-ocean bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="bg-ocean text-fog px-6 py-2.5 rounded-lg font-semibold hover:bg-ocean-dark transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        {/* Reviews Section */}
        <div className="bg-fog rounded-xl p-6 shadow-sm">
          <h2
            className="text-lg font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            My Reviews ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-charcoal-light">
                You haven&apos;t written any reviews yet.
              </p>
              <Link
                href="/markets"
                className="inline-flex items-center gap-2 text-ocean font-medium mt-3 hover:text-ocean-dark transition-colors"
              >
                Browse markets to get started
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border border-gray-100 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <Link
                        href={`/markets/${review.market.slug}`}
                        className="text-ocean font-medium text-sm hover:text-ocean-dark transition-colors"
                      >
                        {review.market.name}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={review.rating} size="sm" />
                        <span className="font-semibold text-sm text-charcoal">
                          {review.title}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      className="text-xs text-tomato hover:text-tomato/80 font-medium transition-colors"
                      title="Delete review"
                    >
                      Delete
                    </button>
                  </div>
                  <p className="text-sm text-charcoal-light mt-2 line-clamp-2">
                    {review.body}
                  </p>
                  <p className="text-xs text-charcoal-light mt-2">
                    {new Date(review.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
