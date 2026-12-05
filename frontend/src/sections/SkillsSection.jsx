import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { portfolioData } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

function SkillBadge({ skill }) {
  return (
    <span className="inline-flex max-w-full items-center rounded-lg border border-slate-700/70 bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium leading-snug text-slate-200 sm:text-[13px]">
      {skill}
    </span>
  );
}

function SkillIcon({ icon: Icon, color }) {
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} p-0.5`}>
      <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
      </span>
    </span>
  );
}

function FeaturedSkillCard({ group }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-950/35 via-slate-900/90 to-indigo-950/35 p-5 shadow-lg shadow-cyan-950/10 sm:p-6 lg:p-7"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative grid gap-5 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.8fr)] lg:items-center lg:gap-8">
        <div className="flex items-center gap-4 lg:items-start">
          <SkillIcon icon={group.icon} color={group.color} />
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Featured skill group</p>
            <h3 className="text-lg font-bold text-white sm:text-xl">{group.category}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">Core technologies for building responsive, accessible user interfaces.</p>
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap gap-2">
          {group.items.map((skill) => <SkillBadge key={skill} skill={skill} />)}
        </div>
      </div>
    </motion.article>
  );
}

function SkillCard({ group, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -4 }}
      className="flex h-full min-h-[205px] flex-col rounded-2xl border border-slate-800 bg-slate-900/65 p-5 backdrop-blur-md transition-colors hover:border-cyan-500/40 sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <SkillIcon icon={group.icon} color={group.color} />
        <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{group.category}</h3>
      </div>
      <div className="flex flex-wrap content-start gap-2">
        {group.items.map((skill) => <SkillBadge key={skill} skill={skill} />)}
      </div>
    </motion.article>
  );
}

export default function SkillsSection() {
  const [featuredGroup, ...supportingGroups] = portfolioData.skills;

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <SectionHeading eyebrow="Technical Arsenal" title="Production-Ready Tech Stack" icon={Layers} />

      <div className="space-y-5">
        {featuredGroup ? <FeaturedSkillCard group={featuredGroup} /> : null}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportingGroups.map((group, index) => (
            <SkillCard key={group.category} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
