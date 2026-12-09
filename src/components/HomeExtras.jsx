import { ArrowRight, BookOpen, Building2, CheckCircle2, CircleHelp, Cloud, Headphones, HeartHandshake, Laptop, MapPin, MonitorPlay, Play, Router, ShieldCheck, Smartphone, Sparkles, Tv, Users, Wifi, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArrowLink = ({ to, children, light = false }) => (
  <Link to={to} className={`inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 ${light ? 'bg-white text-navy hover:bg-sky-50' : 'bg-[#ffc83d] text-[#082b4c] hover:bg-[#ffda69]'}`}>
    {children}<ArrowRight size={16}/>
  </Link>
);

export function PartnerStrip() {
  const partners = ['CONNECTED HOMES', 'SMART WI-FI', 'DIGITAL LEARNING', 'BUSINESS NETWORKS', 'LOCAL SUPPORT'];
  return <section aria-label="Our connectivity focus" className="border-b border-slate-100 bg-white py-8">
    <div className="container-page">
      <p className="mb-5 text-center text-[11px] font-extrabold uppercase tracking-[.22em] text-slate-400">Built around the way Nepal connects</p>
      <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-3 lg:grid-cols-5">
        {partners.map((name) => <span key={name} className="rounded-xl border border-slate-100 px-3 py-4 text-[11px] font-black tracking-[.08em] text-slate-500">{name}</span>)}
      </div>
    </div>
  </section>;
}

const offers = [
  { eyebrow: 'MetaLink for Business', title: 'Office-ready internet. Team-ready Wi-Fi.', text: 'Design a network for your workspace with business connectivity, managed Wi-Fi inquiries, and room to grow.', icon: Building2, to: '/business', dark: true },
  { eyebrow: 'Whole-home Wi-Fi', title: 'A stronger signal in every corner.', text: 'Explore router placement, better coverage, and Wi-Fi options that suit the shape of your home.', icon: Router, to: '/services', dark: false },
  { eyebrow: 'Smarter Connectivity', title: 'Less buffering. More doing.', text: 'Make video calls, online classes, entertainment, and everyday browsing feel simple.', icon: Wifi, to: '/plans', dark: false },
];

export function FeaturedSolutions() {
  return <section className="bg-white py-16 sm:py-20">
    <div className="container-page space-y-9">
      {offers.map(({ eyebrow, title, text, icon: Icon, to, dark }, i) => <article key={title} className={`grid items-center gap-8 overflow-hidden rounded-[30px] p-7 sm:p-10 lg:grid-cols-2 lg:p-12 ${dark ? 'bg-navy text-white' : 'bg-[#edf7fe] text-navy'}`}>
        <div className={i % 2 ? 'lg:order-2' : ''}>
          <span className={`text-xs font-black uppercase tracking-[.18em] ${dark ? 'text-sky-300' : 'text-[#087cba]'}`}>{eyebrow}</span>
          <h2 className="mt-4 max-w-lg text-3xl font-black leading-tight tracking-[-.045em] sm:text-4xl">{title}</h2>
          <p className={`mt-5 max-w-lg text-sm leading-7 ${dark ? 'text-slate-200' : 'text-slate-600'}`}>{text}</p>
          <div className="mt-7"><ArrowLink to={to}>Explore solutions</ArrowLink></div>
        </div>
        <div className={`${i % 2 ? 'lg:order-1' : ''} flex min-h-[260px] items-center justify-center`}>
          <div className={`relative grid h-[250px] w-[250px] place-items-center rounded-full border-[16px] ${dark ? 'border-[#16517f] bg-[#0e4b78]' : 'border-white bg-[#ccecff]'}`}>
            <span className="absolute inset-[-40px] rounded-full border border-dashed border-sky-400/40"/>
            <Icon size={105} strokeWidth={1.4} className={dark ? 'text-sky-300' : 'text-[#0674b4]'}/>
            <span className={`absolute -bottom-4 -right-8 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-black shadow-soft ${dark ? 'bg-white text-navy' : 'bg-navy text-white'}`}><Zap size={15}/> Better connections</span>
          </div>
        </div>
      </article>)}
    </div>
  </section>;
}

export function Entertainment() {
  return <section className="bg-[#dff3ff] py-16 sm:py-20">
    <div className="container-page">
      <div className="mb-10 max-w-2xl"><span className="text-xs font-black uppercase tracking-widest text-[#007db9]">Entertainment & digital life</span><h2 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">More than an internet connection.</h2><p className="mt-4 text-sm leading-7 text-slate-600">Make space for streaming, learning, and the things your whole family loves.</p></div>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <article className="relative overflow-hidden rounded-[30px] bg-white p-8 sm:p-10">
          <div className="relative z-10 max-w-sm"><span className="text-xs font-black uppercase tracking-widest text-[#087fbc]">Home entertainment</span><h3 className="mt-4 text-3xl font-black text-navy">Movie nights start with better Wi-Fi.</h3><p className="mt-4 text-sm leading-7 text-slate-600">Explore a connected entertainment setup for TVs, tablets, and the entire family. Streaming subscriptions are not included unless separately confirmed.</p><div className="mt-7"><ArrowLink to="/plans">View internet plans</ArrowLink></div></div>
          <div aria-hidden="true" className="mt-10 flex h-[180px] items-center justify-center rounded-3xl bg-gradient-to-tr from-[#052846] via-[#116594] to-[#7bd4ff] lg:absolute lg:bottom-[-30px] lg:right-[-25px] lg:mt-0 lg:h-[270px] lg:w-[42%] lg:rotate-[-9deg]"><MonitorPlay size={110} strokeWidth={1.2} className="text-white"/></div>
        </article>
        <article className="flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#06385f] p-8 text-white sm:p-10">
          <div><span className="text-xs font-black uppercase tracking-widest text-sky-300">Digital lifestyle</span><h3 className="mt-4 text-3xl font-black">Play, learn, watch, repeat.</h3><p className="mt-4 text-sm leading-7 text-slate-200">One home connection can support many everyday digital experiences.</p></div>
          <div className="my-9 grid grid-cols-3 gap-3">{[Tv, Play, Laptop].map((Icon, i) => <div key={i} className="grid aspect-square place-items-center rounded-2xl bg-white/10"><Icon size={30}/></div>)}</div>
          <ArrowLink to="/services" light>Explore services</ArrowLink>
        </article>
      </div>
    </div>
  </section>;
}

const helpItems = [
  { icon: Headphones, title: 'Get help faster', text: 'Find answers to common connection and service questions.', to: '/support', action: 'Visit support' },
  { icon: Smartphone, title: 'Manage your connection', text: 'Explore how a future self-service portal could simplify requests.', to: '/contact', action: 'Send an inquiry' },
  { icon: BookOpen, title: 'Find your ideal speed', text: 'Learn how to choose a package for your household.', to: '/plans', action: 'Compare packages' },
];

export function SupportCards() {
  return <section className="bg-[#e5f5fe] py-16 sm:py-20"><div className="container-page">
    <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><span className="text-xs font-black uppercase tracking-widest text-[#007db9]">Here for you</span><h2 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">Support for every step.</h2></div><Link className="inline-flex items-center gap-2 text-sm font-black text-[#076caa]" to="/support">Browse help center <ArrowRight size={17}/></Link></div>
    <div className="grid gap-5 md:grid-cols-3">{helpItems.map(({icon:Icon,title,text,to,action}) => <article key={title} className="flex flex-col rounded-[25px] bg-white p-7 shadow-soft"><div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-[#e7f5fc] text-[#007fb8]"><Icon size={31}/></div><h3 className="text-xl font-black text-navy">{title}</h3><p className="mb-7 mt-3 flex-1 text-sm leading-7 text-slate-600">{text}</p><Link to={to} className="inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#0872ad]">{action}<ArrowRight size={16}/></Link></article>)}</div>
  </div></section>;
}

export function TrustAndStories() {
  const principles = [
    { icon: HeartHandshake, title: 'People first', text: 'Clear communication and helpful support.' },
    { icon: MapPin, title: 'Local focus', text: 'Designed with Sudurpashchim communities in mind.' },
    { icon: ShieldCheck, title: 'Transparent plans', text: 'Straightforward information before you subscribe.' },
    { icon: Users, title: 'Made to grow', text: 'Residential and business options in one place.' },
  ];
  return <section className="bg-white py-16 sm:py-20"><div className="container-page">
    <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]"><div><span className="text-xs font-black uppercase tracking-widest text-[#087fbc]">Why connect with us</span><h2 className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl">Internet should feel simple and human.</h2><p className="mt-5 text-sm leading-7 text-slate-600">These are the values guiding the MetaLink website concept. Verified business milestones and customer counts can be added once available.</p><div className="mt-7"><ArrowLink to="/about">About MetaLink</ArrowLink></div></div>
    <div className="grid gap-4 sm:grid-cols-2">{principles.map(({icon:Icon,title,text}) => <div key={title} className="rounded-[23px] border border-[#deedf6] bg-[#f4faff] p-6"><Icon size={27} className="text-[#087fbc]"/><h3 className="mt-5 text-lg font-black text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div></div>
    <div className="mt-12 grid gap-5 lg:grid-cols-2"><article className="rounded-[28px] bg-[#e5f5fe] p-8 sm:p-10"><span className="text-xs font-black uppercase tracking-widest text-[#087fbc]">Community connection</span><h3 className="mt-3 text-2xl font-black text-navy">Connecting homes, learning, and local opportunity.</h3><p className="mt-4 text-sm leading-7 text-slate-600">A place for future community stories, network expansion announcements, and verified local updates.</p><Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[#0872ad]">Our story <ArrowRight size={16}/></Link></article>
    <article className="rounded-[28px] bg-navy p-8 text-white sm:p-10"><span className="text-xs font-black uppercase tracking-widest text-sky-300">Your voice matters</span><h3 className="mt-3 text-2xl font-black">Help us build a better experience.</h3><p className="mt-4 text-sm leading-7 text-slate-200">We will showcase real customer feedback here only after collecting permission and verifying testimonials.</p><div className="mt-7"><ArrowLink to="/contact">Share your feedback</ArrowLink></div></article></div>
  </div></section>;
}

export function ClosingPlansCTA() {
  return <section className="overflow-hidden bg-[#dff3ff] py-20"><div className="container-page relative flex min-h-[300px] flex-col items-center justify-center text-center"><div className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-dashed border-[#7dc9ed] sm:h-[410px] sm:w-[410px]"/><div className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-[#a3d7ef] sm:h-[290px] sm:w-[290px]"/><div className="relative"><Sparkles className="mx-auto text-[#007db9]" size={32}/><h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-navy sm:text-4xl">Find a speed that fits your life.</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-600">Compare sample packages, then request coverage and final pricing confirmation.</p><div className="mt-7 flex justify-center"><ArrowLink to="/plans">View all plans</ArrowLink></div></div></div></section>;
}
