import { useState } from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Coverage() {
  const [location, setLocation] = useState('');
  const [checked, setChecked] = useState(false);
  return <section id="coverage" className="relative z-10 py-6 px-4 sm:px-6"><div className="container-page rounded-[26px] border border-slate-100 bg-white p-6 shadow-lift md:p-9"><div className="grid items-center gap-6 lg:grid-cols-[.95fr_1.2fr]">
    <div className="flex items-start gap-4"><div className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-red-50 p-3 text-brand"><MapPin size={27}/></div><div><h2 className="text-xl font-black tracking-tight text-navy">Looking for internet in your area?</h2><p className="mt-1 text-sm leading-6 text-slate-500">Tell us your location and request a coverage check.</p></div></div>
    <form onSubmit={e => { e.preventDefault(); setChecked(true); }} className="flex flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="coverage-location">Your area or municipality</label><div className="relative flex-1"><MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/><input required id="coverage-location" value={location} onChange={e => { setLocation(e.target.value); setChecked(false); }} placeholder="Enter your area or municipality" className="h-[52px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none focus:border-skybrand focus:ring-2 focus:ring-skybrand/10"/></div><button className="btn-primary justify-center" type="submit"><Search size={17}/> Check coverage</button></form>
    {checked && <div role="status" className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-950 lg:col-start-2">Live coverage data is not connected yet. For <strong>{location}</strong>, <Link className="font-bold underline" to={`/contact?area=${encodeURIComponent(location)}`}>send a coverage inquiry <ArrowRight size={13} className="inline"/></Link>.</div>}
  </div></div></section>;
}
