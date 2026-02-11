import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ocean text-fog mt-16">
      {/* Wave top */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 60"
          className="w-full -mb-1 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z"
            fill="currentColor"
            className="text-ocean"
          />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍊</span>
              <span
                className="text-xl font-bold"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                FreshFinder
              </span>
            </div>
            <p className="text-fog/80 text-sm leading-relaxed">
              Discover the freshest farmers&apos; markets in Marin County.
              Supporting local farmers and artisans since 2026.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3
              className="font-semibold mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-fog/80">
              <li>
                <Link href="/markets" className="hover:text-fog transition-colors">
                  All Markets
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-fog transition-colors">
                  About FreshFinder
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="font-semibold mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Marin County
            </h3>
            <p className="text-sm text-fog/80 leading-relaxed">
              From San Rafael to Sausalito, Point Reyes to Tiburon — Marin
              County is home to some of the finest farmers&apos; markets in the
              Bay Area.
            </p>
          </div>
        </div>

        <div className="border-t border-fog/20 mt-8 pt-8 text-center text-sm text-fog/60">
          <p>&copy; {new Date().getFullYear()} FreshFinder. Made with love in Marin County.</p>
        </div>
      </div>
    </footer>
  );
}
