
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Headphones,
  MapPin,
  Network,
  Router,
  ShieldCheck,
  Wifi,
} from "lucide-react";

import {
  businessSolutions,
  businessFaqs,
} from "../data/business";

const icons = {
  wifi: Wifi,
  network: Network,
  router: Router,
};

export function BusinessSolutions() {
  return (
    <section id="solutions" className="section-space bg-[#f2f8fc]">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
            OUR BUSINESS SOLUTIONS
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">
            Connectivity built around your business.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Explore business connectivity concepts for workplaces
            of different sizes and requirements.
          </p>
        </div>

        <div className="mt-11 grid gap-6 lg:grid-cols-3">
          {businessSolutions.map((solution) => {
            const Icon = icons[solution.icon] || Wifi;

            return (
              <article
                key={solution.id}
                className="group flex h-full flex-col rounded-[28px] border border-[#dcecf5] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                  <Icon size={31} />
                </div>

                <span className="mt-7 text-[11px] font-black uppercase tracking-widest text-[#087db5]">
                  {solution.category}
                </span>

                <h3 className="mt-3 text-2xl font-black text-navy">
                  {solution.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {solution.summary}
                </p>

                <div className="mt-7 flex-1 border-t border-slate-100 pt-6">
                  <p className="mb-4 text-sm font-black text-navy">
                    Key Highlights
                  </p>

                  <ul className="space-y-4">
                    {solution.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0 text-emerald-600"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/business/${solution.id}`}
                  className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#082d50] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#075c92]"
                >
                  View Details <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BusinessComparison() {
  return (
    <section className="section-space bg-white">
      <div className="container-page">
        <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
          FIND YOUR SOLUTION
        </span>

        <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
          Compare Business Solutions
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Understand the intended use of each solution before
          requesting a tailored consultation.
        </p>

        <div className="mt-9 overflow-x-auto rounded-[24px] border border-[#dcecf5]">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-[#082d50] text-white">
              <tr>
                <th scope="col" className="p-5 text-sm">Solution</th>
                <th scope="col" className="p-5 text-sm">Best Suited For</th>
                <th scope="col" className="p-5 text-sm">Explore</th>
              </tr>
            </thead>

            <tbody>
              {businessSolutions.map((solution, index) => (
                <tr
                  key={solution.id}
                  className={index % 2 ? "bg-[#f3f9fd]" : "bg-white"}
                >
                  <th
                    scope="row"
                    className="border-b border-slate-100 p-5 text-sm font-bold text-navy"
                  >
                    {solution.name}
                  </th>

                  <td className="border-b border-slate-100 p-5 text-sm text-slate-600">
                    {solution.idealFor}
                  </td>

                  <td className="border-b border-slate-100 p-5">
                    <Link
                      to={`/business/${solution.id}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#087db5] hover:underline"
                    >
                      View Details <ArrowRight size={16} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function BusinessBenefits() {
  const benefits = [
    {
      icon: Network,
      title: "Tailored Connectivity",
      text: "Discuss connectivity options based on the way your business operates.",
    },
    {
      icon: ShieldCheck,
      title: "Network Planning",
      text: "Explore network design, configuration and security requirements.",
    },
    {
      icon: Headphones,
      title: "Support Consultation",
      text: "Define technical assistance and service expectations before ordering.",
    },
    {
      icon: Building2,
      title: "Business Focus",
      text: "Find options for offices, institutions and multi-user environments.",
    },
  ];

  return (
    <section className="section-space bg-[#edf7fd]">
      <div className="container-page">
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
            WHY METALINK
          </span>

          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            A connectivity partner for your ambitions.
          </h2>
        </div>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-3xl border border-[#dcecf5] bg-white p-7 shadow-sm"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                <Icon size={27} />
              </div>

              <h3 className="mt-6 text-lg font-black text-navy">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessProcess() {
  const steps = [
    {
      icon: ClipboardList,
      title: "Share Requirements",
      text: "Describe your business location, users and network requirements.",
    },
    {
      icon: MapPin,
      title: "Feasibility Review",
      text: "Confirm whether the requested connectivity is technically available.",
    },
    {
      icon: Network,
      title: "Solution Proposal",
      text: "Review suitable options, equipment and commercial terms.",
    },
    {
      icon: CheckCircle2,
      title: "Plan Deployment",
      text: "Arrange the next steps after accepting a verified proposal.",
    },
  ];

  return (
    <section className="section-space bg-white">
      <div className="container-page">
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
            HOW IT WORKS
          </span>
          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            From requirements to connectivity.
          </h2>
        </div>

        <div className="mt-11 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="relative rounded-3xl border border-[#dcecf5] bg-[#f6fbff] p-7"
            >
              <span className="absolute right-6 top-5 text-3xl font-black text-[#d7eaf7]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <Icon size={29} className="text-[#087db5]" />

              <h3 className="mt-7 text-lg font-black text-navy">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessFAQs() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-space bg-[#f2f8fc]">
      <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
            BUSINESS SUPPORT
          </span>

          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Common business questions.
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Find answers about business connectivity, custom
            quotations and network planning.
          </p>
        </div>

        <div className="space-y-3">
          {businessFaqs.map((faq, index) => (
            <article
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[#dcecf5] bg-white"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`business-faq-${index}`}
                  onClick={() => setOpen(open === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left text-sm font-bold text-navy"
                >
                  {faq.question}

                  <ChevronDown
                    size={19}
                    className={`shrink-0 transition ${
                      open === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>

              {open === index && (
                <p
                  id={`business-faq-${index}`}
                  className="px-6 pb-6 text-sm leading-7 text-slate-600"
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

export function BusinessCTA() {
  return (
    <section className="bg-white py-16">
      <div className="container-page">
        <div className="rounded-[30px] bg-[#082d50] px-7 py-12 text-white sm:px-12 lg:px-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-sky-300">
                LET'S CONNECT YOUR BUSINESS
              </span>

              <h2 className="mt-4 max-w-2xl text-3xl font-black sm:text-4xl">
                Let's discuss your connectivity needs.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
                Share your requirements and prepare a request for
                a customized business connectivity proposal.
              </p>
            </div>

            <Link
              to="/contact?plan=Business"
              className="btn-primary w-fit"
            >
              Request a Quotation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
