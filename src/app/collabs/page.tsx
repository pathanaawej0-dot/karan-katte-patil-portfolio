import Link from "next/link";

const categories = ["All", "Food & Hospitality", "Retail & Jewelry", "Clinics & Services", "Other"];

const collabs = [
  {
    category: "Food & Hospitality",
    brand: "Hotel Kadam Wada",
    handle: "@hotel_kadam_wada",
    result: "4x footfall spike post reel",
    description: "Featured in 'Top cha vishay' chicken matan reel. Hotel posted a thank-you reel back — two-way amplification.",
    color: "maroon",
  },
  {
    category: "Food & Hospitality",
    brand: "Hotel Maharaja Palace",
    handle: "@hotelmaharajapalace",
    result: "High engagement on non-veg thali feature",
    description: "Promoted the non-veg thali in a reel tagged #hotelmaharajapalace. Strong view-through rate from Satara audience.",
    color: "saffron",
  },
  {
    category: "Retail & Jewelry",
    brand: "Gujar Saraf",
    handle: "@gujar_saraf",
    result: "Walk-in inquiries measurable post-campaign",
    description: "Promoted as 'pure silver, affordable pocket' with location tagged. Caption included direct contact numbers — measurable response.",
    color: "maroon",
  },
  {
    category: "Clinics & Services",
    brand: "Skin Aesthetic Clinic",
    handle: "@skin_aaesthetic_clinic",
    result: "Ongoing inquiry stream from reel views",
    description: "Promoted permanent hair removal services. Structured format with clinic address and contact number in Marathi.",
    color: "saffron",
  },
  {
    category: "Clinics & Services",
    brand: "Kalyani's Euroclean",
    handle: "Euroclean Drycleaning",
    result: "Brand awareness in premium service segment",
    description: "Featured premium dry-cleaning services at affordable prices. Customer-first style reel with order receipt visual.",
    color: "maroon",
  },
];

const asToldTo = [
  {
    quote: "Karan's reel brought 4x more footfall to our restaurant that weekend. Satara audience trusts him like a friend recommending a spot.",
    name: "Hotel Kadam Wada",
    role: "Satara",
  },
  {
    quote: "We saw a measurable spike in walk-ins after his feature. His Marathi-speaking audience recognized him instantly and came to check us out.",
    name: "Gujar Saraf",
    role: "Jewelry, Satara",
  },
  {
    quote: "Not just another influencer posting for money. His content truly connects with Satara families. We get ongoing inquiries from his audience.",
    name: "Skin Aesthetic Clinic",
    role: "Satara",
  },
];

export default function CollabsPage() {
  return (
    <div className="flex flex-col">
      {/* PAGE HERO */}
      <section className="pt-10 md:pt-16 pb-8 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-maroon-500 font-semibold marathi mb-3">
              ब्रँड सहभागी
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground leading-tight">
              Brands that <span className="text-maroon-500">trust him</span>
            </h1>
            <p className="mt-4 text-foreground/60 leading-relaxed max-w-xl">
              Real collaborations with real ROI. Every brand here got measurable results — footfall, inquiries, or engagement — from a single reel.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            {[
              { value: "20+", label: "Verified collabs" },
              { value: "12K+", label: "Avg reach per reel" },
              { value: "8.5%", label: "Avg engagement" },
            ].map((s) => (
              <div
                key={s.value}
                className="grain-overlay bg-surface-variant rounded-xl px-5 py-3 shadow-[var(--shadow-1)] border border-outline/40"
              >
                <p className="mono-stat text-xl font-bold text-maroon-500">{s.value}</p>
                <p className="text-xs text-foreground/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLAB GRID */}
      <section className="pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {collabs.map((collab, i) => (
              <div
                key={collab.brand}
                className={`grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 hover:border-maroon-300 hover:shadow-[var(--shadow-3)] transition-all group animate-fade-in-up delay-${Math.min((i + 1) * 100, 500)}`}
              >
                <div className="relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-foreground text-base leading-tight">
                        {collab.brand}
                      </p>
                      <p className="text-xs text-foreground/50 mono-stat mt-0.5">
                        {collab.handle}
                      </p>
                    </div>
                    <span
                      className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        collab.color === "maroon"
                          ? "bg-maroon-50 text-maroon-600 border border-maroon-200/50"
                          : "bg-saffron-50 text-saffron-600 border border-saffron-200/50"
                      }`}
                    >
                      {collab.category}
                    </span>
                  </div>

                  <div className="bg-surface-variant/60 rounded-xl px-3 py-2">
                    <p className="text-xs font-semibold text-maroon-500">
                      {collab.result}
                    </p>
                  </div>

                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {collab.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AS TOLD TO */}
      <section className="pb-14 md:pb-20 bg-surface-variant/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 text-center">
            As told to <span className="text-saffron-500">partners</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {asToldTo.map((t, i) => (
              <div
                key={t.name}
                className={`grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div className="relative z-10">
                  <svg className="w-6 h-6 text-maroon-400 mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                  </svg>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                    {t.quote}
                  </p>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-foreground/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grain-overlay bg-maroon-500 rounded-[28px] p-8 md:p-12 text-center shadow-[var(--shadow-4)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-maroon-400/30 to-maroon-700/20 pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Ready to be the next one?
              </h2>
              <p className="text-maroon-100 max-w-md mx-auto text-sm">
                Satara ka brand? Book a slot and let&apos;s create something that gets your business noticed by 23K+ local families.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-maroon-500 font-bold text-sm hover:bg-maroon-50 transition-colors shadow-[var(--shadow-3)] mt-2"
              >
                Start Your Collaboration →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
