import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "23K+", label: "Instagram Followers", labelMr: "इंस्टाग्राम फॉलोअर्स" },
  { value: "20K+", label: "Facebook Likes", labelMr: "फेसबुक लाइक्स" },
  { value: "20+", label: "Brand Collabs", labelMr: "ब्रँड सहभागी" },
  { value: "2018", label: "Creating Since", labelMr: "पासून क्रिएट करतो" },
];

const brandLogos = [
  { name: "Hotel Kadam Wada", handle: "@hotel_kadam_wada" },
  { name: "Hotel Maharaja Palace", handle: "@hotelmaharajapalace" },
  { name: "Gujar Saraf", handle: "@gujar_saraf" },
  { name: "Skin Aesthetic Clinic", handle: "@skin_aaesthetic_clinic" },
  { name: "Kalyani's Euroclean", handle: "KALYANI'S Euroclean" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-maroon-500/5 via-transparent to-saffron-500/5" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-maroon-50 border border-maroon-200/50">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-maroon-700 marathi">
                  साताऱ्यातील क्रिएटिव्हिटी
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                <span className="marathi text-foreground">अस्सल</span>
                <br />
                <span className="marathi text-maroon-500">सातारकर</span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground/70 mt-2 block">
                  अस्सल क्रेयेटिव्हिटी
                </span>
              </h1>

              <p className="text-base sm:text-lg text-foreground/60 max-w-lg leading-relaxed">
                Satara&apos;s most trusted local voice —{" "}
                <strong className="text-foreground font-semibold">
                  23K+ followers
                </strong>{" "}
                who actually buy what he recommends. The face local brands call first.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-maroon-500 text-white font-semibold text-sm hover:bg-maroon-600 transition-all shadow-[var(--shadow-3)] hover:shadow-[var(--shadow-4)] hover:-translate-y-0.5"
                >
                  Start a Collaboration
                  <span className="marathi text-xs opacity-80 ml-1">
                    आमच्याशी संवाद साधा
                  </span>
                </Link>
                <Link
                  href="/reels"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-variant border border-outline text-foreground font-semibold text-sm hover:bg-surface-container transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Reels
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-in-up delay-200">
              <div className="relative">
                <div className="grain-overlay rounded-[28px] overflow-hidden shadow-[var(--shadow-4)] w-64 sm:w-72 md:w-80 aspect-[3/4]">
                  <Image
                    src="/images/hero-1.jpg"
                    alt="Karan Katte Patil — Satara creator"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
                  />
                </div>

                <div className="absolute -bottom-4 -left-6 bg-surface/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-[var(--shadow-3)] border border-outline/50 animate-fade-in-up delay-400">
                  <p className="text-xs text-foreground/60 marathi">टॉप चा विषय</p>
                  <p className="font-display font-bold text-maroon-500 text-sm">Top cha vishay</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-outline/50 bg-surface-variant/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className={`grain-overlay bg-surface rounded-2xl p-5 md:p-6 shadow-[var(--shadow-1)] border border-outline/40 text-center animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <p className="mono-stat text-3xl md:text-4xl font-bold text-maroon-500">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-foreground/60 mt-1 font-medium">
                  {stat.label}
                </p>
                <p className="text-xs text-foreground/40 mt-0.5 marathi">
                  {stat.labelMr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND LOGOS */}
      <section className="py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-foreground/40 font-semibold mb-8">
            Trusted by Satara&apos;s best
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {brandLogos.map((brand) => (
              <div
                key={brand.name}
                className="grain-overlay bg-surface rounded-xl px-5 py-3 shadow-[var(--shadow-1)] border border-outline/30 hover:border-maroon-300 hover:shadow-[var(--shadow-2)] transition-all"
              >
                <p className="text-sm font-semibold text-foreground/70 whitespace-nowrap">
                  {brand.name}
                </p>
                <p className="text-xs text-foreground/40 mt-0.5 mono-stat">
                  {brand.handle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP CHA VISHAY REEL STRIP */}
      <section className="pb-14 md:pb-20 bg-surface-variant/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                टॉप चा <span className="text-saffron-500">विषय</span>
              </h2>
              <p className="text-foreground/60 mt-1 text-sm">
                His signature series — the best of Satara, one reel at a time.
              </p>
            </div>
            <Link
              href="/reels"
              className="text-sm font-medium text-maroon-500 hover:text-maroon-600 transition-colors hidden sm:block"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="grain-overlay bg-surface rounded-2xl aspect-[9/16] md:aspect-[3/4] shadow-[var(--shadow-2)] border border-outline/40 relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-maroon-500/10 to-saffron-500/10 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-maroon-500/90 flex items-center justify-center text-white shadow-[var(--shadow-3)] group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-xs font-semibold">
                    {i === 1 && "चिकन मटण @hotel_kadam_wada"}
                    {i === 2 && "साताऱ्यातचा सर्वोत्तम पनीर"}
                    {i === 3 && "अस्सल सातारकर मोड"}
                    {i === 4 && "कदम वाड्याच पनीर ६५"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SLICE */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 text-center">
            What brands say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                quote:
                  "Karan&apos;s reel brought 4x more footfall to our restaurant that weekend. Satara audience trusts him like a friend recommending a spot.",
                name: "Hotel Kadam Wada",
                role: "Satara",
              },
              {
                quote:
                  "We saw a measurable spike in walk-ins after his feature. Marathi-speaking customers recognized him instantly from reels.",
                name: "Gujar Saraf",
                role: "Silver & Jewelry, Satara",
              },
              {
                quote:
                  "Not just another influencer posting for money. His content truly connects with Satara families. We get ongoing inquiries from his audience.",
                name: "Skin Aesthetic Clinic",
                role: "Satara",
              },
            ].map((t, i) => (
              <div
                key={t.name}
                className={`grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 animate-fade-in-up delay-${(i + 2) * 100}`}
              >
                <div className="relative z-10">
                  <svg className="w-6 h-6 text-saffron-500 mb-3" fill="currentColor" viewBox="0 0 24 24">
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

      {/* CTA BANNER */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grain-overlay bg-maroon-500 rounded-[28px] p-8 md:p-12 lg:p-16 text-center shadow-[var(--shadow-4)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-maroon-400/30 to-maroon-700/20 pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white">
                सातारक ब्रँड? चालू करूया काम.
              </h2>
              <p className="text-maroon-100 max-w-lg mx-auto text-sm sm:text-base">
                Got a brand or business in Satara? Let&apos;s make something that actually gets results. No templates, no outsourcing — just real local reach.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-maroon-500 font-bold text-sm hover:bg-maroon-50 transition-colors shadow-[var(--shadow-3)] mt-2"
              >
                Book a Collaboration →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
