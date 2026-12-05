import { Mail, MapPin, Phone, Send } from "lucide-react";
import { portfolioData } from "../data/portfolio.js";
import { useContactForm } from "../hooks/useContactForm.js";
import SocialIconLink from "../components/SocialIconLink.jsx";
import { Github, Linkedin } from "lucide-react";

function ContactLink({ href, label, value, icon: Icon, accent = "text-cyan-400" }) {
  return (
    <a href={href} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/40">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 ${accent}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="block truncate text-sm font-medium text-slate-100 group-hover:text-cyan-200">{value}</span>
      </span>
    </a>
  );
}

export default function ContactSection() {
  const { formData, status, updateField, submit } = useContactForm();

  return (
    <section id="contact" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70">
      <div className="grid lg:grid-cols-12">
        <div className="relative space-y-7 bg-gradient-to-br from-cyan-950/50 via-slate-900 to-indigo-950/40 p-6 sm:p-9 lg:col-span-5">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Let&apos;s Connect</p>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Have a role or project in mind?</h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              I&apos;m interested in junior full-stack development and QA automation opportunities. Send a message or reach me directly using the contact details below.
            </p>
          </div>

          <div className="relative grid gap-3">
            <ContactLink href={portfolioData.emailUrl} label="Email" value={portfolioData.email} icon={Mail} />
            <ContactLink href={portfolioData.phoneUrl} label="Phone / WhatsApp" value={portfolioData.phone} icon={Phone} accent="text-emerald-400" />
            <ContactLink href={portfolioData.locationUrl} label="Location" value={portfolioData.location} icon={MapPin} accent="text-indigo-300" />
          </div>

          <div className="relative flex items-center gap-3 border-t border-slate-700/70 pt-5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Find me</span>
            <SocialIconLink href={portfolioData.github} label="Open GitHub profile"><Github className="h-5 w-5" /></SocialIconLink>
            <SocialIconLink href={portfolioData.linkedin} label="Open LinkedIn profile"><Linkedin className="h-5 w-5" /></SocialIconLink>
            {/* <a href={portfolioData.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Open portfolio website" title="Portfolio website" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-cyan-300 transition hover:-translate-y-0.5 hover:border-cyan-400/60">
              <span className="text-sm font-bold">www</span>
            </a> */}
          </div>
        </div>

        <form onSubmit={submit} className="mx-auto flex w-full max-w-2xl flex-col justify-center space-y-5 p-6 sm:p-9 lg:col-span-7">
          <div>
            <h3 className="text-xl font-bold text-white">Send a message</h3>
            <p className="mt-1 text-sm text-slate-400">Complete the form and I&apos;ll get back to you by email.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Your name
              <input
                type="text"
                name="name"
                autoComplete="name"
                maxLength={80}
                minLength={2}
                required
                value={formData.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Recruiter / Hiring Manager"
                className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm normal-case tracking-normal text-white placeholder:text-slate-600"
              />
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                required
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="name@company.com"
                className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm normal-case tracking-normal text-white placeholder:text-slate-600"
              />
            </label>
          </div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Message
            <textarea
              name="message"
              rows={6}
              minLength={10}
              maxLength={5000}
              required
              value={formData.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Tell me about the role, team, or project..."
              className="mt-2 w-full resize-y rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm normal-case tracking-normal text-white placeholder:text-slate-600"
            />
          </label>
          {status.success ? <p role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{status.success}</p> : null}
          {status.error ? <p role="alert" className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{status.error}</p> : null}
          <button type="submit" disabled={status.loading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            <Send className="h-4 w-4" /> {status.loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
