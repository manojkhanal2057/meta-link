
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { contents, contentTypes } from "../data/content";
import { ContentImage } from "./ContentListing";

export default function ContentDetails() {
  const { slug } = useParams();
  const { pathname } = useLocation();

  const type = pathname.split("/")[1];
  const config = contentTypes[type];

  const item = contents.find(
    (entry) =>
      entry.type === type && entry.slug === slug
  );

  if (!config || !item) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">
          Content not found
        </h1>
        <p className="mt-4 text-slate-600">
          The requested content is unavailable.
        </p>
        <Link to="/news" className="btn-primary mt-7">
          Explore News <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  const related = contents
    .filter(
      (entry) =>
        entry.type === type && entry.id !== item.id
    )
    .slice(0, 3);

  return (
    <>
      {/* Detail Banner */}
      <section className="metalink-inner-hero bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page py-12 sm:py-14">
          <Link
            to={config.path}
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to {config.title}
          </Link>

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white">
              {item.category}
            </span>

            {item.isDemo && (
              <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-900">
                Sample Content
              </span>
            )}
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight sm:text-4xl">
            {item.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">
            {item.excerpt}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f2f8fc] py-12 sm:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0 overflow-hidden rounded-[26px] border border-[#dcecf5] bg-white shadow-sm">
            <div className="h-[240px] sm:h-[350px]">
              <ContentImage item={item} />
            </div>

            <div className="p-7 sm:p-10">
              <h2 className="text-2xl font-black text-navy">
                {type === "offers"
                  ? "Offer Overview"
                  : "Overview"}
              </h2>

              <div className="mt-6 space-y-5">
                {item.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-8 text-slate-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {item.highlights?.length > 0 && (
                <div className="mt-9 border-t border-slate-100 pt-8">
                  <h3 className="text-xl font-black text-navy">
                    Key Highlights
                  </h3>

                  <ul className="mt-6 space-y-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                      >
                        <CheckCircle2
                          size={19}
                          className="mt-1 shrink-0 text-emerald-600"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.isDemo && (
                <div className="mt-9 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
                  This page contains demonstration content.
                  It is not an official company announcement
                  or confirmed commercial offer.
                </div>
              )}

              {item.ctaLink && (
                <Link
                  to={item.ctaLink}
                  className="btn-primary mt-8"
                >
                  {item.cta || "Explore More"}
                  <ArrowRight size={17} />
                </Link>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-[26px] bg-[#082d50] p-7 text-white">
              <FileText size={30} className="text-sky-300" />

              <h2 className="mt-5 text-xl font-black">
                Discover MetaLink
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-200">
                Explore our connectivity solutions
                and digital service information.
              </p>

              <Link
                to="/services"
                className="btn-primary mt-7 w-full"
              >
                Explore Services
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="rounded-[26px] border border-[#dcecf5] bg-white p-7">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={20}
                  className="text-[#087db5]"
                />

                <h2 className="text-lg font-black text-navy">
                  Important Information
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                Official announcements, final pricing
                and promotional terms must be verified
                before publication.
              </p>
            </div>

            {related.length > 0 && (
              <div className="rounded-[26px] border border-[#dcecf5] bg-white p-7">
                <h2 className="text-lg font-black text-navy">
                  Related Content
                </h2>

                <div className="mt-5 space-y-5">
                  {related.map((entry) => (
                    <div
                      key={entry.id}
                      className="border-b border-slate-100 pb-5 last:border-0 last:pb-0"
                    >
                      <span className="text-xs font-bold text-[#087db5]">
                        {entry.category}
                      </span>

                      <Link
                        to={`${config.path}/${entry.slug}`}
                        className="mt-2 block text-sm font-black leading-6 text-navy hover:text-[#087db5]"
                      >
                        {entry.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
