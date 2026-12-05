import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function EducationSection() {
  return (
    <section className="grid gap-8 lg:grid-cols-12">
      <motion.div
        id="education"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="scroll-mt-24 space-y-6 lg:col-span-5"
      >
        <SectionHeading eyebrow="Academic Background" title="Education" icon={GraduationCap} />
        {portfolioData.education.map((education) => (
          <article key={education.degree} className="relative space-y-3 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <span className="absolute right-0 top-0 rounded-bl-xl border-b border-l border-emerald-500/20 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              {education.period}
            </span>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="space-y-1 pr-16">
              <h3 className="text-lg font-bold text-white">{education.degree}</h3>
              <p className="text-sm font-semibold text-cyan-300">{education.institution}</p>
              <p className="text-xs text-slate-400">{education.department}</p>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{education.details}</p>
          </article>
        ))}
      </motion.div>

      <motion.div
        id="certifications"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="scroll-mt-24 space-y-6 lg:col-span-7"
      >
        <SectionHeading eyebrow="Training & Credentials" title="SDET Training & Certifications" icon={Award} />
        <div className="space-y-4">
          {portfolioData.certifications.map((certification) => (
            <article key={certification.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-cyan-500/40">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="mb-2 inline-block rounded-md border border-indigo-500/25 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                    {certification.credentialType}
                  </span>
                  <h3 className="text-lg font-bold text-white">{certification.title}</h3>
                  <p className="text-sm font-medium text-cyan-300">
                    {certification.issuer} <span className="text-slate-400">• {certification.date}</span>
                  </p>
                </div>
                {certification.verifyUrl ? (
                  <a href={certification.verifyUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-cyan-300 hover:underline">
                    View related work ↗
                  </a>
                ) : null}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{certification.description}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
