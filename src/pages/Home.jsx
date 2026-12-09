import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  Router,
  ShieldCheck,
  Wifi,
  Zap,
  Building2,
} from "lucide-react";

import HeroSlider from "../components/HeroSlider";
import PlanCards from "../components/PlanCards";
import Coverage from "../components/Coverage";
import { SupportCards } from "../components/HomeExtras";

// Self-hosted illustrated assets. Swap for licensed, optimized real ISP photos when available.
const HOME_WIFI_IMAGE = "/images/home/home-wifi.svg";
const BUSINESS_IMAGE = "/images/home/business-team.svg";

const benefits = [
  { icon: Zap, title: "Made for everyday speed", text: "Explore internet options for work, study and streaming." },
  { icon: Wifi, title: "Smart home Wi-Fi", text: "Discover wireless solutions for connected homes." },
  { icon: ShieldCheck, title: "Simple, clear choices", text: "Compare plans and find the right next step." },
  { icon: Headphones, title: "Help when you need it", text: "Find guides and ways to contact the team." },
];

function SectionIntro({ eyebrow, title, description, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-[660px] text-center" : "max-w-[560px]"}>
      <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#0878ad] sm:text-[11px]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-[clamp(1.65rem,2.65vw,2.35rem)] font-black leading-[1.17] tracking-[-.04em] text-[#07385e]">
        {title}
      </h2>
      {description && <p className="mt-3 text-[13px] leading-7 text-slate-600 sm:text-sm">{description}</p>}
    </div>
  );
}

function PhotoPanel({ src, alt, icon: Icon, label, variant = "light" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative min-h-[260px] overflow-hidden rounded-[26px] sm:min-h-[320px] lg:min-h-[345px] ${variant === "dark" ? "bg-[#07385e]" : "bg-[#d9edf7]"}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#d6edf9] to-[#a7d8f0] text-[#076293]">
          <Icon size={90} strokeWidth={1.15} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032b49]/45 to-transparent" />
      <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#07385e]/85 px-4 py-2 text-xs font-extrabold text-white backdrop-blur-sm">
        <Icon size={16} /> {label}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="metalink-home-v3 overflow-x-clip">
      {/* 1. HERO: compact text + large real-life photo */}
      <HeroSlider />

      {/* 2. WHY US: concise instead of long repeated feature blocks */}
      <section id="why-us" className="scroll-mt-28 bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <SectionIntro
            center
            eyebrow="Why MetaLink"
            title="Internet that works around your life."
            description="From everyday browsing to business connectivity, find options that fit how you connect."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="group rounded-[20px] border border-[#e2edf4] bg-white p-6 shadow-[0_8px_28px_rgba(6,57,96,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(6,57,96,.10)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5fc] text-[#0774aa] transition group-hover:bg-[#07385e] group-hover:text-white">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 text-[15px] font-extrabold leading-snug text-[#07385e]">{title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PLANS: keep existing working monthly/yearly switch and detail routes */}
      <div id="home-plans" className="scroll-mt-28 [&_h2]:tracking-[-.04em]">
        <PlanCards />
      </div>

      {/* 4. WI-FI: one strong photo section, not multiple repeated Wi-Fi panels */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <PhotoPanel
            src={HOME_WIFI_IMAGE}
            alt="Modern networking and connectivity equipment"
            icon={Router}
            label="Smart home Wi-Fi"
          />
          <div>
            <SectionIntro
              eyebrow="SMART HOME WI-FI"
              title="A stronger signal for everyday living."
              description="Make the most of your home connection with networking options for connected devices, work and entertainment."
            />
            <ul className="mt-6 space-y-3">
              {["Home networking and wireless options", "Connectivity for work, study and entertainment", "Simple ways to request more information"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[13px] font-semibold leading-6 text-slate-700">
                  <BadgeCheck className="mt-0.5 shrink-0 text-[#079c91]" size={18} />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/services/smart-wifi" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#ed2546] px-6 py-3 text-[13px] font-extrabold text-white transition hover:bg-[#d7183a]">
              Explore Wi-Fi Solutions <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BUSINESS: dedicated photography makes this distinct from residential */}
      <section className="bg-[#eff7fc] py-14 sm:py-16 lg:py-20">
        <div className="container-page grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <SectionIntro
              eyebrow="METALINK FOR BUSINESS"
              title="Business connectivity without the complexity."
              description="Explore broadband and networking solutions for offices, teams and growing organizations."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {['Business broadband', 'Dedicated internet', 'Managed Wi-Fi'].map((item) => (
                <span key={item} className="rounded-full border border-[#d5e6f1] bg-white px-3 py-2 text-[11px] font-bold text-[#075481]">{item}</span>
              ))}
            </div>
            <Link to="/business" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#07385e] px-6 py-3 text-[13px] font-extrabold text-white transition hover:bg-[#075887]">
              Explore Business Solutions <ArrowRight size={17} />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <PhotoPanel
              src={BUSINESS_IMAGE}
              alt="Colleagues working together in a modern business office"
              icon={Building2}
              label="Business solutions"
              variant="dark"
            />
          </div>
        </div>
      </section>

      {/* 6. COVERAGE: existing working area inquiry component */}
      <Coverage />

      {/* 7. SUPPORT: no extra duplicate storytelling or benefits sections */}
      <SupportCards />

      {/* 8. ONE FINAL CTA */}
      <section className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#07385e] px-7 py-9 text-white sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:px-12">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-sky-300">LET'S GET CONNECTED</p>
              <h2 className="mt-2 text-[clamp(1.45rem,2.4vw,2.05rem)] font-black leading-tight tracking-[-.035em]">Ready for a better connection?</h2>
              <p className="mt-2 text-[13px] leading-6 text-slate-200 sm:text-sm">Tell us about your location and requirements to get started.</p>
            </div>
            <Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#ed2546] px-6 py-3 text-[13px] font-extrabold text-white transition hover:bg-[#d7183a]">
              Get Connected <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
