import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolio.js";
import SocialIconLink from "../components/SocialIconLink.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  const resumeHref = `${(import.meta.env.VITE_API_URL || "").replace(/\/$/, "")}${portfolioData.resumeUrl}`;

  return (
    <section id="home" className="scroll-mt-24 grid items-center gap-12 lg:grid-cols-12">
      <motion.div initial="hidden" animate="visible" className="space-y-6 lg:col-span-7">
        <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          {portfolioData.availability}
        </motion.div>
        <motion.div variants={fadeUp} custom={0.08} className="space-y-3">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">{portfolioData.name}</span>
          </h1>
          {/* The decorative terminal icon was removed as requested. */}
          <h2 className="text-xl font-semibold text-slate-300 sm:text-2xl">{portfolioData.role}</h2>
        </motion.div>
        <motion.p variants={fadeUp} custom={0.16} className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {portfolioData.summary}
        </motion.p>
        <motion.div variants={fadeUp} custom={0.22} className="flex flex-wrap gap-3 pt-1">
          <a href={resumeHref} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 font-semibold text-white shadow-xl shadow-cyan-500/20 transition hover:shadow-cyan-500/40">
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <a href="#projects" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300">
            Explore Projects <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
        <motion.div variants={fadeUp} custom={0.3} className="flex items-center gap-3 pt-2 text-slate-400">
          <SocialIconLink href={portfolioData.github} label="Open GitHub profile">
            <Github className="h-5 w-5 text-cyan-400" />
          </SocialIconLink>
          <SocialIconLink href={portfolioData.linkedin} label="Open LinkedIn profile">
            <Linkedin className="h-5 w-5 text-cyan-400" />
          </SocialIconLink>
          <a
            href={portfolioData.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${portfolioData.location} on Google Maps`}
            title={`View ${portfolioData.location} on Google Maps`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-cyan-400 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <MapPin className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex justify-center lg:col-span-5"
      >
        <div className="relative rounded-3xl">
          <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-emerald-400 opacity-60 blur-lg" />
          <div className="relative rounded-3xl border border-slate-700/80 bg-slate-900/90 p-3 shadow-2xl">
            {/* Applicant image only: no education or certification labels below it. */}
            <img
              src={portfolioData.avatar}
              alt={portfolioData.name}
              className="h-72 w-64 rounded-2xl bg-slate-800 object-cover object-top sm:h-80 sm:w-72"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
