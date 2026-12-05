export default function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="space-y-2">
      <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">
        {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-relaxed text-slate-400">{description}</p> : null}
    </div>
  );
}
