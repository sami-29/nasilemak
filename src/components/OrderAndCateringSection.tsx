"use client";

import React, { useState } from "react";
import { QrCode, ShoppingBag, Bike, CheckCircle2, ArrowUpRight, Send } from "lucide-react";

const ORDER_CHANNELS = [
  {
    icon: QrCode,
    tag: "In-Store",
    title: "Dine-In · Table QR",
    description:
      "Walk in, take a seat at our marble kopitiam tables, scan your table QR code, and your Ayam Goreng lands piping hot in minutes.",
    cta: "Find Nearest Outlet",
    href: "#outlets",
    external: false,
  },
  {
    icon: ShoppingBag,
    tag: "Beat the Peak Queue",
    title: "Self-Pickup & Takeaway",
    description:
      "Craving Nasi Lemak during the lunch rush? Order ahead for takeaway pickup at your preferred Klang Valley or JB branch.",
    cta: "Pickup via IG Highlights",
    href: "https://www.instagram.com/nasilemakshop.my/",
    external: true,
  },
  {
    icon: Bike,
    tag: "Straight to Your Door",
    title: "Delivery on GrabFood",
    description:
      "Fragrant santan rice, sambal, and crispy kerak packed separately so your fried chicken arrives crunchy at home or the office.",
    cta: "Order on GrabFood",
    href: "https://food.grab.com/my/en/",
    external: true,
  },
];

export function OrderAndCateringSection() {
  const [inquiryType, setInquiryType] = useState("Corporate / Office Lunch");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    packs: "50 – 150 packs",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Order Hub */}
      <section id="order" className="border-t hairline py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sambal">
                05 · Order & Pick Up
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.02] text-ink sm:text-5xl">
                Three effortless ways to{" "}
                <span className="italic">just eat lah.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-muted">
              Whether you’re dining in with friends, grabbing takeaway, or feeding the
              entire office.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ORDER_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.title}
                  className="flex flex-col justify-between rounded-3xl border hairline bg-santan-deep/55 p-7 transition-colors hover:border-ink/30"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-santan">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sambal">
                        {channel.tag}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-3xl text-ink">
                      {channel.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {channel.description}
                    </p>
                  </div>

                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noreferrer" : undefined}
                    className="mt-8 inline-flex items-center justify-between rounded-full border border-ink/20 bg-santan px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-all hover:border-ink hover:bg-ink hover:text-santan"
                  >
                    <span>{channel.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catering, Events & Partnerships */}
      <section
        id="catering"
        className="border-t hairline bg-santan-deep/60 py-20 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sambal">
                06 · Catering, Events & Inquiries
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-ink sm:text-5xl">
                Bring <span className="italic">nasi lemak shop.</span> to your next
                gathering.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                From 100-pack campus pop-ups like <em>Manisnya Life Fest</em> to
                corporate townhalls, weddings, and mall collaborations — our central
                kitchen delivers hot, JAKIM Halal-compliant packs right on schedule.
              </p>

              <div className="mt-8 space-y-4 border-t hairline pt-6 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Flagship Hotline (BU4)
                  </p>
                  <a
                    href="tel:+60183992828"
                    className="mt-1 inline-block font-mono text-base font-medium text-ink hover:text-sambal"
                  >
                    +60 18-399 2828
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Direct Social & Partnerships
                  </p>
                  <a
                    href="https://www.instagram.com/nasilemakshop.my/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-sambal"
                  >
                    @nasilemakshop.my on Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border hairline bg-santan p-7 shadow-xl shadow-ink/5 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-pandan" />
                    <h3 className="mt-5 font-serif text-3xl text-ink">
                      Terima kasih, {formData.name || "friend"}!
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                      Your <strong className="text-ink">{inquiryType}</strong> inquiry
                      ({formData.packs}) has been prepared for the{" "}
                      <em>nasi lemak shop.</em> events team. We’ll reach out shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 rounded-full border hairline px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-santan-deep"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        Inquiry Type
                      </label>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {[
                          "Corporate / Office Lunch",
                          "Event / Campus Pop-Up",
                          "Wedding / Kenduri",
                          "Brand Collab / Media",
                        ].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                              inquiryType === type
                                ? "bg-ink text-santan"
                                : "border hairline bg-santan-deep/40 text-ink-soft hover:border-ink/40"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                          Your Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="e.g. Aiman Hakim"
                          className="mt-2 w-full rounded-xl border hairline bg-santan-deep/30 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-santan focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.my"
                          className="mt-2 w-full rounded-xl border hairline bg-santan-deep/30 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-santan focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                          WhatsApp / Phone
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+60 12-345 6789"
                          className="mt-2 w-full rounded-xl border hairline bg-santan-deep/30 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-santan focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                          Estimated Packs
                        </label>
                        <select
                          value={formData.packs}
                          onChange={(e) =>
                            setFormData({ ...formData, packs: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border hairline bg-santan-deep/30 px-4 py-3 text-sm text-ink focus:border-ink focus:bg-santan focus:outline-none"
                        >
                          <option>30 – 50 packs</option>
                          <option>50 – 150 packs</option>
                          <option>150 – 500 packs</option>
                          <option>500+ packs / Full Event</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        Event Date, Location & Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell us your preferred date, Klang Valley / JB area, and menu preferences..."
                        className="mt-2 w-full rounded-xl border hairline bg-santan-deep/30 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-santan focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sambal px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-santan transition-colors hover:bg-sambal-dark sm:w-auto"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Request Catering Quote
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
