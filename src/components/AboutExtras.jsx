
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  Network,
  ShieldCheck,
  Target,
  Users,
  Wifi,
} from "lucide-react";

import {
  companyProfile,
  companyFocus,
  teamMembers,
  companyMilestones,
} from "../data/about";

const valueIcons = {
  "customer-focus": Users,
  innovation: Lightbulb,
  transparency: ShieldCheck,
  community: HeartHandshake,
};

export function AboutIntroduction() {
  return (
    <section
      id="introduction"
      className="section-space bg-white"
    >
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        {/* Illustration */}
        <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#e8f6ff] via-[#c9e9fa] to-[#8fc8ec] p-8 sm:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/70" />
          <div className="absolute -bottom-24 -left-14 h-64 w-64 rounded-full bg-white/20" />

          <div className="relative flex min-h-[310px] items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full border border-white/70" />
            <div className="absolute h-52 w-52 rounded-full border border-white/70" />

            <div className="relative grid h-44 w-44 place-items-center rounded-[40px] bg-[#082d50] text-white shadow-[0_25px_70px_rgba(5,49,82,.25)]">
              <Network size={95} strokeWidth={1.4} />
            </div>

            <div className="absolute bottom-0 left-0 rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-lg">
              <p className="text-xs font-black text-[#087db5]">
                METALINK
              </p>
              <p className="mt-1 text-sm font-bold text-navy">
                Your World, Connected.
              </p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div>
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            {companyProfile.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl">
            {companyProfile.title}
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
            {companyProfile.introduction}
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-600">
            {companyProfile.description}
          </p>

          <div className="mt-7 space-y-4">
            {[
              "Customer-focused digital experience",
              "Home and business connectivity",
              "Local-first service vision",
            ].map((text) => (
              <div
                key={text}
                className="flex items-center gap-3 text-sm font-semibold text-slate-700"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-[#0785c6]"
                />
                {text}
              </div>
            ))}
          </div>

          <Link
            to="/services"
            className="btn-primary mt-9"
          >
            Explore Our Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MissionVisionValues() {
  return (
    <section
      id="mission-vision"
      className="section-space bg-[#edf7fd]"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            OUR PURPOSE
          </span>

          <h2 className="mt-4 text-3xl font-black text-navy sm:text-4xl">
            Guided by a bigger vision.
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            The principles shaping our approach to connectivity.
          </p>
        </div>

        <div className="mt-11 grid gap-6 lg:grid-cols-2">
          {[
            {
              icon: Target,
              label: "Our Mission",
              text: companyProfile.mission,
            },
            {
              icon: Eye,
              label: "Our Vision",
              text: companyProfile.vision,
            },
          ].map(({ icon: Icon, label, text }) => (
            <article
              key={label}
              className="relative overflow-hidden rounded-[28px] border border-[#dcecf5] bg-white p-8 shadow-sm sm:p-10"
            >
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#edf7fd]" />

              <div className="relative">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                  <Icon size={30} />
                </div>

                <h3 className="mt-7 text-2xl font-black text-navy">
                  {label}
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-600">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Core Values */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-black text-navy sm:text-3xl">
            Our Core Values
          </h3>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {companyProfile.values.map((value) => {
              const Icon =
                valueIcons[value.id] || Compass;

              return (
                <article
                  key={value.id}
                  className="rounded-[25px] border border-[#dcecf5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e9f5fd] text-[#087db5]">
                    <Icon size={26} />
                  </div>

                  <h4 className="mt-6 text-lg font-black text-navy">
                    {value.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompanyFocus() {
  const focusIcons = {
    residential: Wifi,
    business: Building2,
    services: Network,
  };

  return (
    <section
      id="what-we-do"
      className="section-space bg-white"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            WHAT WE DO
          </span>

          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Connectivity for every possibility.
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Explore the areas of connectivity represented
            in the MetaLink service concept.
          </p>
        </div>

        <div className="mt-11 grid gap-6 lg:grid-cols-3">
          {companyFocus.map((item) => {
            const Icon =
              focusIcons[item.id] || Network;

            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-[28px] border border-[#dcecf5] bg-[#f7fbff] p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-[#087db5] shadow-sm">
                  <Icon size={30} />
                </div>

                <h3 className="mt-7 text-xl font-black text-navy">
                  {item.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <Link
                  to={item.link}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#087db5] hover:underline"
                >
                  {item.linkText}
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LeadershipTeam() {
  return (
    <section
      id="our-team"
      className="section-space bg-[#edf7fd]"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            OUR PEOPLE
          </span>

          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">
            Meet the people behind MetaLink.
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Team and leadership profiles will appear here
            when official information is available.
          </p>
        </div>

        {teamMembers.length === 0 ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-[28px] border border-[#dcecf5] bg-white px-7 py-12 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
              <Users size={30} />
            </div>

            <h3 className="mt-6 text-xl font-black text-navy">
              Team profiles coming soon
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Verified names, roles and photographs
              can be published here in the future.
            </p>
          </div>
        ) : (
          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="overflow-hidden rounded-[26px] bg-white shadow-sm"
              >
                <div className="aspect-[4/3] bg-[#dcecf5]">
                  {member.photo && (
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-black text-navy">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#087db5]">
                    {member.position}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function CompanyJourney() {
  return (
    <section
      id="our-journey"
      className="section-space bg-white"
    >
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
              OUR JOURNEY
            </span>

            <h2 className="mt-4 text-3xl font-black text-navy sm:text-4xl">
              Building for the future.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              Every meaningful journey begins with
              a clear purpose. Our company timeline
              will highlight verified achievements,
              milestones and developments as they occur.
            </p>

            <Link
              to="/contact"
              className="btn-primary mt-8"
            >
              Get in Touch <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-[28px] bg-[#f0f8fd] p-7 sm:p-9">
            {companyMilestones.length === 0 ? (
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-[#087db5]">
                  <Compass size={27} />
                </div>

                <div>
                  <h3 className="text-xl font-black text-navy">
                    Our journey is taking shape.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Official launch dates and company
                    achievements will be added after
                    verification.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-7">
                {companyMilestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className="border-l-2 border-[#087db5] pl-6"
                  >
                    <span className="text-sm font-black text-[#087db5]">
                      {milestone.year}
                    </span>

                    <h3 className="mt-2 text-lg font-black text-navy">
                      {milestone.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CommunityVision() {
  return (
    <section className="section-space bg-[#edf7fd]">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="rounded-[30px] bg-[#082d50] p-9 text-white sm:p-12">
          <HeartHandshake
            size={43}
            className="text-sky-300"
          />

          <h2 className="mt-7 text-3xl font-black leading-tight sm:text-4xl">
            Stronger connections.
            <br />
            Stronger communities.
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-8 text-slate-200">
            Our long-term vision includes exploring
            opportunities to support digital learning,
            local entrepreneurship and greater access
            to connectivity.
          </p>
        </div>

        <div>
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#087db5]">
            COMMUNITY & DIGITAL INCLUSION
          </span>

          <h2 className="mt-4 text-3xl font-black text-navy sm:text-4xl">
            Technology should bring people closer.
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-600">
            Digital connectivity can create new
            possibilities for education, business,
            communication and community development.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-600">
            As MetaLink develops, confirmed community
            initiatives and partnerships can be
            featured here.
          </p>

          <Link
            to="/contact"
            className="btn-primary mt-8"
          >
            Explore Collaboration
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AboutCTA() {
  return (
    <section className="bg-white py-16">
      <div className="container-page">
        <div className="rounded-[30px] bg-gradient-to-r from-[#082d50] to-[#075c92] px-7 py-12 text-white sm:px-12 lg:px-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-black uppercase tracking-[.2em] text-sky-300">
                CONNECT WITH METALINK
              </span>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Let's build a connected future.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
                Explore our services, career opportunities
                or collaboration possibilities.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Careers <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="btn-primary"
              >
                Contact Us <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
