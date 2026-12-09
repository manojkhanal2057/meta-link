import { Link } from 'react-router-dom';
import { Wifi } from 'lucide-react';
export default function Brand({ light = false }) {
  return <Link to="/" aria-label="MetaLink homepage" className="inline-flex shrink-0 items-center gap-2.5">
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white shadow-[0_7px_20px_rgba(237,38,56,.2)]"><Wifi size={25} strokeWidth={3} /></span>
    <span className={`text-[22px] font-black leading-none tracking-[-.06em] ${light ? 'text-white' : 'text-navy'}`}>Meta<span className="text-brand">Link</span></span>
  </Link>;
}
