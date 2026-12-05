import { useState } from "react";
import Navbar from "./sections/Navbar.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import ProjectsSection from "./sections/ProjectsSection.jsx";
import EducationSection from "./sections/EducationSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import Footer from "./sections/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen overflow-hidden bg-[#070B14] font-sans text-slate-100 antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-indigo-600/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b1a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b1a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <Navbar />
      <main className="mx-auto space-y-24 px-4 py-14 sm:px-6 md:space-y-28 md:py-20">
        <div className="mx-auto max-w-6xl"><HeroSection /></div>
        <div className="mx-auto max-w-6xl"><SkillsSection /></div>
        <div className="mx-auto max-w-6xl"><ProjectsSection onSelectProject={setSelectedProject} /></div>
        <div className="mx-auto max-w-6xl"><EducationSection /></div>
        <div className="mx-auto max-w-6xl"><ContactSection /></div>
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
