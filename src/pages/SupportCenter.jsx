
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Gauge,
  Headphones,
  MapPin,
  Router,
  Search,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { supportGuides, supportFaqs } from "../data/support";

const icons = {
  "wifi-off": WifiOff,
  gauge: Gauge,
  router: Router,
  "shield-check": ShieldCheck,
};

export default function SupportCenter() {
  const [search, setSearch] = useState("");
  const [activeGuide, setActiveGuide] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const query = search.trim().toLowerCase();

  const guides = supportGuides.filter((guide) =>
    [guide.title, guide.category, guide.description]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );

  const faqs = supportFaqs.filter((faq) =>
    [faq.question, faq.answer]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );

  return (
    <>
      {/* Support Banner */}
      <section className="metalink-inner-hero bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page py-14 sm:py-16">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-200">
            <Headphones size={17} />
            METALINK HELP CENTER
          </span>

          <h1 className="mt-5 text-3xl font-black sm:text-5xl">
            How can we help you?
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">
            Find helpful internet guides, troubleshooting
            tips and answers to common questions.
          </p>

          <div className="relative mt-8 max-w-xl">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              aria-label="Search support topics"
              placeholder="Search internet, router, Wi-Fi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl bg-white py-4 pl-14 pr-5 text-sm text-slate-800 outline-none ring-offset-2 focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>
      </section>

      {/* Quick Help */}
      <section className="bg-[#f2f8fc] py-12">
        <div className="container-page grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: MapPin,
              title: "Check Coverage",
              text: "Prepare a location inquiry.",
              link: "/coverage",
            },
            {
              icon: Router,
              title: "Wi-Fi Solutions",
              text: "Explore wireless networking.",
              link: "/services/smart-wifi",
            },
            {
              icon: Headphones,
              title: "Contact Support",
              text: "Find available contact options.",
              link: "/contact",
            },
          ].map(({ icon: Icon, title, text, link }) => (
            <Link
              key={title}
              to={link}
              className="group rounded-3xl border border-[#dcecf5] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon size={29} className="text-[#087db5]" />

              <h2 className="mt-5 text-lg font-black text-navy">
                {title}
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                {text}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087db5]">
                Explore <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Troubleshooting Guides */}
      <section
        id="guides"
        className="section-space bg-white"
      >
        <div className="container-page">
          <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
            SELF-SERVICE HELP
          </span>

          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Troubleshooting Guides
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Try these basic checks when experiencing
            common internet and Wi-Fi issues.
          </p>

          <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
            {guides.map((guide) => {
              const Icon = icons[guide.icon] || Router;
              const expanded = activeGuide === guide.id;

              return (
                <article
                  key={guide.id}
                  className="rounded-[26px] border border-[#dcecf5] bg-[#f7fbff] p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#e4f3fc] text-[#087db5]">
                      <Icon size={27} />
                    </div>

                    <div>
                      <span className="text-xs font-bold text-[#087db5]">
                        {guide.category}
                      </span>
                      <h3 className="mt-2 text-lg font-black text-navy">
                        {guide.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {guide.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`guide-${guide.id}`}
                    onClick={() =>
                      setActiveGuide(expanded ? null : guide.id)
                    }
                    className="mt-6 flex w-full items-center justify-between border-t border-[#dcecf5] pt-5 text-sm font-black text-[#075c92]"
                  >
                    {expanded ? "Hide steps" : "View steps"}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expanded && (
                    <ol
                      id={`guide-${guide.id}`}
                      className="mt-5 space-y-4"
                    >
                      {guide.steps.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                        >
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#e4f3fc] text-xs font-black text-[#075c92]">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  )}
                </article>
              );
            })}
          </div>

          {guides.length === 0 && (
            <p className="mt-8 rounded-2xl bg-[#f2f8fc] p-8 text-center text-sm text-slate-600">
              No matching troubleshooting guides found.
            </p>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faq"
        className="section-space scroll-mt-24 bg-[#edf7fd]"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              POPULAR QUESTIONS
            </span>

            <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Helpful answers about packages, coverage,
              connectivity and billing.
            </p>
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
                    aria-expanded={activeFaq === faq.question}
                    aria-controls={`support-faq-${index}`}
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === faq.question
                          ? null
                          : faq.question
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-sm font-bold text-navy"
                  >
                    {faq.question}
                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform ${
                        activeFaq === faq.question
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                </h3>

                {activeFaq === faq.question && (
                  <p
                    id={`support-faq-${index}`}
                    className="px-6 pb-6 text-sm leading-7 text-slate-600"
                  >
                    {faq.answer}
                  </p>
                )}
              </article>
            ))}

            {faqs.length === 0 && (
              <p className="rounded-2xl bg-white p-8 text-sm text-slate-600">
                No matching questions found.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-16">
        <div className="container-page">
          <div className="rounded-[30px] bg-[#082d50] px-7 py-12 text-white sm:px-12">
            <h2 className="text-3xl font-black sm:text-4xl">
              Still need assistance?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
              If these guides don't resolve your issue,
              explore the available contact options.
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
