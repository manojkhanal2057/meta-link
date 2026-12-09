export default function SectionHeading({ eyebrow, title, description, center = false }) {
  return <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
    {eyebrow && <div className="mb-3 text-xs font-black uppercase tracking-[.22em] text-brand">{eyebrow}</div>}
    <h2 className="text-[27px] font-black leading-[1.18] tracking-[-.04em] text-navy sm:text-[32px] lg:text-[36px]">{title}</h2>
    {description && <p className="mt-4 text-[15px] leading-7 text-slate-600">{description}</p>}
  </div>;
}
