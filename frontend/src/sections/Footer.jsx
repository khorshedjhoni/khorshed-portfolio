import { portfolioData } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} {portfolioData.name}. Built with React, Tailwind CSS, Framer Motion, and Express.js.
    </footer>
  );
}
