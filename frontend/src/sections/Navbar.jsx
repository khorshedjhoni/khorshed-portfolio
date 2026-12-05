import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio.js";

const navigation = [
  ["Tech Stack", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Training", "#certifications"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#070B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="font-bold tracking-tight text-white" aria-label="Go to homepage">
          Khorshedul<span className="text-cyan-400">.dev</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-cyan-300">{label}</a>
          ))}
        </nav>
        <motion.a
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          href={`${(import.meta.env.VITE_API_URL || "").replace(/\/$/, "")}${portfolioData.resumeUrl}`}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 sm:px-4 sm:text-sm"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Resume PDF
        </motion.a>
      </div>
    </header>
  );
}
