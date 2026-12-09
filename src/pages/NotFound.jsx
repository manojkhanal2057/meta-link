
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Home,
  LifeBuoy,
  SearchX,
  Wifi,
} from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-gradient-to-br from-[#f3faff] via-white to-[#dceefa] py-20">
      <div className="container-page relative">
        <div className="absolute -left-28 top-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-7 grid h-20 w-20 place-items-center rounded-[25px] bg-white text-[#087db5] shadow-lg">
            <SearchX size={38} strokeWidth={1.7} />
          </div>

          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            PAGE NOT FOUND
          </span>

          <h1 className="mt-4 text-[90px] font-black leading-none tracking-[-.09em] text-[#082d50] sm:text-[150px]">
            404
          </h1>

          <h2 className="mt-4 text-2xl font-black text-navy sm:text-4xl">
            Looks like we lost the connection.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
            The page you're looking for may have moved,
            changed or no longer exists. Let's get you
            back to something useful.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5223d] px-7 py-3.5 text-sm font-black text-white transition hover:bg-red-700"
            >
              <Home size={18} />
              Back to Home
            </Link>

            <Link
              to="/support"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#bddbea] bg-white px-7 py-3.5 text-sm font-bold text-[#075c92] transition hover:bg-[#eaf6fe]"
            >
              <LifeBuoy size={18} />
              Visit Help Center
            </Link>
          </div>

          <div className="mt-14 grid gap-4 text-left sm:grid-cols-2">
            <Link
              to="/plans"
              className="group flex items-center gap-4 rounded-2xl border border-[#dcecf5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e8f5fd] text-[#087db5]">
                <Wifi size={24} />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-black text-navy">
                  Internet Plans
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Browse residential packages
                </p>
              </div>

              <ArrowRight
                size={18}
                className="text-[#087db5] transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/services"
              className="group flex items-center gap-4 rounded-2xl border border-[#dcecf5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e8f5fd] text-[#087db5]">
                <LifeBuoy size={24} />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-black text-navy">
                  Our Services
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Discover connectivity solutions
                </p>
              </div>

              <ArrowRight
                size={18}
                className="text-[#087db5] transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
