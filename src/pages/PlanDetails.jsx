
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Gauge,
  Headphones,
  House,
  Router,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { plans } from "../data/site";

const questions = [
  {
    q: "Is the package available in my location?",
    a: "Availability depends on MetaLink's verified network coverage. Please submit a connection inquiry for confirmation.",
  },
  {
    q: "Are installation and router charges included?",
    a: "Installation fees, router specifications and additional charges have not yet been confirmed. Request a final quotation before subscribing.",
  },
  {
    q: "Can I change my package later?",
    a: "Upgrade and downgrade options depend on the ISP's approved billing and package policies.",
  },
  {
    q: "Are the displayed prices final?",
    a: "No. These are demonstration prices. Final tariffs, taxes and contract terms must be approved before launch.",
  },
];

export default function PlanDetails() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [openFaq, setOpenFaq] = useState(0);

  const plan = plans.find((item) => item.id === slug);
  const billing = params.get("billing") === "monthly"
    ? "monthly"
    : "yearly";

  if (!plan) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">
          Package not found
        </h1>
        <p className="mt-4 text-slate-600">
          The selected internet package is unavailable.
        </p>
        <Link to="/plans" className="btn-primary mt-7">
          View Internet Plans <ArrowRight size={17} />
        </Link>
      </section>
    );
  }

  const price = billing === "monthly"
    ? plan.monthly
    : plan.yearly;

  const contactUrl =
    `/contact?plan=${encodeURIComponent(plan.name)}`;

  return (
    <>
      {/* Compact Premium Banner */}
      <section className="metalink-inner-hero relative overflow-hidden bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page relative py-12 sm:py-16">
          <div className="absolute -right-20 -top-32 hidden h-96 w-96 rounded-full border border-white/15 lg:block" />

          <Link
            to="/plans"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} /> All Internet Plans
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-widest">
              Residential Fiber Internet
            </span>
            {plan.popular && (
              <span className="rounded-full bg-[#f5223d] px-4 py-2 text-[11px] font-bold">
                Popular Choice
              </span>
            )}
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            MetaLink {plan.name}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            {plan.tagline}
          </p>
        </div>
      </section>

      <section className="bg-[#f2f8fc] py-12 sm:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">

          {/* Main Content */}
          <div className="min-w-0 space-y-7">
            <article className="rounded-[26px] border border-slate-100 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
                    Package Overview
                  </span>
                  <h2 className="mt-3 text-2xl font-black text-navy">
                    Experience better connectivity.
                  </h2>
                </div>
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#eaf5fc] text-[#087db5]">
                  <Wifi size={35} />
                </div>
              </div>

              <p className="mt-6 text-sm leading-8 text-slate-600">
                {plan.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Gauge, label: "Plan Speed", value: `${plan.speed} Mbps` },
                  { icon: Wifi, label: "Connectivity", value: "Home Fiber" },
                  { icon: Router, label: "Wi-Fi Equipment", value: "Confirm options" },
                  { icon: Headphones, label: "Assistance", value: "Request support" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-2xl bg-[#f3f9fd] p-4"
                  >
                    <Icon size={22} className="shrink-0 text-[#087db5]" />
                    <div>
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="mt-1 text-sm font-black text-navy">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Features */}
            <article className="rounded-[26px] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-black text-navy">
                What's included?
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <span className="text-sm leading-7 text-slate-600">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Ideal For */}
            <article className="rounded-[26px] bg-white p-7 shadow-sm sm:p-9">
              <div className="flex items-center gap-3">
                <House size={25} className="text-[#087db5]" />
                <h2 className="text-2xl font-black text-navy">
                  Ideal for
                </h2>
              </div>

              <div className="mt-7 space-y-4">
                {plan.idealFor.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-[#f5faff] p-4 text-sm text-slate-700"
                  >
                    <BadgeCheck
                      size={19}
                      className="shrink-0 text-[#087db5]"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </article>

            {/* FAQs */}
            <article className="rounded-[26px] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-black text-navy">
                Frequently asked questions
              </h2>

              <div className="mt-7 divide-y divide-slate-100">
                {questions.map((faq, index) => (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      aria-expanded={openFaq === index}
                      aria-controls={`plan-faq-${index}`}
                      onClick={() =>
                        setOpenFaq(openFaq === index ? -1 : index)
                      }
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-navy"
                    >
                      {faq.q}
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform ${
                          openFaq === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openFaq === index && (
                      <p
                        id={`plan-faq-${index}`}
                        className="mt-4 text-sm leading-7 text-slate-600"
                      >
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Sticky Pricing Sidebar */}
          <aside className="rounded-[26px] border border-[#dcecf5] bg-white p-7 shadow-[0_20px_50px_rgba(5,49,82,.09)] lg:sticky lg:top-28">
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              Your Selected Plan
            </span>

            <h2 className="mt-3 text-2xl font-black text-navy">
              MetaLink {plan.name}
            </h2>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-5xl font-black text-navy">
                {plan.speed}
              </span>
              <span className="text-lg font-bold text-[#087db5]">
                Mbps
              </span>
            </div>

            <div className="mt-7 flex rounded-full bg-[#f0f7fc] p-1">
              {["monthly", "yearly"].map((period) => (
                <button
                  key={period}
                  type="button"
                  aria-pressed={billing === period}
                  onClick={() =>
                    setParams({ billing: period })
                  }
                  className={`flex-1 rounded-full px-3 py-3 text-xs font-bold capitalize transition ${
                    billing === period
                      ? "bg-[#075c92] text-white"
                      : "text-slate-600"
                  }`}
                >
                  {period === "yearly" ? "Annual" : "Monthly"}
                </button>
              ))}
            </div>

            <div className="mt-6 border-b border-slate-100 pb-6">
              <p className="text-xs text-slate-500">
                Illustrative package price
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-sm font-bold text-slate-500">
                  Rs.
                </span>
                <strong className="text-4xl font-black text-navy">
                  {Number(price).toLocaleString("en-IN")}
                </strong>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                per {billing === "yearly" ? "year" : "month"}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {[
                "Choose your preferred package",
                "Request connection availability",
                "Confirm installation and final pricing",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-xs leading-6 text-slate-600"
                >
                  <ShieldCheck
                    size={18}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  {item}
                </div>
              ))}
            </div>

            <Link
              to={contactUrl}
              className="btn-primary mt-8 flex w-full"
            >
              Get Connected <ArrowRight size={18} />
            </Link>

            <Link
              to="/plans"
              className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-[#087db5]"
            >
              Compare All Plans <ArrowRight size={16} />
            </Link>

            <p className="mt-6 text-xs leading-6 text-slate-500">
              Demo pricing only. Taxes, setup charges, service
              coverage and final terms must be confirmed.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
