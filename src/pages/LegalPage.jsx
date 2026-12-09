
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { legalLinks, legalPages } from "../data/legal";

export default function LegalPage({ slug }) {
  const page = legalPages[slug];

  if (!page) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">
          Policy not found
        </h1>
        <Link
          to="/"
          className="btn-primary mt-7"
        >
          Return Home <ArrowRight size={17} />
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* Compact Hero */}
      <section className="metalink-inner-hero relative overflow-hidden bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page relative py-12 sm:py-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mt-7 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">
              <ShieldCheck size={25} />
            </div>

            <span className="text-xs font-black uppercase tracking-[.16em] text-sky-200">
              {page.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
            {page.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">
            {page.description}
          </p>
        </div>
      </section>

      {/* Legal Content */}
      <section className="bg-[#f2f8fc] py-12 sm:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">

          {/* Navigation Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="Policy sections"
              className="rounded-[24px] border border-[#dcecf5] bg-white p-6 shadow-sm"
            >
              <h2 className="flex items-center gap-2 text-base font-black text-navy">
                <FileText size={19} className="text-[#087db5]" />
                On This Page
              </h2>

              <div className="mt-5 space-y-1">
                {page.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2.5 text-sm leading-6 text-slate-600 transition hover:bg-[#edf7fd] hover:text-[#075c92]"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </nav>

            <div className="rounded-[24px] border border-[#dcecf5] bg-white p-6">
              <h2 className="text-base font-black text-navy">
                Other Policies
              </h2>

              <div className="mt-5 space-y-3">
                {legalLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block text-sm font-semibold transition hover:text-[#087db5] ${
                      link.to === `/${slug}`
                        ? "text-[#087db5]"
                        : "text-slate-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Document */}
          <div className="min-w-0">
            <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <AlertCircle
                size={22}
                className="mt-0.5 shrink-0 text-amber-700"
              />

              <div>
                <p className="text-sm font-black text-amber-900">
                  Draft Policy — Not Yet Approved
                </p>

                <p className="mt-2 text-sm leading-7 text-amber-900">
                  This document is a frontend placeholder.
                  It does not establish official MetaLink
                  service conditions, customer rights
                  or legal commitments.
                </p>
              </div>
            </div>

            <article className="rounded-[26px] border border-[#dcecf5] bg-white p-7 shadow-sm sm:p-10">
              <div className="border-b border-slate-100 pb-7">
                <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
                  METALINK POLICY DOCUMENT
                </span>

                <h2 className="mt-3 text-2xl font-black text-navy sm:text-3xl">
                  {page.title}
                </h2>

                <p className="mt-3 text-xs text-slate-500">
                  Status: Draft for business and legal review
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {page.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 py-8"
                  >
                    <h3 className="text-xl font-black text-navy">
                      {section.title}
                    </h3>

                    <div className="mt-5 space-y-4">
                      {section.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm leading-8 text-slate-600"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>

            {/* Bottom CTA */}
            <div className="mt-8 rounded-[26px] bg-[#082d50] p-7 text-white sm:p-9">
              <h2 className="text-xl font-black">
                Need more information?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-200">
                Visit the contact page for general inquiries.
                Verified official policy information must
                be published before launch.
              </p>

              <Link
                to="/contact"
                className="btn-primary mt-6"
              >
                Contact MetaLink
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
