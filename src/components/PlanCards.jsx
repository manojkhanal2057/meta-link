
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Wifi,
  Sparkles,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { plans } from "../data/site";
import SectionHeading from "./SectionHeading";

const formatPrice = (price) =>
  Number(price).toLocaleString("en-IN");

export default function PlanCards({ full = false }) {
  const [billing, setBilling] = useState("yearly");

  return (
    <section
      id="plans"
      className="section-space bg-[#edf7fd]"
    >
      <div className="container-page">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <SectionHeading
            eyebrow="METALINK FIBER INTERNET"
            title="Internet made for your lifestyle."
            description="Choose the speed that fits your home, work and entertainment needs."
          />

          {/* Billing Toggle */}
          <div className="inline-flex w-fit rounded-full border border-slate-200 bg-white p-1.5 shadow-sm">
            {[
              { key: "monthly", label: "Monthly" },
              { key: "yearly", label: "Annual" },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={billing === option.key}
                onClick={() => setBilling(option.key)}
                className={`rounded-full px-6 py-3 text-xs font-extrabold transition ${
                  billing === option.key
                    ? "bg-[#075c92] text-white shadow-sm"
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {plans.map((plan) => {
            const price =
              billing === "yearly"
                ? plan.yearly
                : plan.monthly;

            return (
              <article
                key={plan.id}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white p-7 shadow-[0_15px_45px_rgba(5,49,82,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(5,49,82,0.12)] sm:p-8 ${
                  plan.popular
                    ? "border-[#0785c6] ring-1 ring-[#0785c6]"
                    : "border-[#dcecf5]"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#f5223d] px-5 py-3 text-[10px] font-black uppercase tracking-wider text-white">
                    Most Popular
                  </div>
                )}

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5ff] text-[#087db5]">
                  <Wifi size={28} />
                </div>

                <span className="text-xs font-black uppercase tracking-[.15em] text-[#0785c6]">
                  Residential Fiber
                </span>

                <h3 className="mt-3 text-2xl font-black text-navy">
                  MetaLink {plan.name}
                </h3>

                <p className="mt-2 min-h-[42px] text-sm leading-6 text-slate-500">
                  {plan.summary}
                </p>

                {/* Speed */}
                <div className="mt-7 flex items-baseline gap-2">
                  <span className="text-[62px] font-black leading-none tracking-[-.08em] text-[#082d50]">
                    {plan.speed}
                  </span>
                  <span className="text-xl font-black text-[#087db5]">
                    Mbps
                  </span>
                </div>

                {/* Price */}
                <div className="mt-7 rounded-2xl bg-[#f0f8fd] p-5">
                  <p className="text-xs font-bold text-slate-500">
                    Indicative {billing} price
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-bold text-slate-600">
                      Rs.
                    </span>
                    <strong className="text-3xl font-black tracking-tight text-navy">
                      {formatPrice(price)}
                    </strong>
                    <span className="text-xs text-slate-500">
                      / {billing === "yearly" ? "year" : "month"}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="mt-7 flex-1">
                  <p className="mb-4 text-sm font-black text-navy">
                    Package Highlights
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check size={13} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Buttons */}
                <div className="mt-8 grid gap-3">
                  <Link
                    to={`/plans/${plan.id}?billing=${billing}`}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold transition ${
                      plan.popular
                        ? "bg-[#f5223d] text-white hover:bg-red-700"
                        : "bg-[#082d50] text-white hover:bg-[#164b75]"
                    }`}
                  >
                    View Plan Details
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    to={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#bfdbe9] bg-white px-5 py-3 text-sm font-extrabold text-[#075c92] transition hover:bg-[#edf8ff]"
                  >
                    Get Connected
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-10 grid gap-4 rounded-3xl border border-[#dcecf5] bg-white p-6 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Flexible Plans",
              text: "Options for different household needs",
            },
            {
              icon: ShieldCheck,
              title: "Clear Information",
              text: "Confirm terms before subscribing",
            },
            {
              icon: Sparkles,
              title: "Easy Inquiries",
              text: "Simple connection request experience",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf5fc] text-[#087db5]">
                <Icon size={23} />
              </div>

              <div>
                <h4 className="text-sm font-black text-navy">
                  {title}
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 text-center text-xs leading-6 text-slate-500">
          * Demonstration prices and features only.
          Final packages, taxes, router charges,
          installation fees and availability require
          confirmation before launch.
        </p>

        {!full && (
          <div className="mt-7 text-center">
            <Link
              to="/plans"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#087db5] hover:underline"
            >
              Explore All Internet Plans
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
