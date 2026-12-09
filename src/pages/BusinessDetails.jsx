
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  Headphones,
  Network,
  Router,
  Wifi,
} from "lucide-react";

import { businessSolutions } from "../data/business";

const iconMap = {
  wifi: Wifi,
  network: Network,
  router: Router,
};

function BulletSection({ title, items, icon: Icon = CheckCircle2 }) {
  if (!items?.length) return null;

  return (
    <section className="rounded-[26px] border border-[#e1edf5] bg-white p-7 shadow-sm sm:p-9">
      <h2 className="text-2xl font-black text-navy">
        {title}
      </h2>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3">
            <Icon
              size={19}
              className="mt-1 shrink-0 text-[#087db5]"
            />
            <p className="text-sm leading-7 text-slate-600">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BusinessDetails() {
  const { slug } = useParams();

  const solution = businessSolutions.find(
    (item) => item.id === slug
  );

  if (!solution) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">
          Solution not found
        </h1>

        <p className="mt-4 text-slate-600">
          The requested business solution is unavailable.
        </p>

        <Link to="/business" className="btn-primary mt-7">
          Explore Business Solutions
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  const Icon = iconMap[solution.icon] || Building2;

  return (
    <>
      {/* Premium Compact Banner */}
      <section className="metalink-inner-hero relative overflow-hidden bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page relative py-12 sm:py-16">
          <Link
            to="/business"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} />
            All Business Solutions
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">
              <Icon size={25} />
            </div>

            <span className="text-xs font-black uppercase tracking-widest text-sky-200">
              {solution.category}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            {solution.name}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            {solution.summary}
          </p>
        </div>
      </section>

      <section className="bg-[#f2f8fc] py-12 sm:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">

          {/* Main Details */}
          <div className="min-w-0 space-y-7">
            <article className="rounded-[26px] border border-[#e1edf5] bg-white p-7 shadow-sm sm:p-9">
              <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
                SOLUTION OVERVIEW
              </span>

              <h2 className="mt-3 text-2xl font-black text-navy">
                Connectivity for your business.
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                {solution.description}
              </p>

              <div className="mt-7 flex items-start gap-4 rounded-2xl bg-[#edf7fd] p-5">
                <Building2
                  size={25}
                  className="shrink-0 text-[#087db5]"
                />

                <div>
                  <p className="text-xs font-bold text-slate-500">
                    Ideal For
                  </p>

                  <p className="mt-1 text-sm font-black text-navy">
                    {solution.idealFor}
                  </p>
                </div>
              </div>
            </article>

            <BulletSection
              title="Solution Features"
              items={solution.features}
            />

            <BulletSection
              title="Business Benefits"
              items={solution.benefits}
              icon={BadgeCheck}
            />

            <BulletSection
              title="Information We May Need"
              items={solution.requirements}
              icon={ClipboardList}
            />

            <article className="rounded-[26px] border border-[#e1edf5] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-black text-navy">
                Deployment & Service Terms
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-600">
                Technical feasibility, network design, bandwidth,
                equipment, pricing, support commitments and
                installation schedules must be confirmed through
                a formal business proposal.
              </p>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                This is an illustrative service presentation,
                not a confirmed commercial offer or SLA.
              </p>
            </article>
          </div>

          {/* Sticky Sidebar */}
          <aside className="rounded-[26px] bg-[#082d50] p-7 text-white lg:sticky lg:top-28">
            <Icon size={35} className="text-sky-300" />

            <h2 className="mt-5 text-2xl font-black">
              Let's discuss your network.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-200">
              Explore options that match your business needs,
              location and operational requirements.
            </p>

            <div className="mt-7 space-y-4 border-y border-white/15 py-6">
              <div className="flex items-start gap-3 text-sm text-slate-200">
                <Network size={18} className="shrink-0 text-sky-300" />
                Network requirements consultation
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-200">
                <Router size={18} className="shrink-0 text-sky-300" />
                Equipment options review
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-200">
                <Headphones size={18} className="shrink-0 text-sky-300" />
                Support expectations discussion
              </div>
            </div>

            <Link
              to={`/contact?plan=${encodeURIComponent(solution.name)}`}
              className="btn-primary mt-7 w-full"
            >
              Request a Quotation
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/business"
              className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
            >
              Compare All Solutions
              <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
