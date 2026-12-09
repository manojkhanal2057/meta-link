import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Headphones,
  MapPin,
  Send,
  Wifi,
  Building2,
  Router,
  ShieldCheck,
} from "lucide-react";
import PlanCards from "../components/PlanCards";
import SectionHeading from "../components/SectionHeading";
import { faqs, plans } from "../data/site";
import ServicesExtras from "../components/ServicesExtras";
import {
  ComparePlans,
  InstallationProcess,
  RouterInfo,
  ResidentialFAQs,
} from "../components/ResidentialExtras";
import {
  BusinessSolutions,
  BusinessComparison,
  BusinessBenefits,
  BusinessProcess,
  BusinessFAQs,
  BusinessCTA,
} from "../components/BusinessExtras";
import {
  AboutIntroduction,
  MissionVisionValues,
  CompanyFocus,
  LeadershipTeam,
  CompanyJourney,
  CommunityVision,
  AboutCTA,
} from "../components/AboutExtras";

// Fully local illustrative page banners; replace with licensed photography when approved.
const pageBanners = {
  residential: {
    photo:
      "/images/banners/residential.svg",
    local: "/images/banners/residential.svg",
  },
  business: {
    photo:
      "/images/banners/business.svg",
    local: "/images/banners/business.svg",
  },
  services: {
    photo:
      "/images/banners/services.svg",
    local: "/images/banners/services.svg",
  },
  about: {
    photo:
      "/images/banners/about.svg",
    local: "/images/banners/about.svg",
  },
  support: {
    photo:
      "/images/banners/support.svg",
    local: "/images/banners/support.svg",
  },
  contact: {
    photo:
      "/images/banners/contact.svg",
    local: "/images/banners/contact.svg",
  },
};

function PageHero({ eyebrow, title, description, page = "residential" }) {
  const banner = pageBanners[page] || pageBanners.residential;
  return (
    <section
      className="metalink-page-banner relative isolate overflow-hidden text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4,28,53,.96) 0%, rgba(4,33,62,.86) 45%, rgba(4,37,70,.28) 100%), url("${banner.photo}"), url("${banner.local}")`,
      }}
    >
      <div className="container-page relative z-10 w-full py-16 sm:py-20 lg:py-24">
        <div className="max-w-[760px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-sky-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            {eyebrow}
          </span>
          <h1 className="mt-6 max-w-[750px] text-[30px] font-black leading-[1.18] tracking-[-.04em] sm:text-[36px] lg:text-[40px]">
            {title}
          </h1>
          <p className="mt-6 max-w-[590px] text-sm leading-8 text-slate-100 sm:text-base">
            {description}
          </p>
          <div
            className="mt-8 h-1 w-16 rounded-full bg-red-500"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
function CTA() {
  return (
    <div className="mt-10">
      <Link to="/contact" className="btn-primary">
        Request a Connection <ArrowRight size={18} />
      </Link>
    </div>
  );
}

export function PlansPage() {
  return (
    <>
      <PageHero
        page="residential"
        eyebrow="Residential Internet"
        title="Home internet, made simple."
        description="Explore internet packages for your home and discover a connection that fits your digital lifestyle."
      />

      <PlanCards full />

      <ComparePlans />

      <InstallationProcess />

      <RouterInfo />

      <ResidentialFAQs />
    </>
  );
}


export function BusinessPage() {
  return (
    <>
      <PageHero
        page="business"
        eyebrow="Business & Enterprise"
        title="A network for bigger ambitions."
        description="Explore connectivity solutions for offices, growing businesses and enterprise environments."
      />

      <BusinessSolutions />

      <BusinessComparison />

      <BusinessBenefits />

      <BusinessProcess />

      <BusinessFAQs />

      <BusinessCTA />
    </>
  );
}


export function ServicesPage() {
  return (
    <>
      <PageHero
        page="services"
        eyebrow="Our Services"
        title="Everything you need to connect."
        description="Explore modern home internet, wireless networking, business connectivity and customer support solutions."
      />

      <ServicesExtras />
    </>
  );
}


export function AboutPage() {
  return (
    <>
      {/* Existing compact About banner */}
      <PageHero
        page="about"
        eyebrow="About MetaLink"
        title="Connecting people. Creating possibilities."
        description="Discover our vision for a more connected digital future across homes, businesses and communities."
      />

      {/* Company introduction */}
      <AboutIntroduction />

      {/* Mission, vision and values */}
      <MissionVisionValues />

      {/* Services and business focus */}
      <CompanyFocus />

      {/* Leadership and employees */}
      <LeadershipTeam />

      {/* Company milestones */}
      <CompanyJourney />

      {/* Community involvement */}
      <CommunityVision />

      {/* Contact and career CTA */}
      <AboutCTA />
    </>
  );
}

export function SupportPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero
        page="support"
        eyebrow="Help center"
        title="We're here to help."
        description="Find answers to common questions and learn how to reach us for service inquiries."
      />
      <section id="faq" className="section-space bg-mist">
        <div className="container-page max-w-4xl">
          <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
          <div className="mt-9 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl bg-white"
              >
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-navy"
                  onClick={() => setOpen(open === index ? -1 : index)}
                >
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition ${open === index ? "rotate-180" : ""}`}
                  />
                </button>
                {open === index && (
                  <p
                    id={`answer-${index}`}
                    className="px-6 pb-6 text-sm leading-7 text-slate-600"
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
          <CTA />
        </div>
      </section>
    </>
  );
}
export function ContactPage() {
  const [params] = useSearchParams();
  const queryPlan = params.get("plan") || "";
  const queryArea = params.get("area") || "";
  const [values, setValues] = useState({
    name: "", phone: "", email: "", area: queryArea,
    plan: queryPlan, message: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setValues((previous) => ({ ...previous, area: queryArea, plan: queryPlan }));
    setSent(false);
  }, [queryArea, queryPlan]);

  const change = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setSent(false);
  };

  const inquiryText = [
    "MetaLink website inquiry",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email || "Not provided"}`,
    `Location: ${values.area}`,
    `Inquiry type: ${values.plan || "General inquiry"}`,
    `Message: ${values.message || "None"}`,
  ].join("\n");

  async function submit(event) {
    event.preventDefault();
    // Frontend-only: never claim that an inquiry has reached MetaLink.
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(inquiryText);
      setSent("copied");
    } catch {
      setSent("manual");
    }
  }

  const options = [
    { icon: Wifi, title: "New connection", copy: "Find a plan for your home.", value: "New Connection" },
    { icon: Building2, title: "Business internet", copy: "Explore workplace solutions.", value: "Business" },
    { icon: Router, title: "Technical guidance", copy: "Ask about Wi-Fi and setup.", value: "Technical Support" },
    { icon: Headphones, title: "Account & billing", copy: "Get help with inquiries.", value: "Billing Inquiry" },
  ];

  const knownPlans = ["", ...plans.map((plan) => plan.name), "Business", "New Connection", "Technical Support", "Customer Account", "Billing Inquiry", "Coverage Inquiry"];

  return (
    <>
      <PageHero
        page="contact"
        eyebrow="Contact MetaLink"
        title="Let's get you connected."
        description="Need home internet, business connectivity or support? Choose what you need and prepare your inquiry in a few simple steps."
      />

      <section className="bg-[#f5f9fc] py-12 sm:py-16">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#0a75ae]">How can we help?</span>
            <h2 className="mt-2 text-[27px] font-black leading-tight tracking-[-.035em] text-navy sm:text-[32px]">Everything starts with a conversation.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Select an inquiry type to prefill the form, or write to us about something else.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {options.map(({ icon: Icon, title, copy, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setValues((previous) => ({ ...previous, plan: value }));
                  setSent(false);
                  document.getElementById("metalink-contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className={`group rounded-[20px] border bg-white p-5 text-left shadow-[0_8px_30px_rgba(10,50,82,.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0875af] ${values.plan === value ? "border-[#1385bd] ring-2 ring-[#1385bd]/10" : "border-[#e1eaf1]"}`}
              >
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#eaf6fd] text-[#0875af] transition group-hover:bg-[#0868ad] group-hover:text-white"><Icon size={21} /></span>
                <span className="block text-[15px] font-extrabold text-navy">{title}</span>
                <span className="mt-1.5 block text-[13px] leading-6 text-slate-600">{copy}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0875af]">Select inquiry <ArrowRight size={14} /></span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[.88fr_1.12fr]">
            <aside className="overflow-hidden rounded-[26px] bg-[#062e52] text-white shadow-[0_18px_50px_rgba(6,46,82,.12)]">
              <div className="relative overflow-hidden border-b border-white/10 p-7 sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-[#1578b2]/20" />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.13em] text-[#b8e8ff]"><Headphones size={15} /> Contact & support</span>
                <h2 className="relative mt-5 max-w-sm text-[26px] font-black leading-tight tracking-[-.04em] sm:text-[30px]">The right help, from the first step.</h2>
                <p className="relative mt-3 max-w-sm text-sm leading-7 text-slate-200">Explore the available options and prepare the details needed for your inquiry.</p>
                <div className="relative mt-6 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[.07] p-4">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-[#72ccf5]" />
                  <div><p className="text-sm font-extrabold">Sudurpashchim, Nepal</p><p className="mt-1 text-xs leading-5 text-slate-300">Service area details are subject to verification.</p></div>
                </div>
              </div>

              <div className="p-7 sm:p-8">
                <h3 className="text-[15px] font-extrabold">Your next steps</h3>
                <ol className="mt-5 space-y-5">
                  {[
                    ["01", "Choose your inquiry", "Select the service or support topic above."],
                    ["02", "Add your details", "Tell us where you are and what you need."],
                    ["03", "Copy your message", "Share it through a verified contact channel."],
                  ].map(([number, title, copy]) => (
                    <li key={number} className="flex gap-4">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#4b8cb3] bg-[#124b72] text-xs font-black text-[#a9e5ff]">{number}</span>
                      <div><p className="text-sm font-extrabold">{title}</p><p className="mt-1 text-xs leading-6 text-slate-300">{copy}</p></div>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/15 pt-6">
                  <Link to="/plans" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold transition hover:bg-white/20">View plans <ArrowRight size={13} /></Link>
                  <Link to="/support" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold transition hover:bg-white/20">Help center <ArrowRight size={13} /></Link>
                  <Link to="/coverage" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold transition hover:bg-white/20">Coverage <ArrowRight size={13} /></Link>
                </div>
              </div>
            </aside>

            <form id="metalink-contact-form" onSubmit={submit} className="scroll-mt-28 rounded-[26px] border border-[#e0eaf2] bg-white p-6 shadow-[0_18px_50px_rgba(6,46,82,.06)] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-6">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#0b78b2]">Quick inquiry</span>
                  <h2 className="mt-2 text-[25px] font-black tracking-[-.035em] text-navy sm:text-[28px]">Tell us what you need.</h2>
                  <p className="mt-2 text-[13px] leading-6 text-slate-600">Fields marked * are required.</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf8f3] px-3 py-2 text-[11px] font-bold text-[#147e5b]"><ShieldCheck size={15} /> Local draft</span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="field-label">Full name *
                  <input required autoComplete="name" name="name" value={values.name} onChange={change} className="field-input" placeholder="Your full name" />
                </label>
                <label className="field-label">Phone number *
                  <input required autoComplete="tel" name="phone" value={values.phone} onChange={change} className="field-input" inputMode="tel" pattern="[+0-9() -]{7,20}" title="Enter a phone number (7–20 characters)" placeholder="Your mobile number" />
                </label>
                <label className="field-label">Email address (optional)
                  <input name="email" type="email" autoComplete="email" value={values.email} onChange={change} className="field-input" placeholder="you@example.com" />
                </label>
                <label className="field-label">Your location *
                  <input required name="area" autoComplete="address-level2" value={values.area} onChange={change} className="field-input" placeholder="Municipality / district" />
                </label>
                <label className="field-label sm:col-span-2">What can we help you with?
                  <select name="plan" value={values.plan} onChange={change} className="field-input">
                    <option value="">General inquiry / Not sure yet</option>
                    {plans.map((plan) => <option key={plan.id} value={plan.name}>{plan.name} — {plan.speed} Mbps</option>)}
                    <option value="New Connection">New home connection</option>
                    <option value="Business">Business connectivity</option>
                    <option value="Technical Support">Technical support</option>
                    <option value="Customer Account">Customer account</option>
                    <option value="Billing Inquiry">Billing & payments</option>
                    <option value="Coverage Inquiry">Coverage availability</option>
                    {values.plan && !knownPlans.includes(values.plan) && <option value={values.plan}>{values.plan}</option>}
                  </select>
                </label>
                <label className="field-label sm:col-span-2">Your message
                  <textarea name="message" rows={4} value={values.message} onChange={change} className="field-input resize-y" placeholder="Describe your requirements or question..." />
                </label>
              </div>

              <button type="submit" className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2 sm:w-auto"><Send size={17} /> Copy inquiry message <ArrowRight size={17} /></button>
              <p className="mt-4 text-xs leading-6 text-slate-500">This form does not send or save your details. It prepares a message for you to share through a verified MetaLink contact channel.</p>

              {sent === "copied" && <p role="status" className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"><CheckCircle2 size={17} className="mr-2 inline" /> Message copied. Nothing was sent to a server.</p>}
              {sent === "manual" && <div role="status" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Clipboard unavailable. Copy this message manually:<textarea readOnly value={inquiryText} rows={8} className="mt-3 w-full rounded-lg border border-amber-200 bg-white p-3 text-xs" /></div>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <div className="container-page py-32 text-center">
      <h1 className="text-6xl font-black text-navy">404</h1>
      <p className="mt-4 text-slate-600">We couldn't find that page.</p>
      <Link to="/" className="btn-primary mt-7">
        Go to homepage <ArrowRight size={18} />
      </Link>
    </div>
  );
}
