export default function SocialIconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300"
    >
      {children}
    </a>
  );
}
