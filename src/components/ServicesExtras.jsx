
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Wifi,
  Router,
  Building2,
  Headphones,
  ShieldCheck,
  ClipboardCheck,
  Network,
  SearchCheck,
  MessageSquare,
} from "lucide-react";

import { services, serviceFaqs } from "../data/services";

const iconMap = {
  wifi: Wifi,
  router: Router,
  building: Building2,
  headphones: Headphones,
};

export default function ServicesExtras() {
  const [category, setCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const categories = [
    "All",
    "Residential",
    "Wireless Networking",
    "Business & Enterprise",
    "Customer Assistance",
  ];

  const visibleServices =
    category === "All"
      ? services
      : services.filter((item) => item.category === category);

  return (
    <>
      {/* Service Listing */}
      <section
        id="our-services"
        className="section-space bg-[#f2f8fc]"
      >
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              OUR SERVICES
            </span>

            <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
              Everything you need to stay connected.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore residential, business and wireless
              connectivity solutions designed around
              different needs.
            </p>
          </div>

          {/* Category Filters */}
          <div
            className="mt-9 flex flex-wrap gap-2"
            aria-label="Filter services by category"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  category === item
                    ? "bg-[#082d50] text-white"
                    : "border border-[#dcecf5] bg-white text-slate-600 hover:bg-[#e5f3fc]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Service Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleServices.map((service) => {
              const Icon = iconMap[service.icon] || Wifi;

              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col rounded-[28px] border border-[#deebf5] bg-white p-7 shadow-[0_14px_40px_rgba(5,49,82,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                      <Icon size={31} />
                    </div>

                    <span className="rounded-full bg-[#f0f7fd] px-3 py-2 text-[10px] font-bold text-[#087db5]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-black text-navy">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.summary}
                  </p>

                  <div className="mt-6 flex-1 border-t border-slate-100 pt-6">
                    <ul className="space-y-3">
                      {service.features.slice(0, 3).map((feature) => (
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

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#082d50] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#075c92]"
                    >
                      View Details <ArrowRight size={16} />
                    </Link>

                    <Link
                      to={service.ctaLink}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#bddbea] px-5 py-3 text-sm font-bold text-[#075c92] transition hover:bg-[#eef8ff]"
                    >
                      Explore Solution
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Solutions */}
      <section className="section-space bg-white">
        <div className="container-page">
          <div className="text-center">
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              CONNECTIVITY MADE SIMPLE
            </span>

            <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
              Technology that fits your needs.
            </h2>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Network,
                title: "Flexible Solutions",
                text: "Explore connectivity options for different environments.",
              },
              {
                icon: ShieldCheck,
                title: "Clear Requirements",
                text: "Understand coverage, equipment and service terms before subscribing.",
              },
              {
                icon: SearchCheck,
                title: "Simple Discovery",
                text: "Find relevant services and request more information.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-3xl bg-[#f4f9fd] p-7"
              >
                <Icon size={29} className="text-[#087db5]" />

                <h3 className="mt-5 text-lg font-black text-navy">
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

      {/* Service Request Process */}
      <section className="section-space bg-[#edf7fd]">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              HOW IT WORKS
            </span>

            <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
              Your connection journey.
            </h2>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ClipboardCheck,
                number: "01",
                title: "Explore",
                text: "Browse services and identify your requirements.",
              },
              {
                icon: MessageSquare,
                number: "02",
                title: "Request",
                text: "Share your location and preferred connectivity solution.",
              },
              {
                icon: CheckCircle2,
                number: "03",
                title: "Confirm",
                text: "Review service feasibility, equipment and terms.",
              },
            ].map(({ icon: Icon, number, title, text }) => (
              <article
                key={title}
                className="relative rounded-3xl bg-white p-7 shadow-sm"
              >
                <span className="absolute right-6 top-5 text-3xl font-black text-[#d7eaf7]">
                  {number}
                </span>

                <Icon size={29} className="text-[#087db5]" />

                <h3 className="mt-6 text-xl font-black text-navy">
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

      {/* Service FAQs */}
      <section className="section-space bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              NEED HELP?
            </span>

            <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
              Frequently asked questions.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Find answers to common questions about
              connectivity and network services.
            </p>
          </div>

          <div className="space-y-3">
            {serviceFaqs.map((faq, index) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-[#dcecf5] bg-[#f7fbfe]"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`service-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-sm font-bold text-navy"
                  >
                    {faq.question}
                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {openFaq === index && (
                  <p
                    id={`service-faq-${index}`}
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

      {/* Final CTA */}
      <section className="bg-white pb-20">
        <div className="container-page">
          <div className="rounded-[30px] bg-[#082d50] px-7 py-12 text-white sm:px-12">
            <h2 className="max-w-2xl text-3xl font-black sm:text-4xl">
              Find the right solution for your space.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
              Explore your options and prepare a connectivity
              inquiry based on your requirements.
            </p>

            <Link to="/contact" className="btn-primary mt-7">
              Contact MetaLink <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
