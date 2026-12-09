import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  FileText,
  Gift,
  Headphones,
  HeartHandshake,
  HelpCircle,
  Layers,
  MapPinned,
  Network,
  Router,
  Server,
  ShieldCheck,
  Tv,
  UserRound,
  Users,
  Wifi,
} from "lucide-react";

const iconMap = {
  wifi: Wifi,
  tv: Tv,
  router: Router,
  gift: Gift,
  building: Building2,
  headphones: Headphones,
  network: Network,
  server: Server,
  shield: ShieldCheck,
  heart: HeartHandshake,
  users: Users,
  layers: Layers,
  briefcase: BriefcaseBusiness,
  file: FileText,
  user: UserRound,
  credit: CreditCard,
  help: HelpCircle,
  map: MapPinned,
};

function MenuCard({ item, featured = false, onNavigate }) {
  const Icon = iconMap[item.icon] || Wifi;
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className={`group flex h-full flex-col rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-offset-2 ${featured ? "border-sky-200 bg-gradient-to-br from-[#ecf8ff] to-white" : "border-[#d8eafb] bg-white hover:border-sky-300"}`}
    >
      <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#e7f4ff] text-[#0665ac] group-hover:bg-[#0865ad] group-hover:text-white">
        <Icon size={23} strokeWidth={1.9} />
      </span>
      <h3 className="text-[16px] font-extrabold text-[#173957]">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-[13px] leading-6 text-slate-600">
        {item.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-[#0069b5]">
        {item.action}{" "}
        <ArrowRight
          size={15}
          className="transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

export default function MegaMenu({ item, onNavigate, panelId }) {
  if (!item) return null;
  return (
    <div
      id={panelId}
      role="region"
      aria-label={`${item.label} menu`}
      className="mega-panel absolute left-1/2 top-full z-50 w-[min(1180px,calc(100vw-32px))] -translate-x-1/2 rounded-b-[22px] border border-t-0 border-[#dceafa] bg-white p-5 shadow-[0_26px_70px_rgba(2,36,76,.18)] lg:p-7"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[.23em] text-[#1583c7]">
            Explore MetaLink
          </span>
          <h2 className="mt-1 text-xl font-black text-[#153753]">
            {item.label === "SME"
              ? "Small & Medium Business"
              : `${item.label} Solutions`}
          </h2>
        </div>
        <Link
          onClick={onNavigate}
          to={item.to}
          className="hidden items-center gap-2 rounded-full bg-[#e8f5ff] px-4 py-2 text-[12px] font-extrabold text-[#0769ae] hover:bg-[#d7edfc] sm:flex"
        >
          Explore all <ArrowRight size={15} />
        </Link>
      </div>
      {item.kind === "enterprise" ? (
        <div className="grid gap-4 lg:grid-cols-3">
          {item.columns.map((col) => {
            const Icon = iconMap[col.icon] || Network;
            return (
              <section
                key={col.title}
                className="rounded-2xl border border-[#d8eafb] bg-[#f8fcff] p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e4f2fd] text-[#0068b4]">
                    <Icon size={21} />
                  </span>
                  <h3 className="font-extrabold text-[#193b59]">{col.title}</h3>
                </div>
                <div className="space-y-1">
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      onClick={onNavigate}
                      to={link.to}
                      className="group flex items-center justify-between gap-2 rounded-lg px-2 py-3 text-[13px] font-semibold text-slate-600 hover:bg-white hover:text-[#0069b5]"
                    >
                      {link.label}{" "}
                      <ArrowRight
                        size={15}
                        className="shrink-0 opacity-60 group-hover:translate-x-1"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div
          className={`grid gap-4 ${item.cards.length === 2 ? "md:grid-cols-2" : item.cards.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}
        >
          {item.cards.map((card) => (
            <MenuCard
              key={card.title}
              item={card}
              featured={card.featured}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
      {item.id === "enterprise" && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eaf6ff] px-5 py-3 text-[13px] font-bold text-[#173957]">
          Need a tailored connectivity solution?
          <Link
            to="/contact"
            onClick={onNavigate}
            className="inline-flex items-center gap-2 text-[#0069b5]"
          >
            Request an assessment <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}
