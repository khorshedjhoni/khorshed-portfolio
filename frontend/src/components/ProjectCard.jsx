import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Server } from "lucide-react";

export default function ProjectCard({ project, onSelect }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg transition hover:border-cyan-400/40"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            {project.badge}
          </span>
          <ArrowUpRight className="h-5 w-5 text-slate-500" aria-hidden="true" />
        </div>
        <div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left text-xl font-bold text-white transition hover:text-cyan-300 focus-visible:text-cyan-300"
            aria-label={`View details for ${project.title}`}
          >
            {project.title}
          </button>
          <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
        <ul className="space-y-2 text-xs leading-relaxed text-slate-400">
          {project.highlights.slice(0, 2).map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 space-y-4 border-t border-slate-800 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((technology) => (
            <span key={technology} className="rounded border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-300">
              {technology}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold" onClick={(event) => event.stopPropagation()}>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan-400 hover:underline">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live
            </a>
          ) : null}
          {project.testingUrl ? (
            <a href={project.testingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan-400 hover:underline">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Testing Website
            </a>
          ) : null}
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-200 hover:text-white">
              <Github className="h-3.5 w-3.5" aria-hidden="true" /> GitHub Repository
            </a>
          ) : null}
          {project.clientRepo ? (
            <a href={project.clientRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
              <Github className="h-3.5 w-3.5" aria-hidden="true" /> Client Repository
            </a>
          ) : null}
          {project.serverRepo ? (
            <a href={project.serverRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
              <Server className="h-3.5 w-3.5" aria-hidden="true" /> Server Repository
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
