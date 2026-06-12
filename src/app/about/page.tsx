import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* PAGE HERO */}
      <section className="pt-10 md:pt-16 pb-8 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-maroon-500 font-semibold marathi mb-3">
              माझी कहाणी
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground leading-tight">
              From Satara to <span className="text-maroon-500">23K+ screens</span>
            </h1>
          </div>
        </div>
      </section>

      {/* STORY — TWO COLUMN */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
            <div className="space-y-5 text-foreground/80 leading-relaxed">
              <p className="text-base sm:text-lg">
                <strong className="text-foreground font-semibold">
                  Karan Katte Patil
                </strong>{" "}
                is a Satara-born digital creator who turned a smartphone and a Satara market instinct into one of the most recognizable local voices in Maharashtra.
              </p>
              <p>
                Starting in February 2018 with a Facebook page labeled simply &ldquo;Digital creator,&rdquo; he began filming the small, specific, relatable moments that make Satara feel like home — local eateries, school and college nostalgia, neighborhood humor, and the kind of food content that makes you drop everything and drive to Kadam Wada.
              </p>
              <p>
                His signature series{" "}
                <strong className="text-maroon-500 font-semibold marathi">
                  &ldquo;Top cha vishay&rdquo;
                </strong>{" "}
                became a local meme and then a local institution. The phrase signals to any Satara audience member: the best of what this city has to offer, curated by someone who actually lives here.
              </p>
              <p>
                Today he operates across Instagram (23K+), Facebook (20K+), and YouTube, creating Marathi hyperlocal short-form content — food reviews, lifestyle moments, local business spotlights, and family-oriented devotional content. Brands don&apos;t just post with him. They book him because his audience doesn&apos;t scroll past his recommendations.
              </p>
            </div>

            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="grain-overlay rounded-[28px] overflow-hidden shadow-[var(--shadow-3)] border border-outline/40 aspect-[4/5] relative">
                <Image
                  src="/images/hero-2.jpg"
                  alt="Karan Katte Patil — Satara"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="grain-overlay bg-surface rounded-2xl p-5 shadow-[var(--shadow-2)] border border-outline/40 relative">
                <div className="relative z-10">
                  <p className="text-xs text-foreground/50 uppercase tracking-wider mb-1">
                    Signature phrase
                  </p>
                  <p className="font-display font-bold text-2xl text-maroon-500 marathi leading-tight">
                    &ldquo;अस्सल सातारकर&rdquo;
                  </p>
                  <p className="text-sm text-foreground/60 mt-1">
                    The tagline that started it all — authentic Satara, no filters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE PHRASE PHILOSOPHY */}
      <section className="pb-14 md:pb-20 bg-surface-variant/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
              What &ldquo;Top cha vishay&rdquo; <span className="text-saffron-500">really means</span>
            </h2>
            <p className="text-foreground/70 leading-relaxed">
              Like most great local brands,{" "}
              <strong className="marathi text-foreground font-semibold">
                &ldquo;Top cha vishay&rdquo;
              </strong>{" "}
              isn&apos;t a product or a service. It&apos;s a{" "}
              <em>trust signal</em>. When Karan uses the phrase, Satara audiences know two things instantly: first, he&apos;s recommending something worth their time and money. Second, he wouldn&apos;t attach his name to anything he wouldn&apos;t use himself. That&apos;s the brand equity he&apos;s spent years building — reel by reel, brand by brand, post by post.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              For a brand or business, partnering with him means attaching their name to that trust signal — and reaching the 23,000 Satara households that already respond to it.
            </p>
          </div>
        </div>
      </section>

      {/* AUDIENCE MAP */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 text-center">
            His <span className="text-maroon-500">audience</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
            {[
              { pct: "70%", label: "Satara City", labelMr: "सातारा शहर" },
              { pct: "20%", label: "Satara District", labelMr: "सातारा जिल्हा" },
              { pct: "10%", label: "Rest of Maharashtra", labelMr: "महाराष्ट्र Baki" },
            ].map((d, i) => (
              <div
                key={d.pct}
                className={`grain-overlay bg-surface rounded-2xl p-6 text-center shadow-[var(--shadow-2)] border border-outline/40 animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <p className="mono-stat text-4xl font-bold text-maroon-500">{d.pct}</p>
                <p className="text-sm font-medium text-foreground mt-1">{d.label}</p>
                <p className="text-xs text-foreground/50 mt-0.5 marathi">{d.labelMr}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-foreground/40 mt-5 max-w-md mx-auto">
            *Based on publicly available follower geography data. Exact breakdown available on request from Instagram/Facebook Insights.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="pb-14 md:pb-20 bg-surface-variant/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 text-center">
            What makes him <span className="text-saffron-500">different</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                title: "Satara-rooted",
                titleMr: "सातारकर",
                desc: "Not a Mumbai influencer parachuting in. He lives, eats, and shops in Satara. His recommendations come from genuine local life, not a paid itinerary.",
              },
              {
                title: "Family-friendly content",
                titleMr: "कुटुंबात्मक",
                desc: "His reel feed respects family values — no controversy, no divisive content. Brands trust that their logo appears next to content their customers are comfortable with.",
              },
              {
                title: "Transparent collabs",
                titleMr: "पारदर्शक",
                desc: "Every sponsored post is labelled honestly. His audience knows what's paid and what's genuine opinion — which is exactly why genuine opinions still land.",
              },
            ].map((v, i) => (
              <div
                key={v.title}
                className={`grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div className="relative z-10">
                  <p className="font-display font-bold text-xl text-foreground">{v.title}</p>
                  <p className="text-xs text-maroon-500 marathi mt-0.5 mb-3 font-medium">{v.titleMr}</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 text-center">
            Moments
          </h2>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="grain-overlay rounded-2xl overflow-hidden shadow-[var(--shadow-2)] border border-outline/40 aspect-[3/4] relative">
              <Image src="/images/hero-1.jpg" alt="Karan Katte Patil" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
            </div>
            <div className="grain-overlay rounded-2xl overflow-hidden shadow-[var(--shadow-2)] border border-outline/40 aspect-[3/4] relative">
              <Image src="/images/hero-2.jpg" alt="Karan Katte Patil — Satara" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
