import { useState } from "react";

import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  Users,
  Wifi,
} from "lucide-react";
import CareersExtras from "../components/CareersExtras";

import { vacancies } from "../data/careers";

export default function Careers() {
  const [search, setSearch] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  const activeVacancies = vacancies.filter(
    (job) => !job.deadline || job.deadline >= today,
  );

  const filtered = activeVacancies.filter((job) => {
    const content = [job.title, job.department, job.location]
      .join(" ")
      .toLowerCase();

    return content.includes(search.toLowerCase());
  });

  return (
    <>
      {/* Compact Career Banner */}
      <section className="metalink-career-banner relative isolate overflow-hidden text-white">
        <div className="container-page relative z-10 py-10 sm:py-12">
          <div className="max-w-[670px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-sky-200 backdrop-blur-sm">
              <BriefcaseBusiness size={14} />
              CAREERS AT METALINK
            </span>

            <h1 className="mt-4 text-[29px] font-black leading-tight tracking-tight sm:text-[38px]">
              Build your future.
              <br />
              <span className="text-sky-300">Connect the world.</span>
            </h1>

            <p className="mt-3 max-w-[550px] text-[13px] leading-6 text-slate-100 sm:text-[14px]">
              Explore career opportunities at MetaLink in networking,
              technology, customer support, sales and operations.
            </p>

            <a
              href="#career-openings"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700"
            >
              Explore Openings <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

  
      

      {/* Job Openings */}
      <section
        id="career-openings"
        className="scroll-mt-24 bg-[#f0f7fd] py-16 sm:py-20"
      >
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
                Opportunities
              </span>

              <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
                Current Openings
              </h2>

              <p className="mt-3 text-sm text-slate-600">
                Find opportunities that fit your interests.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search job openings"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <p className="mt-7 text-sm font-semibold text-slate-500">
            {filtered.length} open position(s)
          </p>

          {filtered.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-3xl border border-[#deebf5] bg-white px-6 py-16 text-center shadow-sm">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e9f5fd] text-[#087db5]">
                <BriefcaseBusiness size={35} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-navy">
                {activeVacancies.length === 0
                  ? "No open positions right now"
                  : "No matching jobs found"}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">
                {activeVacancies.length === 0
                  ? "There are currently no announced vacancies. Please check this page again for future opportunities."
                  : "Try searching with another job title, department or location."}
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {filtered.map((job) => (
                <article
                  key={job.id}
                  className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#0785c6]">
                        {job.department}
                      </span>

                      <h3 className="mt-3 text-2xl font-black text-navy">
                        {job.title}
                      </h3>

                      <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                        <span className="flex items-center gap-2">
                          <MapPin size={16} />
                          {job.location}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock3 size={16} />
                          {job.type}
                        </span>

                        {job.deadline && (
                          <span className="flex items-center gap-2">
                            <CalendarDays size={16} />
                            Apply by {job.deadline}
                          </span>
                        )}
                      </div>

                      <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600">
                        {job.description}
                      </p>

                      {job.isDemo && (
                        <span className="mt-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                          Demo Vacancy
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-3">
                      <Link
                        to={`/careers/${job.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b8d9ed] bg-white px-5 py-3 text-sm font-bold text-[#075c92] transition hover:bg-[#eef8ff]"
                      >
                        View Details <ArrowRight size={17} />
                      </Link>

                      <Link
                        to={`/careers/${job.id}?apply=1`}
                        className="btn-primary"
                      >
                        Apply Now <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
        <CareersExtras />

      {/* Career Footer CTA */}
    
    </>
  );
}
