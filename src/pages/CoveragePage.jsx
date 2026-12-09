
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  Wifi,
} from "lucide-react";

export default function CoveragePage() {
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const area = location.trim();

    if (area.length < 3) {
      setError("Please enter your area or municipality.");
      return;
    }

    setError("");

    // Navigate to the contact page with location context.
    // No coverage API request is made yet.
    navigate(`/contact?area=${encodeURIComponent(area)}`);
  }

  return (
    <>
      {/* Hero */}
      <section className="metalink-inner-hero bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page py-14 sm:py-20">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-sky-200">
            <MapPin size={17} />
            NETWORK COVERAGE
          </span>

          <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Explore connectivity in your area.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-200">
            Tell us your location to prepare an inquiry
            about internet connection availability.
          </p>
        </div>
      </section>

      {/* Coverage Inquiry */}
      <section className="section-space bg-[#f2f8fc]">
        <div className="container-page">
          <div className="mx-auto max-w-3xl rounded-[30px] border border-[#dcecf5] bg-white p-7 shadow-[0_20px_60px_rgba(5,49,82,.08)] sm:p-11">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#e6f4fd] text-[#087db5]">
              <MapPin size={31} />
            </div>

            <h2 className="mt-6 text-2xl font-black text-navy sm:text-3xl">
              Where do you need internet?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Enter your municipality, town or neighborhood.
              This will take you to the connection inquiry page.
            </p>

            <form onSubmit={handleSubmit} className="mt-8">
              <label
                htmlFor="coverage-location"
                className="mb-3 block text-sm font-bold text-navy"
              >
                Your Location
              </label>

              <div className="relative">
                <MapPin
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087db5]"
                />

                <input
                  id="coverage-location"
                  type="text"
                  autoComplete="address-level2"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="e.g. Dhangadhi, Attariya..."
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "coverage-error" : undefined}
                  className="w-full rounded-2xl border border-[#dcecf5] bg-[#f8fbfe] py-4 pl-12 pr-4 text-sm text-navy outline-none focus:border-[#087db5] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              {error && (
                <p
                  id="coverage-error"
                  role="alert"
                  className="mt-3 text-sm text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#f5223d] px-6 py-3 text-sm font-black text-white transition hover:bg-red-700"
              >
                Continue to Connection Inquiry
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="flex items-start gap-3 text-sm leading-7 text-amber-900">
                <ShieldCheck size={20} className="mt-1 shrink-0" />
                Coverage verification is not live yet.
                Entering a location does not confirm service
                availability or submit an inquiry.
              </p>
            </div>
          </div>

          {/* Information Cards */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Share Your Area",
                text: "Provide your preferred installation location.",
              },
              {
                icon: Wifi,
                title: "Review Coverage",
                text: "Network feasibility must be confirmed by the ISP.",
              },
              {
                icon: CheckCircle2,
                title: "Choose Your Package",
                text: "Explore plans and confirm installation terms.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-3xl border border-[#dcecf5] bg-white p-7 shadow-sm"
              >
                <Icon size={27} className="text-[#087db5]" />

                <h3 className="mt-5 text-lg font-black text-navy">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/plans"
              className="inline-flex items-center gap-2 text-sm font-black text-[#087db5] hover:underline"
            >
              Explore Residential Plans
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
