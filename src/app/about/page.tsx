import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about FreshFinder and our mission to connect Marin County with its local farmers' markets.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1
          className="text-3xl md:text-4xl font-bold text-charcoal"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          About FreshFinder
        </h1>
        <p className="text-charcoal-light mt-3 text-lg max-w-2xl mx-auto">
          Connecting Marin County with the people who grow, bake, and craft its food.
        </p>
      </div>

      <div className="space-y-8">
        {/* Mission */}
        <section className="bg-fog rounded-xl p-8 shadow-sm">
          <h2
            className="text-xl font-bold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Mission
          </h2>
          <p className="text-charcoal-light leading-relaxed">
            FreshFinder was created to celebrate and support the vibrant farmers&apos; market 
            community in Marin County. We believe that knowing where your food comes from 
            matters, and that local farmers&apos; markets are the beating heart of a healthy, 
            connected community.
          </p>
          <p className="text-charcoal-light leading-relaxed mt-4">
            Whether you&apos;re a longtime Marin resident who&apos;s been shopping at the Civic Center 
            market for decades, or a visitor looking to experience the best of Bay Area food 
            culture, FreshFinder helps you discover markets, learn about vendors, and share 
            your experiences with the community.
          </p>
        </section>

        {/* What We Offer */}
        <section className="bg-fog rounded-xl p-8 shadow-sm">
          <h2
            className="text-xl font-bold text-charcoal mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What You&apos;ll Find Here
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-ocean-light flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-ocean" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                  Market Profiles
                </h3>
                <p className="text-sm text-charcoal-light mt-1">
                  Detailed info on every market including hours, location, season, and directions.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-avocado-light flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-avocado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                  Vendor Directory
                </h3>
                <p className="text-sm text-charcoal-light mt-1">
                  Browse vendors by category and discover which markets they attend.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-gold-light flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                  Community Reviews
                </h3>
                <p className="text-sm text-charcoal-light mt-1">
                  Read honest reviews from fellow market-goers and share your own experiences.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-sea-glass-light flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-sea-glass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                  Real-time Hours
                </h3>
                <p className="text-sm text-charcoal-light mt-1">
                  See which markets are open today and plan your visits accordingly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Marin County */}
        <section className="bg-fog rounded-xl p-8 shadow-sm">
          <h2
            className="text-xl font-bold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Marin County?
          </h2>
          <p className="text-charcoal-light leading-relaxed">
            Marin County is a food lover&apos;s paradise. Nestled between the Pacific Ocean 
            and the San Francisco Bay, this stunning corner of Northern California is home 
            to some of the most dedicated organic farmers, artisan cheesemakers, ranchers, 
            and food artisans in the country.
          </p>
          <p className="text-charcoal-light leading-relaxed mt-4">
            From the rolling hills of Point Reyes where dairy cows graze on organic 
            pastures, to the sun-drenched farms of Bolinas growing heirloom vegetables, 
            Marin&apos;s food scene is rooted in the land. The county&apos;s farmers&apos; markets are 
            where this incredible bounty comes together, creating weekly celebrations of 
            local food and community.
          </p>
        </section>

        {/* Contact */}
        <section className="bg-gradient-to-br from-ocean to-sea-glass rounded-xl p-8 text-fog">
          <h2
            className="text-xl font-bold mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Get in Touch
          </h2>
          <p className="text-fog/90 leading-relaxed">
            Have a suggestion, correction, or just want to say hello? We&apos;d love to hear 
            from you. FreshFinder is a community project and we welcome feedback from 
            market-goers, vendors, and market organizers alike.
          </p>
          <p className="mt-4">
            <a
              href="mailto:hello@freshfinder.com"
              className="inline-flex items-center gap-2 bg-fog/20 hover:bg-fog/30 transition-colors px-4 py-2 rounded-lg text-sm font-medium"
            >
              hello@freshfinder.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
