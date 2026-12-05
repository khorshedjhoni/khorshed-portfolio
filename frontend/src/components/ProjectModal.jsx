import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, Server, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">{project.badge}</span>
                <h2 id="project-dialog-title" className="mt-3 text-2xl font-bold text-white">{project.title}</h2>
                <p className="text-sm text-slate-400">{project.subtitle}</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close project details" className="rounded-xl bg-slate-800 p-2 text-slate-300 hover:bg-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-300">{project.description}</p>
            <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">Key Contributions</h3>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-200">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span key={technology} className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-cyan-200">{technology}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
                  <ExternalLink className="h-4 w-4" /> Live Project
                </a>
              ) : null}
              {project.testingUrl ? (
                <a href={project.testingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
                  <ExternalLink className="h-4 w-4" /> Testing Website
                </a>
              ) : null}
              {project.repositoryUrl ? (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
                  <Github className="h-4 w-4" /> GitHub Repository
                </a>
              ) : null}
              {project.clientRepo ? (
                <a href={project.clientRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
                  <Github className="h-4 w-4" /> Client Repository
                </a>
              ) : null}
              {project.serverRepo ? (
                <a href={project.serverRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
                  <Server className="h-4 w-4" /> Server Repository
                </a>
              ) : null}
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
