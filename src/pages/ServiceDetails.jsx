
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Wifi,
  Router,
  Building2,
  Headphones,
  ClipboardCheck,
} from "lucide-react";

import { services } from "../data/services";

const iconMap = {
  wifi: Wifi,
  router: Router,
  building: Building2,
  headphones: Headphones,
};

function DetailList({ title, items }) {
  if (!items?.length) return null;

  return (
    <article className="rounded-[26px] border border-[#e1edf5] bg-white p-7 shadow-sm sm:p-9">
      <h2 className="text-2xl font-black text-navy">
        {title}
      </h2>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckCircle2
              size={19}
              className="mt-1 shrink-0 text-emerald-600"
            />

            <span className="text-sm leading-7 text-slate-600">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = services.find(
    (item) => item.id === slug
  );

  if (!service) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">
          Service not found
        </h1>

        <p className="mt-4 text-slate-600">
          The requested service is unavailable.
        </p>

        <Link to="/services" className="btn-primary mt-7">
          All Services <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || Wifi;

  return (
    <>
      {/* Compact Detail Banner */}
      <section className="metalink-inner-hero bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page py-11 sm:py-14">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Services
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">
              <Icon size={25} />
            </div>

            <span className="text-xs font-black uppercase tracking-widest text-sky-200">
              {service.category}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black sm:text-4xl">
            {service.title}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
            {service.summary}
          </p>
        </div>
      </section>

      {/* Detail Content */}
      <section className="bg-[#f2f8fc] py-12 sm:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-7">
            <article className="rounded-[26px] bg-white p-7 shadow-sm sm:p-9">
              <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
                SERVICE OVERVIEW
              </span>

              <h2 className="mt-3 text-2xl font-black text-navy">
                About this service
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                {service.description}
              </p>
            </article>

            <DetailList
              title="Features & Options"
              items={service.features}
            />

            <DetailList
              title="Key Benefits"
              items={service.benefits}
            />

            <article className="rounded-[26px] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-black text-navy">
                How to get started
              </h2>

              <div className="mt-7 space-y-5">
                {service.process.map((step, index) => (
                  <div key={step} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf5fc] text-sm font-black text-[#087db5]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="pt-2 text-sm leading-7 text-slate-600">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <p className="text-xs leading-6 text-slate-500">
              Services described here are illustrative.
              Final availability, technical specifications,
              installation charges and conditions require
              confirmation from MetaLink.
            </p>
          </div>

          {/* Sidebar */}
          <aside className="rounded-[26px] bg-[#082d50] p-7 text-white lg:sticky lg:top-28">
            <Icon size={36} className="text-sky-300" />

            <h2 className="mt-5 text-2xl font-black">
              Ready to explore?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-200">
              Discover more information about this
              service and the available next steps.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm text-slate-200">
              <ClipboardCheck
                size={20}
                className="shrink-0 text-sky-300"
              />
              Service availability and terms are
              subject to confirmation.
            </div>

            <Link
              to={service.ctaLink}
              className="btn-primary mt-7 w-full"
            >
              {service.cta}
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/contact"
              className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
