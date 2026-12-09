
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  HeartHandshake,
  Lightbulb,
  MessageSquare,
  Send,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: BookOpen,
    title: "Continuous Learning",
    text: "Explore opportunities to grow your technical and professional skills.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    text: "Be part of a team-oriented environment focused on meaningful work.",
  },
  {
    icon: Lightbulb,
    title: "Technology & Innovation",
    text: "Discover roles involving networking, customer experience and digital solutions.",
  },
  {
    icon: HeartHandshake,
    title: "Community Impact",
    text: "Explore how connectivity can support people and local businesses.",
  },
];

const steps = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Explore Openings",
    text: "Review available vacancies and find a suitable position.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Prepare Your Application",
    text: "Review the requirements and prepare your CV and supporting information.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Submit Application",
    text: "Use the official submission process once applications are enabled.",
  },
  {
    number: "04",
    icon: MessageSquare,
    title: "Selection Process",
    text: "Shortlisted candidates may be contacted for further assessment.",
  },
];

const faqs = [
  {
    question: "How can I apply for a job at MetaLink?",
    answer:
      "Browse vacancies and review the position details. The current application form is a frontend demonstration; actual submissions will be enabled after backend integration.",
  },
  {
    question: "Can I apply for multiple positions?",
    answer:
      "Application rules for multiple positions will be confirmed when official recruitment policies are published.",
  },
  {
    question: "What documents are required?",
    answer:
      "Required documents depend on the position. Review the specific vacancy details and any official recruitment instructions.",
  },
  {
    question: "How will I know if I am shortlisted?",
    answer:
      "The official shortlisting and communication process has not yet been confirmed. It will be published alongside verified vacancies.",
  },
];

export default function CareersExtras() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Career Benefits */}
      <section
        id="career-benefits"
        className="section-space bg-white"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#087db5]">
              LIFE AT METALINK
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              Grow your career with purpose.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore the values and professional
              experiences we envision for the
              MetaLink workplace.
            </p>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="group rounded-[26px] border border-[#dcecf5] bg-[#f7fbff] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-lg font-black text-navy">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Process */}
      <section
        id="recruitment-process"
        className="section-space bg-[#edf7fd]"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#087db5]">
              RECRUITMENT JOURNEY
            </span>

            <h2 className="mt-4 text-3xl font-black text-navy sm:text-4xl">
              Your next step starts here.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              An overview of the proposed
              recruitment journey.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map(({ icon: Icon, number, title, text }) => (
              <article
                key={number}
                className="relative rounded-[26px] border border-[#dcecf5] bg-white p-7 shadow-sm"
              >
                <span className="absolute right-6 top-5 text-3xl font-black text-[#dbeef8]">
                  {number}
                </span>

                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087db5]">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-lg font-black text-navy">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            The final recruitment procedure will
            follow official MetaLink hiring policies.
          </p>
        </div>
      </section>

      {/* Career FAQs */}
      <section className="section-space bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
              CAREER SUPPORT
            </span>

            <h2 className="mt-4 text-3xl font-black text-navy sm:text-4xl">
              Questions about careers?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Find answers about vacancies,
              application requirements and the
              recruitment process.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#dcecf5] bg-[#f7fbff]"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`career-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-sm font-bold text-navy"
                  >
                    {faq.question}

                    <ChevronDown
                      size={19}
                      className={`shrink-0 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {openFaq === index && (
                  <p
                    id={`career-faq-${index}`}
                    className="px-6 pb-6 text-sm leading-7 text-slate-600"
                  >
                    {faq.answer}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-r from-[#082d50] to-[#075c92] px-7 py-12 text-white sm:px-12 lg:px-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-sky-300">
                  YOUR FUTURE STARTS HERE
                </span>

                <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                  Explore opportunities at MetaLink.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
                  Review available openings or contact
                  the team for general career inquiries.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#career-openings"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#082d50] transition hover:bg-sky-100"
                >
                  View Vacancies
                  <ArrowRight size={17} />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Contact Us
                  <Send size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
