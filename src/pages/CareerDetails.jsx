import { useRef, useState, useEffect } from "react";

import { Link, useParams, useSearchParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  Send,
  UploadCloud,
  Users,
  Wallet,
} from "lucide-react";

import { vacancies } from "../data/careers";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf5fc] text-[#087db5]">
        <Icon size={19} />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-bold text-navy">{value}</p>
      </div>
    </div>
  );
}

function DetailsSection({ title, items }) {
  if (!items?.length) return null;

  return (
    <section className="mt-8 border-t border-slate-100 pt-8">
      <h2 className="text-xl font-black text-navy">{title}</h2>

      <ul className="mt-5 space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-7 text-slate-600"
          >
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#0785c6]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CareerDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const job = vacancies.find((item) => String(item.id) === id);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    coverLetter: "",
    consent: false,
  });

  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const applicationRef = useRef(null);

  useEffect(() => {
    if (searchParams.get("apply") !== "1") return;

    const frame = requestAnimationFrame(() => {
      applicationRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [searchParams]);

  const change = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  if (!job) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-black text-navy">Vacancy not found</h1>

        <p className="mt-4 text-slate-600">
          The requested career opportunity is unavailable.
        </p>

        <Link to="/careers" className="btn-primary mt-7">
          View Careers <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  const expired =
    Boolean(job.deadline) && new Date(`${job.deadline}T23:59:59`) < new Date();

  const scrollToApplication = () => {
    applicationRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const submit = (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    if (!ALLOWED_EXTENSIONS.test(resume.name) || resume.size > MAX_FILE_SIZE) {
      setError("Only PDF, DOC or DOCX files up to 5 MB are allowed.");
      return;
    }

    if (!form.consent) {
      setError("Please accept the consent checkbox.");
      return;
    }

    if (expired) {
      setError("The application deadline has passed.");
      return;
    }

    // Frontend demo only.
    // No information or resume is sent to a server.
    setNotice(
      "Form validation passed. This is a demo only. " +
        "Your application has NOT been submitted.",
    );
  };

  return (
    <main className="bg-[#f3f8fc]">
      {/* Compact Job Banner */}
      <section className="career-detail-banner text-white">
        <div className="container-page py-12 sm:py-14">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Careers
          </Link>

          <p className="mt-7 text-xs font-black uppercase tracking-[.2em] text-sky-300">
            CAREERS AT METALINK
          </p>

          <h1 className="mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
            {job.title}
          </h1>

          <p className="mt-3 text-sm text-slate-200">
            {job.department} · {job.location}
          </p>

          {job.isDemo && (
            <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              Demo vacancy — Not an actual opening
            </span>
          )}
        </div>
      </section>

      <div className="container-page py-12 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_310px]">
          {/* Full Job Details */}
          <article className="min-w-0 rounded-[26px] border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
                  Job Opportunity
                </span>

                <h2 className="mt-2 text-2xl font-black text-navy">
                  Vacancy Details
                </h2>
              </div>

              <span className="rounded-full bg-[#eaf5fc] px-4 py-2 text-xs font-bold text-[#087db5]">
                {expired ? "Closed" : job.isDemo ? "Demo" : "Open"}
              </span>
            </div>

            <div className="mt-8 grid gap-7 border-y border-slate-100 py-8 sm:grid-cols-2">
              <InfoItem
                icon={CalendarDays}
                label="Application Deadline"
                value={job.deadline || "Not specified"}
              />
              <InfoItem
                icon={Users}
                label="Number of Vacancies"
                value={job.numberOfPositions || "Not specified"}
              />
              <InfoItem
                icon={BriefcaseBusiness}
                label="Job Level"
                value={job.level || "Not specified"}
              />
              <InfoItem
                icon={Clock3}
                label="Employment Type"
                value={job.type}
              />
              <InfoItem
                icon={MapPin}
                label="Job Location"
                value={job.location}
              />
              <InfoItem
                icon={Wallet}
                label="Salary"
                value={job.salary || "Not disclosed"}
              />
            </div>

            <section className="mt-8">
              <h2 className="text-xl font-black text-navy">Job Description</h2>
              <p className="mt-4 text-sm leading-8 text-slate-600">
                {job.description}
              </p>
            </section>

            {job.experience && (
              <section className="mt-8">
                <h2 className="text-xl font-black text-navy">Experience</h2>
                <p className="mt-3 text-sm text-slate-600">{job.experience}</p>
              </section>
            )}

            <DetailsSection
              title="Minimum Qualifications"
              items={job.qualifications}
            />

            <DetailsSection
              title="Required Skills & Knowledge"
              items={job.requirements}
            />

            <DetailsSection
              title="Duties & Responsibilities"
              items={job.responsibilities}
            />

            <DetailsSection
              title="Benefits & Opportunities"
              items={job.benefits}
            />

            <div className="mt-10 border-t border-slate-100 pt-8">
              <button
                type="button"
                onClick={scrollToApplication}
                disabled={expired}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                Apply Now <ArrowRight size={18} />
              </button>
            </div>
          </article>

          {/* Desktop Sidebar */}
          <aside className="rounded-[26px] bg-[#082d50] p-7 text-white lg:sticky lg:top-28">
            <BriefcaseBusiness size={30} className="text-sky-300" />

            <h3 className="mt-5 text-xl font-black">Your next opportunity</h3>

            <p className="mt-4 text-sm leading-7 text-slate-200">
              Explore the position, review the requirements and prepare your
              application.
            </p>

            <div className="mt-7 rounded-xl border border-white/15 bg-white/10 p-4">
              <p className="text-xs text-slate-300">Application Deadline</p>
              <p className="mt-2 font-bold">
                {job.deadline || "Not specified"}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToApplication}
              disabled={expired}
              className="btn-primary mt-7 w-full disabled:opacity-50"
            >
              Apply for this Position
              <ArrowRight size={17} />
            </button>

            {job.isDemo && (
              <p className="mt-4 text-xs leading-6 text-amber-200">
                This example vacancy is for interface testing only.
              </p>
            )}
          </aside>
        </div>

        {/* Application Form */}
        <section
          id="apply"
          ref={applicationRef}
          className="mt-10 scroll-mt-28 rounded-[26px] border border-slate-100 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#e7f4fc] text-[#087db5]">
              <FileText size={25} />
            </div>

            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#0785c6]">
                Job Application
              </span>

              <h2 className="mt-2 text-2xl font-black text-navy sm:text-3xl">
                Apply for {job.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Complete the form below. Online submission will be enabled after
                backend integration.
              </p>
            </div>
          </div>

          {expired ? (
            <p className="mt-8 rounded-xl bg-amber-50 p-5 text-sm font-semibold text-amber-900">
              Applications for this vacancy are closed.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-9 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="field-label">
                  Full Name *
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={change}
                    className="field-input"
                    placeholder="Your full name"
                  />
                </label>

                <label className="field-label">
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={change}
                    className="field-input"
                    placeholder="you@example.com"
                  />
                </label>

                <label className="field-label">
                  Phone Number *
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[+0-9() -]{7,20}"
                    value={form.phone}
                    onChange={change}
                    className="field-input"
                    placeholder="Your contact number"
                  />
                </label>

                <label className="field-label">
                  Address *
                  <input
                    name="address"
                    required
                    value={form.address}
                    onChange={change}
                    className="field-input"
                    placeholder="City / Municipality"
                  />
                </label>
              </div>

              <label className="field-label">
                Cover Letter / Why are you suitable?
                <textarea
                  name="coverLetter"
                  rows={5}
                  value={form.coverLetter}
                  onChange={change}
                  className="field-input resize-y"
                  placeholder="Tell us about your experience and interest in this role..."
                />
              </label>

              <div>
                <label
                  htmlFor="resume-upload"
                  className="block text-xs font-bold text-navy"
                >
                  Upload Resume / CV *
                </label>

                <label
                  htmlFor="resume-upload"
                  className="mt-3 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-[#bfddeb] bg-[#f5faff] p-8 text-center transition hover:border-[#0785c6]"
                >
                  <UploadCloud size={35} className="text-[#087db5]" />

                  <span className="mt-3 text-sm font-bold text-navy">
                    {resume ? resume.name : "Click to select your CV"}
                  </span>

                  <span className="mt-2 text-xs text-slate-500">
                    PDF, DOC, DOCX — Maximum 5 MB
                  </span>

                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    className="sr-only"
                    onChange={(e) => {
                      setResume(e.target.files?.[0] || null);
                      setError("");
                      setNotice("");
                    }}
                  />
                </label>
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={form.consent}
                  onChange={change}
                  className="mt-1 h-4 w-4 accent-[#087db5]"
                />
                I agree to the processing of my personal information for
                recruitment purposes, subject to the published privacy policy.
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700"
                >
                  {error}
                </p>
              )}

              {notice && (
                <p
                  role="status"
                  className="rounded-xl bg-amber-50 p-4 text-sm font-semibold text-amber-900"
                >
                  {notice}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-5 border-t border-slate-100 pt-7">
                <p className="text-xs leading-6 text-slate-500">
                  Frontend demo: no personal data is currently transmitted or
                  stored.
                </p>

                <button type="submit" className="btn-primary">
                  Validate Application
                  <Send size={17} />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
