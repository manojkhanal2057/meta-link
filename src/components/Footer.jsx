
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Wifi,
} from "lucide-react";

import Brand from "./Brand";
import { legalLinks } from "../data/legal";

// Footer navigation groups
const columns = [
  {
    label: "Explore",
    items: [
      ["Home Internet", "/plans"],
      ["Business Solutions", "/business"],
      ["Our Services", "/services"],
      ["Special Offers", "/offers"],
      ["Check Coverage", "/coverage"],
    ],
  },
  {
    label: "Company",
    items: [
      ["About MetaLink", "/about"],
      ["Latest News", "/news"],
      ["Blogs & Insights", "/blogs"],
      ["Careers", "/careers"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    label: "Help & Support",
    items: [
      ["Help Center", "/support"],
      ["FAQs", "/support#faq"],
      ["Wi-Fi Guidance", "/services/smart-wifi"],
      ["Technical Support", "/services/technical-support"],
      ["New Connection", "/contact"],
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#061e36] text-white">
      {/* Subtle decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#087db5]/10 blur-3xl"
      />

      {/* Main Footer */}
      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))]">

          {/* Brand Column */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-3 xl:col-span-1">
            <Brand light />

            <p className="mt-6 max-w-[320px] text-sm leading-7 text-slate-300">
              Connecting people, homes, and businesses through
              better digital experiences. Made with
              Sudurpashchim in mind.
            </p>

            <div className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-300">
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-red-400"
              />
              <span>Sudurpashchim Province, Nepal</span>
            </div>

            <Link
              to="/about"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-sky-300 transition hover:text-white"
            >
              Discover MetaLink
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Navigation Columns */}
          {columns.map((column) => (
            <nav
              key={column.label}
              aria-label={`${column.label} footer navigation`}
              className="min-w-0"
            >
              <h2 className="mb-6 text-sm font-extrabold tracking-wide text-white">
                {column.label}
              </h2>

              <ul className="space-y-3.5">
                {column.items.map(([title, to]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group inline-flex items-center gap-1.5 text-sm leading-6 text-slate-300 transition-colors duration-200 hover:text-sky-300 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                    >
                      <span>{title}</span>

                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="shrink-0 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Legal Column */}
          <nav
            aria-label="Legal and policy footer navigation"
            className="min-w-0"
          >
            <h2 className="mb-6 text-sm font-extrabold tracking-wide text-white">
              Legal & Policies
            </h2>

            <ul className="space-y-3.5">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm leading-6 text-slate-300 transition-colors duration-200 hover:text-sky-300 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="shrink-0 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center md:flex-row md:text-left">

          {/* Copyright */}
          <p className="text-xs leading-6 text-slate-400">
            © {year} MetaLink. Concept website. All rights reserved.
          </p>

          {/* Demo Disclaimer */}
          <div className="flex max-w-xl items-start gap-2 text-xs leading-6 text-slate-400 md:items-center">
            <ShieldCheck
              size={15}
              className="mt-1 shrink-0 text-sky-400 md:mt-0"
            />

            <span>
              Demonstration website. Services, packages and
              pricing are subject to official confirmation.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
