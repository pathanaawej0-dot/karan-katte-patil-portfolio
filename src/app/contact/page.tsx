"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* PAGE HERO */}
      <section className="pt-10 md:pt-16 pb-8 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-maroon-500 font-semibold marathi mb-3">
              संपर्क साधा
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-foreground leading-tight">
              Let&apos;s <span className="text-maroon-500">collab</span>
            </h1>
            <p className="mt-4 text-foreground/60 leading-relaxed max-w-xl">
              Fill out the form below and Karan&apos;s team will reach out within 24 hours. No middlemen, no agency delays — direct conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* FORM */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="grain-overlay bg-surface rounded-2xl p-8 md:p-10 shadow-[var(--shadow-2)] border border-outline/40 text-center relative">
                  <div className="relative z-10 space-y-3">
                    <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                      <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground">संदेश पाठवला आहे!</h3>
                    <p className="text-sm text-foreground/60 max-w-sm mx-auto">
                      आम्ही साताऱ्यातल्या ब्रँडसाठी काम करतो. २४ तासांच्या आततरी संपर्क साधू या.
                    </p>
                    <p className="text-xs text-foreground/40">
                      We&apos;ll respond within 24 hours. Promise.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grain-overlay bg-surface rounded-2xl p-6 md:p-8 shadow-[var(--shadow-2)] border border-outline/40 space-y-5 relative">
                  <div className="relative z-10 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-medium text-foreground/70">
                          Full Name <span className="text-maroon-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="Your full name"
                          className="w-full bg-surface-variant border border-outline rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-maroon-500/30 focus:border-maroon-500 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="business" className="text-xs font-medium text-foreground/70">
                          Business / Brand Name <span className="text-maroon-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="business"
                          name="business"
                          required
                          placeholder="Your brand or business"
                          className="w-full bg-surface-variant border border-outline rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-maroon-500/30 focus:border-maroon-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-xs font-medium text-foreground/70">
                          Phone Number <span className="text-maroon-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          placeholder="+91 98765 43210"
                          className="w-full bg-surface-variant border border-outline rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-maroon-500/30 focus:border-maroon-500 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="instagram" className="text-xs font-medium text-foreground/70">
                          Instagram Handle{" "}
                          <span className="text-foreground/40">(optional)</span>
                        </label>
                        <input
                          type="text"
                          id="instagram"
                          name="instagram"
                          placeholder="@yourbrand"
                          className="w-full bg-surface-variant border border-outline rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-maroon-500/30 focus:border-maroon-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="idea" className="text-xs font-medium text-foreground/70">
                        Tell us about your collab idea <span className="text-maroon-500">*</span>
                      </label>
                      <textarea
                        id="idea"
                        name="idea"
                        required
                        rows={5}
                        placeholder="Brief description of what you have in mind — type of content, timeline, budget range..."
                        className="w-full bg-surface-variant border border-outline rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-maroon-500/30 focus:border-maroon-500 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-maroon-500 text-white font-semibold text-sm hover:bg-maroon-600 transition-all shadow-[var(--shadow-3)] hover:shadow-[var(--shadow-4)] hover:-translate-y-0.5"
                    >
                      Send Inquiry →
                    </button>

                    <p className="text-xs text-foreground/40">
                      By submitting, you agree to be contacted about brand collaboration opportunities.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* SIDEBAR */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 relative">
                <div className="relative z-10 space-y-4">
                  <div>
                    <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                      Direct contact
                    </h3>
                    <p className="text-xs text-foreground/50">
                      Skip the form — reach out directly on WhatsApp or Instagram.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/919689918686"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-colors"
                  >
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                      <p className="text-xs text-foreground/50">+91 96899 18686</p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/karan_kattepatil_777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-maroon-50 border border-maroon-200/50 hover:bg-maroon-100 transition-colors"
                  >
                    <svg className="w-5 h-5 text-maroon-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.227-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 3.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Instagram DM</p>
                      <p className="text-xs text-foreground/50">@karan_kattepatil_777</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* AVAILABILITY */}
              <div className="grain-overlay bg-surface rounded-2xl p-6 shadow-[var(--shadow-2)] border border-outline/40 relative">
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-sm font-semibold text-foreground">
                      Currently booking for June 2026
                    </p>
                  </div>
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    Slots are limited to ensure quality content for every partner. Book early to avoid waitlists.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-surface-variant border border-outline text-[10px] font-medium text-foreground/60">
                      3 slots left
                    </span>
                  </div>
                </div>
              </div>

              {/* WHATSAPP NUMBER NOTE */}
              <p className="text-[10px] text-foreground/35 leading-relaxed px-1">
                *WhatsApp number shown above is for demonstration purposes only. Karan&apos;s actual contact number will be added post deal confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
