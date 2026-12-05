import { Database } from "lucide-react";
import { portfolioData } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Featured Engineering Work" title="Selected Full-Stack & SDET Projects" icon={Database} />
        <p className="text-sm text-slate-400">Select a project to view its contributions and links.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
