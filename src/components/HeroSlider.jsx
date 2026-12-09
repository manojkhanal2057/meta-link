import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Headphones,
  Router,
  Wifi,
} from "lucide-react";

// Self-hosted illustrative visuals; replace with licensed real-world ISP photography when ready.
const slides = [
  {
    id: "home",
    eyebrow: "HOME FIBER INTERNET",
    title: "Fast internet for",
    highlight: "everyday life.",
    description:
      "Reliable connectivity options for streaming, working, learning and everything at home.",
    image: "/images/hero/home.svg",
    alt: "Bright contemporary home interior",
    primary: "Explore Home Plans",
    primaryTo: "/plans",
    secondary: "Get Connected",
    secondaryTo: "/contact",
    label: "Residential Internet",
    icon: Wifi,
  },
  {
    id: "business",
    eyebrow: "BUSINESS CONNECTIVITY",
    title: "Your business needs",
    highlight: "a better network.",
    description:
      "Explore internet and networking solutions for offices, teams and growing businesses.",
    image: "/images/hero/business.svg",
    alt: "Business team collaborating in an office",
    primary: "Business Solutions",
    primaryTo: "/business",
    secondary: "Talk to Our Team",
    secondaryTo: "/contact?plan=Business",
    label: "Business Solutions",
    icon: Building2,
  },
  {
    id: "wifi",
    eyebrow: "SMART WI-FI SOLUTIONS",
    title: "Better Wi-Fi in",
    highlight: "every corner.",
    description:
      "Discover smart wireless options designed for convenient connectivity across your space.",
    image: "/images/hero/wifi.svg",
    alt: "Modern connected workspace with large windows",
    primary: "Explore Smart Wi-Fi",
    primaryTo: "/services/smart-wifi",
    secondary: "See All Services",
    secondaryTo: "/services",
    label: "Smart Wi-Fi",
    icon: Router,
  },
];

const AUTOPLAY_MS = 4500;

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState({});
  const swipeStart = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const previous = () => setActive((index) => (index - 1 + slides.length) % slides.length);
  const next = () => setActive((index) => (index + 1) % slides.length);
  const slide = slides[active];
  const SlideIcon = slide.icon;

  return (
    <section
      aria-label="Featured MetaLink services"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden bg-[#f4f9fc]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onTouchStart={(event) => { swipeStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (swipeStart.current === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? swipeStart.current) - swipeStart.current;
        if (Math.abs(delta) > 60) delta > 0 ? previous() : next();
        swipeStart.current = null;
      }}
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="container-page relative grid items-center gap-8 py-9 sm:py-12 lg:min-h-[480px] lg:grid-cols-[.94fr_1.06fr] lg:gap-12 lg:py-12">
        {/* Copy — smaller and easier to scan */}
        <div key={slide.id} className="relative z-10 max-w-[540px] py-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#0a659b] shadow-sm sm:text-[11px]">
            <span className="h-2 w-2 rounded-full bg-[#ed2546]" />
            {slide.eyebrow}
          </div>
          <h1 className="mt-5 max-w-[560px] text-[clamp(2.05rem,3.7vw,3.35rem)] font-black leading-[1.16] tracking-[-.045em] text-[#07385e]">
            {slide.title} <span className="text-[#087fbc]">{slide.highlight}</span>
          </h1>
          <p className="mt-4 max-w-[475px] text-sm leading-7 text-slate-600 sm:text-[15px]">
            {slide.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={slide.primaryTo}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ed2546] px-6 py-3 text-[13px] font-extrabold text-white shadow-[0_10px_24px_rgba(237,37,70,.18)] transition hover:-translate-y-0.5 hover:bg-[#d81839] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed2546]"
            >
              {slide.primary} <ArrowRight size={17} />
            </Link>
            <Link
              to={slide.secondaryTo}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#bad5e5] bg-white px-6 py-3 text-[13px] font-extrabold text-[#075380] transition hover:bg-sky-50"
            >
              {slide.secondary} <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-[#07957f]" />Home & business options</span>
            <span className="inline-flex items-center gap-2"><Headphones size={16} className="text-[#087fbc]" />Support information</span>
          </div>
        </div>

        {/* Image — wide, clean photo card */}
        <div className="relative min-w-0">
          <div className="relative h-[260px] overflow-hidden rounded-[24px] bg-[#c7e5f5] shadow-[0_22px_52px_rgba(10,57,92,.14)] sm:h-[330px] lg:h-[390px] lg:rounded-[30px]">
            {slides.map((item, index) => (
              <div
                key={item.id}
                aria-hidden={index !== active}
                className={`absolute inset-0 transition-opacity ${reducedMotion ? "duration-0" : "duration-700"} ${index === active ? "opacity-100" : "opacity-0"}`}
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={index === active ? item.alt : ""}
                    className="h-full w-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    onError={() => setFailedImages((old) => ({ ...old, [item.id]: true }))}
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0b689e] to-[#07385e] text-white/75"><Wifi size={90} strokeWidth={1.3} /></div>
                )}
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041e35]/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#072f50]/80 px-4 py-2 text-xs font-extrabold text-white backdrop-blur-sm">
                <SlideIcon size={16} />{slide.label}
              </span>
              <Link to={slide.primaryTo} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#075380] shadow-lg transition hover:scale-105" aria-label={`Open ${slide.label}`}>
                <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Controls in a compact footer */}
      <div className="container-page relative flex items-center justify-between gap-5 pb-7 sm:pb-9">
        <div className="flex items-center gap-2" aria-label="Select a slide">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.label} slide`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all duration-300 ${index === active ? "w-8 bg-[#087fbc]" : "w-2 bg-[#bed4e0] hover:bg-[#6faac6]"}`}
            />
          ))}
          <span className="ml-3 text-xs font-bold tabular-nums text-[#60798d]">0{active + 1} / 0{slides.length}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={previous} type="button" aria-label="Previous slide" className="grid h-9 w-9 place-items-center rounded-full border border-[#cbdde8] bg-white text-[#075380] transition hover:bg-sky-50"><ArrowLeft size={16} /></button>
          <button onClick={next} type="button" aria-label="Next slide" className="grid h-9 w-9 place-items-center rounded-full bg-[#075e95] text-white transition hover:bg-[#064c78]"><ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  );
}
