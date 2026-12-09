
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Headphones,
  MapPin,
  Router,
  Wifi,
  Zap,
} from "lucide-react";
import { plans } from "../data/site";

const formatPrice = (value) =>
  Number(value).toLocaleString("en-IN");

const faqs = [
  {
    question: "How can I get a new connection?",
    answer:
      "Select your preferred internet package and send a connection inquiry. Network coverage, pricing and installation must be confirmed before the connection can proceed.",
  },
  {
    question: "Which package should I choose?",
    answer:
      "Consider the number of connected devices, streaming requirements, online meetings and your budget. The plans displayed here are illustrative.",
  },
  {
    question: "Are router and installation charges included?",
    answer:
      "Router options, setup charges, applicable taxes and installation fees must be confirmed with MetaLink before subscribing.",
  },
  {
    question: "Can I change my package later?",
    answer:
      "Plan changes will depend on MetaLink's approved billing, upgrade and downgrade policies.",
  },
];

export function ComparePlans() {
  const [billing, setBilling] = useState("yearly");

  const rows = [
    {
      label: "Internet Speed",
      render: (plan) => `${plan.speed} Mbps`,
    },
    {
      label: "Indicative Price",
      render: (plan) =>
        `Rs. ${formatPrice(
          billing === "yearly" ? plan.yearly : plan.monthly
        )} / ${billing === "yearly" ? "year" : "month"}`,
    },
    {
      label: "Package Highlights",
      render: (plan) => plan.features.join(", "),
    },
    {
      label: "Ideal For",
      render: (plan) => plan.idealFor?.join(", ") || "Home use",
    },
  ];

  return (
    <section
      id="compare-plans"
      className="section-space bg-white"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
              FIND YOUR PERFECT FIT
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              Compare Internet Plans
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Compare available demonstration packages side by side.
            </p>
          </div>

          <div className="flex w-fit rounded-full bg-[#edf6fc] p-1">
            {["monthly", "yearly"].map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => setBilling(period)}
                aria-pressed={billing === period}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  billing === period
                    ? "bg-[#075c92] text-white"
                    : "text-slate-600"
                }`}
              >
                {period === "yearly" ? "Annual" : "Monthly"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 overflow-x-auto rounded-[24px] border border-[#dcecf5] shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="bg-[#082d50] text-white">
              <tr>
                <th scope="col" className="w-[190px] p-5 text-sm">
                  Compare
                </th>
                {plans.map((plan) => (
                  <th
                    scope="col"
                    key={plan.id}
                    className="p-5"
                  >
                    <span className="text-xs text-sky-200">
                      MetaLink
                    </span>
                    <span className="mt-1 block text-lg font-black">
                      {plan.name}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-200">
                      {plan.speed} Mbps
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={row.label}
                  className={
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5faff]"
                  }
                >
                  <th
                    scope="row"
                    className="border-b border-slate-100 p-5 align-top text-sm font-bold text-navy"
                  >
                    {row.label}
                  </th>
                  {plans.map((plan) => (
                    <td
                      key={plan.id}
                      className="border-b border-slate-100 p-5 align-top text-sm leading-6 text-slate-600"
                    >
                      {row.render(plan)}
                    </td>
                  ))}
                </tr>
              ))}

              <tr className="bg-white">
                <th scope="row" className="p-5 text-sm font-bold text-navy">
                  Explore
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-5">
                    <Link
                      to={`/plans/${plan.id}?billing=${billing}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#087db5] hover:underline"
                    >
                      View Details <ArrowRight size={16} />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-6 text-slate-500">
          Prices, speeds, features and service conditions shown
          are examples. Actual commercial offers require approval.
        </p>
      </div>
    </section>
  );
}

export function InstallationProcess() {
  const steps = [
    {
      icon: Wifi,
      number: "01",
      title: "Choose Your Plan",
      description:
        "Explore residential packages and select one that fits your needs.",
    },
    {
      icon: MapPin,
      number: "02",
      title: "Request Coverage",
      description:
        "Provide your area so the ISP team can assess availability.",
    },
    {
      icon: ClipboardCheck,
      number: "03",
      title: "Confirm Details",
      description:
        "Review the final quotation, equipment and installation terms.",
    },
    {
      icon: Check,
      number: "04",
      title: "Get Connected",
      description:
        "Arrange installation after service availability is confirmed.",
    },
  ];

  return (
    <section className="section-space bg-[#edf7fd]">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
            SIMPLE CONNECTION PROCESS
          </span>
          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Getting connected is simple.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Four straightforward steps from choosing
            a package to arranging your connection.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, number, title, description }) => (
            <article
              key={number}
              className="relative rounded-[25px] border border-[#dcecf5] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="absolute right-6 top-5 text-3xl font-black text-[#e0eef8]">
                {number}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5ff] text-[#087db5]">
                <Icon size={26} />
              </div>

              <h3 className="mt-6 text-lg font-black text-navy">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/contact" className="btn-primary">
            Request a Connection <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RouterInfo() {
  return (
    <section className="section-space bg-white">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[30px] bg-gradient-to-br from-[#e9f7ff] to-[#a9d7f3] p-8">
          <div className="absolute h-64 w-64 rounded-full border border-white/80" />
          <div className="absolute h-44 w-44 rounded-full border border-white/80" />
          <div className="relative flex h-40 w-40 items-center justify-center rounded-[38px] bg-[#082d50] text-white shadow-2xl">
            <Router size={90} strokeWidth={1.5} />
          </div>
        </div>

        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
            SMART HOME WI-FI
          </span>
          <h2 className="mt-3 text-3xl font-black leading-tight text-navy sm:text-4xl">
            Make the most of your connection.
          </h2>
          <p className="mt-5 text-sm leading-8 text-slate-600">
            A suitable router and thoughtful Wi-Fi placement can
            improve your everyday network experience.
            Equipment options depend on the selected package.
          </p>

          <div className="mt-6 space-y-4">
            {[
              "Explore router and wireless coverage options",
              "Consider your home's size and device requirements",
              "Confirm equipment and installation details",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-sm text-slate-700"
              >
                <Zap
                  size={19}
                  className="mt-0.5 shrink-0 text-[#087db5]"
                />
                {item}
              </div>
            ))}
          </div>

          <Link to="/services#home-wifi" className="btn-primary mt-8">
            Explore Wi-Fi Solutions <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ResidentialFAQs() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-space bg-[#f4f9fd]">
      <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
            NEED HELP?
          </span>
          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Frequently asked questions.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Answers to some common questions about home internet.
          </p>

          <Link
            to="/support"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087db5] hover:underline"
          >
            Visit Help Center <ArrowRight size={17} />
          </Link>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <article
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[#dcecf5] bg-white"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`residential-faq-${index}`}
                  onClick={() =>
                    setOpen(open === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-navy sm:p-6"
                >
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className={`shrink-0 transition-transform ${
                      open === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>

              {open === index && (
                <p
                  id={`residential-faq-${index}`}
                  className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-6"
                >
                  {faq.answer}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
