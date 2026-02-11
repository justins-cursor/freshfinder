"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-fog shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🍊</span>
            <span
              className="text-xl font-bold text-ocean"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              FreshFinder
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/markets"
              className="text-charcoal hover:text-ocean transition-colors font-medium"
            >
              Markets
            </Link>
            <Link
              href="/about"
              className="text-charcoal hover:text-ocean transition-colors font-medium"
            >
              About
            </Link>
            {session ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/account"
                  className="text-charcoal hover:text-ocean transition-colors font-medium"
                >
                  My Account
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-ocean text-fog px-4 py-2 rounded-lg hover:bg-ocean-dark transition-colors font-medium text-sm"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-ocean text-fog px-4 py-2 rounded-lg hover:bg-ocean-dark transition-colors font-medium text-sm"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-charcoal"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/markets"
              className="block px-3 py-2 rounded-lg text-charcoal hover:bg-ocean-light transition-colors font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Markets
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 rounded-lg text-charcoal hover:bg-ocean-light transition-colors font-medium"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            {session ? (
              <>
                <Link
                  href="/account"
                  className="block px-3 py-2 rounded-lg text-charcoal hover:bg-ocean-light transition-colors font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  My Account
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-lg text-tomato hover:bg-tomato-light transition-colors font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="block px-3 py-2 rounded-lg bg-ocean text-fog text-center font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
