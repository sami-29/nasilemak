"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight, MessageCircle } from "lucide-react";

const ORDER_CHANNELS = [
  {
    num: "01",
    tag: "In-Store",
    title: "Dine-In · Table QR",
    description:
      "Grab a table, scan the QR code, and your Ayam Goreng lands hot from the fryer in minutes.",
    cta: "Find Nearest Outlet",
    href: "#outlets",
    external: false,
  },
  {
    num: "02",
    tag: "Skip the Peak Queue",
    title: "Self-Pickup & Takeaway",
    description:
      "Order ahead for takeaway pickup at your nearest Klang Valley or Johor Bahru branch.",
    cta: "Pickup via Instagram",
    href: "https://www.instagram.com/nasilemakshop.my/",
    external: true,
  },
  {
    num: "03",
    tag: "Delivery",
    title: "GrabFood",
    description:
      "Rice, sambal, and crispy kerak packed separately so the chicken still crunches when it arrives.",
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

  const whatsappText = encodeURIComponent(
    `Hi Nasi Lemak Shop! Catering inquiry:\nType: ${inquiryType}\nName: ${formData.name}\nEmail: ${formData.email}\nPacks: ${formData.packs}\nNotes: ${formData.message || "-"}`
  );
  const whatsappUrl = `https://wa.me/60183992828?text=${whatsappText}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Order Hub — Clean 3-Column Architectural Grid */}
      <section
        id="order"
        className="border-t border-black/10 bg-[#F3ECE1]/60 py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-4 border-b border-black/12 pb-8 md:flex-row md:items-end"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8361E]">
                ORDER & PICK UP
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-none text-[#111110] sm:text-5xl">
                Three ways to eat.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#57534E]">
              Dine in with friends, pick up on your lunch break, or order to the
              office.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 divide-y divide-black/12 border-b border-black/12 md:grid-cols-3 md:divide-x md:divide-y-0">
            {ORDER_CHANNELS.map((channel, idx) => (
              <motion.div
                key={channel.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between py-9 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#B8361E]">{channel.num}</span>
                    <span className="text-[#57534E]">{channel.tag}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-[#111110]">
                    {channel.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                    {channel.description}
                  </p>
                </div>

                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer" : undefined}
                  className="mt-8 inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#111110] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#B8361E] hover:decoration-[#B8361E]"
                >
                  <span>{channel.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering & Events */}
      <section
        id="catering"
        className="border-t border-black/10 bg-[#FAF7F2] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8361E]">
                CATERING & BULK ORDERS
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-[#111110] sm:text-5xl">
                Feed the whole office or campus.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#57534E]">
                From 100-pack university pop-ups like <em>Manisnya Life Fest</em> to
                office lunches and family kenduris. Hot, JAKIM Halal-compliant
                packs delivered on time.
              </p>

              <div className="mt-8 space-y-4 border-t border-black/12 pt-6 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
                    Flagship Hotline (BU4)
                  </p>
                  <a
                    href="tel:+60183992828"
                    className="mt-1 inline-block font-mono text-base font-medium text-[#111110] hover:text-[#B8361E]"
                  >
                    +60 18-399 2828
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
                    Instagram & Partnerships
                  </p>
                  <a
                    href="https://www.instagram.com/nasilemakshop.my/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-medium text-[#111110] underline decoration-black/25 underline-offset-4 hover:text-[#B8361E]"
                  >
                    @nasilemakshop.my
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <div className="border-t border-black/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                {submitted ? (
                  <div className="py-10">
                    <CheckCircle2 className="h-10 w-10 text-[#2D4F3B]" />
                    <h3 className="mt-4 font-serif text-3xl text-[#111110]">
                      Terima kasih, {formData.name || "friend"}.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#57534E]">
                      Your <strong className="text-[#111110]">{inquiryType}</strong>{" "}
                      request ({formData.packs}) is ready. Send it straight to our
                      BU4 WhatsApp desk for the fastest reply.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2D4F3B] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#1E3B2B]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] underline underline-offset-4 hover:text-[#111110]"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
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
                            className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                              inquiryType === type
                                ? "bg-[#111110] text-[#FAF7F2]"
                                : "border border-black/15 text-[#57534E] hover:border-black/40 hover:text-[#111110]"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                          Your Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Aiman Hakim"
                          className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2.5 text-sm text-[#111110] placeholder:text-[#57534E]/50 focus:border-[#111110] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.my"
                          className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2.5 text-sm text-[#111110] placeholder:text-[#57534E]/50 focus:border-[#111110] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                          WhatsApp / Phone
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+60 12-345 6789"
                          className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2.5 text-sm text-[#111110] placeholder:text-[#57534E]/50 focus:border-[#111110] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                          Estimated Packs
                        </label>
                        <select
                          value={formData.packs}
                          onChange={(e) =>
                            setFormData({ ...formData, packs: e.target.value })
                          }
                          className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                        >
                          <option>30 – 50 packs</option>
                          <option>50 – 150 packs</option>
                          <option>150 – 500 packs</option>
                          <option>500+ packs / Full Event</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                        Event Date, Area & Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Date, Klang Valley or JB location, and dishes you'd like..."
                        className="mt-1.5 w-full border-b border-black/20 bg-transparent py-2.5 text-sm text-[#111110] placeholder:text-[#57534E]/50 focus:border-[#111110] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#B8361E] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#932814]"
                    >
                      Request Catering Quote
                      <ArrowUpRight className="h-4 w-4" />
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
