"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code2,
  Globe,
  Server,
  Database,
  Cpu,
  Activity,
  Layers,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  AlertCircle,
  Compass,
  Calendar,
  Users,
  Briefcase,
  BadgeCheck,
  MapPin,
  Copy,
  Check,
  KeyRound,
  X,
  Maximize2,
  Route,
  HardDrive,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { ProjectGalleryItem, ProjectItems } from "@/src/data/project";

interface CaseStudyViewProps {
  project: ProjectItems;
  prevProject: ProjectItems;
  nextProject: ProjectItems;
}

const SECTION_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "tech-stack", label: "Stack & APIs" },
  { id: "features", label: "Features" },
  { id: "gallery", label: "Gallery" },
  { id: "outcomes", label: "Outcomes" },
];

function getHighlightBadge(entry: string): { label: string; className: string } {
  const lower = entry.toLowerCase();
  if (lower.startsWith("socket event")) {
    return {
      label: "SOCKET",
      className: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    };
  }
  if (lower.includes(" post ")) {
    return {
      label: "POST",
      className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    };
  }
  if (lower.includes(" get ")) {
    return {
      label: "GET",
      className: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    };
  }
  if (lower.startsWith("auth endpoint")) {
    return {
      label: "AUTH",
      className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    };
  }
  if (lower.startsWith("spatial endpoint")) {
    return {
      label: "GIS",
      className: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    };
  }
  if (lower.startsWith("print trigger")) {
    return {
      label: "PRINT",
      className: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    };
  }
  return {
    label: "API",
    className: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  };
}

function getStatusClass(status: string) {
  const lower = status.toLowerCase();
  if (lower === "connected") {
    return "bg-emerald-500/10 text-emerald-300 border-emerald-500/25";
  }
  if (lower === "available") {
    return "bg-blue-500/10 text-blue-300 border-blue-500/25";
  }
  return "bg-slate-800/80 text-slate-400 border-slate-700";
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const [lightboxItem, setLightboxItem] = useState<ProjectGalleryItem | null>(
    null,
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem]);

  const handleCopy = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const indiaCoverage =
    project.cityCoverage?.filter((c) => c.country === "India") ?? [];
  const bdCoverage =
    project.cityCoverage?.filter((c) => c.country === "Bangladesh") ?? [];

  const availableSectionLinks = SECTION_LINKS.filter((link) => {
    if (link.id === "gallery") {
      return Boolean(project.gallery && project.gallery.length > 0);
    }
    return true;
  });

  return (
    <article className="pt-24 pb-20 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-16 md:space-y-20">
        {/* Top Breadcrumb & Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
        >
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 font-medium text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Back to Projects
            </Link>
            <span className="hidden sm:inline text-slate-600">/</span>
            <span className="hidden sm:inline font-mono text-xs uppercase tracking-wider text-indigo-400">
              Project {project.number} · {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <FaGithub className="h-3.5 w-3.5" />
              Source Code
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-purple-900/25 transition hover:from-blue-500 hover:to-purple-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          </div>
        </motion.div>

        {/* Hero Section */}
        <header className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[11px] font-mono font-bold tracking-widest text-blue-300">
                PROJECT {project.number}
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-[11px] font-mono font-medium text-slate-300">
                {project.year}
              </span>
              <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium text-indigo-300">
                {project.category}
              </span>
              {project.meta?.status && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {project.meta.status}
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
              {project.title}{" "}
              <span className="bg-linear-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                Case Study
              </span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-indigo-300/90">
              {project.subtitle}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300/90 font-light max-w-3xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.allTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-[11px] font-mono text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Hero Showcase Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-3xl p-2 sm:p-3 bg-linear-to-br from-white/15 via-white/5 to-transparent border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.45)]"
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-2xl bg-slate-950">
              <Image
                src={project.image}
                alt={`${project.title} showcase banner`}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-slate-950/20" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-300">
                    Technical Deep Dive
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {project.title} — {project.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: project.title,
                      caption: project.subtitle,
                      image: project.image,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition hover:bg-slate-900 cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  Expand
                </button>
              </div>
            </div>
          </motion.div>

          {/* Metadata Strip */}
          {project.meta && (
            <motion.div
              {...fadeUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-white/10 bg-slate-950/50 p-5 sm:p-6 backdrop-blur-md"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  <Briefcase className="h-3.5 w-3.5 text-blue-400" />
                  Role
                </span>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {project.meta.role}
                </p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-purple-400" />
                  Timeline
                </span>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {project.meta.timeline}
                </p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  <Users className="h-3.5 w-3.5 text-cyan-400" />
                  Team
                </span>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {project.meta.team}
                </p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Status
                </span>
                <p className="text-sm sm:text-base font-semibold text-emerald-300">
                  {project.meta.status}
                </p>
              </div>
            </motion.div>
          )}
        </header>

        {/* Key Impact Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <motion.section {...fadeUp} aria-label="Key project metrics">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.metrics.map((metric, idx) => {
                const accents = [
                  "from-blue-500 to-cyan-400",
                  "from-purple-500 to-indigo-400",
                  "from-emerald-400 to-teal-400",
                  "from-pink-500 to-rose-400",
                ];
                return (
                  <div
                    key={metric.label}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/50 p-5 backdrop-blur-md transition hover:border-blue-400/30"
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-0.5 bg-linear-to-r ${accents[idx % accents.length]}`}
                    />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </span>
                    <p className="mt-2 text-3xl font-extrabold tracking-tight text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {metric.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Section Quick-Jump Nav */}
        <nav
          aria-label="Case study sections"
          className="sticky top-20 z-30 -mx-2 px-2 py-2.5 backdrop-blur-xl bg-[#0F172A]/75 border border-white/10 rounded-2xl overflow-x-auto"
        >
          <div className="flex items-center gap-2 min-w-max">
            {availableSectionLinks.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-xl px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Overview: Problem & Solution */}
        <motion.section
          id="overview"
          {...fadeUp}
          className="scroll-mt-36 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-indigo-400">
              01 · Context &amp; Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Problem &amp; Solution
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-rose-500/20 bg-slate-950/50 p-6 sm:p-8 backdrop-blur-md space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
                <AlertCircle className="h-3.5 w-3.5" />
                The Problem
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300 font-light">
                {project.problemStatement ?? project.challenges}
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-500/20 bg-slate-950/50 p-6 sm:p-8 backdrop-blur-md space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Compass className="h-3.5 w-3.5" />
                The Solution
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300 font-light">
                {project.solutionOverview ?? project.description}
              </p>
            </div>
          </div>
        </motion.section>

        {/* System Architecture */}
        <motion.section
          id="architecture"
          {...fadeUp}
          className="scroll-mt-36 space-y-8"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-cyan-400">
              02 · System Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Architecture &amp; Engineering Challenges
            </h2>
          </div>

          {project.architectureFlow && project.architectureFlow.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.architectureFlow.map((node, idx) => (
                <div
                  key={node.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0F1D]/80 p-5 backdrop-blur-md transition hover:border-cyan-400/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-600/30 to-cyan-500/20 border border-cyan-400/30 text-xs font-mono font-bold text-cyan-300">
                        {node.step}
                      </span>
                      {idx < project.architectureFlow!.length - 1 && (
                        <ArrowRight className="hidden lg:block h-4 w-4 text-slate-600" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {node.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {node.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <span className="text-[10px] font-mono text-indigo-300">
                      {node.tech}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0E1628]/80 p-6 sm:p-7 space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Cpu className="h-4 w-4" />
                System Architecture Details
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 font-light">
                {project.architectureDetails}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0E1628]/80 p-6 sm:p-7 space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
                <Activity className="h-4 w-4" />
                Hardest Engineering Challenge
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 font-light">
                {project.challenges}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Technology Stack & API Highlights */}
        <motion.section
          id="tech-stack"
          {...fadeUp}
          className="scroll-mt-36 space-y-8"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-purple-400">
              03 · Implementation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
              <Code2 className="h-6 w-6 text-purple-400" />
              Technology Stack &amp; API Surface
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-blue-500/20 bg-[#0E1628]/80 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-blue-400">
                <Globe className="h-4 w-4" />
                Frontend
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techCategorized.frontend.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-mono text-blue-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-500/20 bg-[#0E1628]/80 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-cyan-400">
                <Server className="h-4 w-4" />
                Backend &amp; APIs
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techCategorized.backend.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-mono text-cyan-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-[#0E1628]/80 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                <Database className="h-4 w-4" />
                Database &amp; DevOps
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techCategorized.databaseAndDevOps.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono text-emerald-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* API & Socket Explorer */}
          <div className="rounded-3xl border border-slate-800 bg-[#070B14] overflow-hidden shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
                  API Routes &amp; Socket Events
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {project.apiOrSocketHighlights.length} endpoints / events
              </span>
            </div>
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-3">
              {project.apiOrSocketHighlights.map((entry, idx) => {
                const badge = getHighlightBadge(entry);
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/90 p-3.5 font-mono text-[11px] sm:text-xs text-slate-300"
                  >
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-bold tracking-wider ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                    <span className="leading-relaxed break-words">{entry}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Key Features */}
        <motion.section
          id="features"
          {...fadeUp}
          className="scroll-mt-36 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-emerald-400">
              04 · Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Key Features Delivered
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {project.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0E1628]/70 p-4 sm:p-5 backdrop-blur-md transition hover:border-emerald-400/25"
              >
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" />
                <span className="text-sm text-slate-200 leading-relaxed font-light">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Project-Specific GIS / Config Deep Dive */}
        {(project.visualizations ||
          project.cityCoverage ||
          project.appRoutes ||
          project.dataSources ||
          project.demoCredentials) && (
          <motion.section {...fadeUp} className="space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-blue-400">
                Deep Dive · Platform Configuration
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Workspace Capabilities &amp; Coverage
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {project.visualizations && (
                <div className="rounded-2xl border border-white/10 bg-[#0E1628]/75 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-blue-300">
                      <Layers className="h-4 w-4" />
                      Visualization Layers
                    </h3>
                    <span className="text-xs font-mono text-slate-400">
                      {project.visualizations.length} modes
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.visualizations.map((viz) => (
                      <div
                        key={viz.id}
                        className="rounded-xl border border-blue-500/15 bg-slate-950/70 p-3.5 space-y-2"
                      >
                        <p className="text-xs font-bold text-white">
                          {viz.label}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {viz.settings.map((setting) => (
                            <span
                              key={setting}
                              className="rounded bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-mono text-blue-300"
                            >
                              {setting}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  {project.heatmapGradients && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
                      <span className="text-[11px] font-mono text-slate-400">
                        Gradients:
                      </span>
                      {project.heatmapGradients.map((g) => (
                        <span
                          key={g}
                          className="rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-mono text-purple-300"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(project.cityCoverage || project.mapStyles) && (
                <div className="rounded-2xl border border-white/10 bg-[#0E1628]/75 p-6 space-y-5">
                  {project.mapStyles && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                          <Globe className="h-4 w-4" />
                          Map Styles
                        </h3>
                        <span className="text-xs font-mono text-slate-400">
                          {project.mapStyles.length} themes
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.mapStyles.map((style) => (
                          <span
                            key={style.id}
                            className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-mono text-cyan-200"
                          >
                            {style.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.cityCoverage && (
                    <div className="space-y-3 pt-3 border-t border-white/5">
                      <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                          <MapPin className="h-4 w-4" />
                          Regional Coverage
                        </h3>
                        <span className="text-xs font-mono text-slate-400">
                          {project.cityCoverage.length} regions
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {indiaCoverage.length > 0 && (
                          <div>
                            <p className="text-[11px] font-mono text-slate-400 mb-1.5">
                              India
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {indiaCoverage.map((city) => (
                                <span
                                  key={city.id}
                                  className={`rounded-md border px-2 py-0.5 text-[11px] font-mono ${
                                    city.useApi
                                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                      : "border-slate-700 bg-slate-900/70 text-slate-300"
                                  }`}
                                >
                                  {city.label}
                                  {city.useApi ? " (Live API)" : ""}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {bdCoverage.length > 0 && (
                          <div>
                            <p className="text-[11px] font-mono text-slate-400 mb-1.5">
                              Bangladesh
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {bdCoverage.map((city) => (
                                <span
                                  key={city.id}
                                  className="rounded-md border border-slate-700 bg-slate-900/70 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                                >
                                  {city.label}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {project.dataSources && (
                <div className="rounded-2xl border border-white/10 bg-[#0E1628]/75 p-6 space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-300">
                    <HardDrive className="h-4 w-4" />
                    Connected Data Sources
                  </h3>
                  <div className="space-y-2">
                    {project.dataSources.map((src) => (
                      <div
                        key={src.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-medium text-slate-200">
                            {src.name}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500">
                            {src.type}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold ${getStatusClass(
                            src.status,
                          )}`}
                        >
                          {src.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(project.appRoutes || project.demoCredentials) && (
                <div className="space-y-6">
                  {project.appRoutes && (
                    <div className="rounded-2xl border border-white/10 bg-[#0E1628]/75 p-6 space-y-3">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-purple-300">
                        <Route className="h-4 w-4" />
                        Application Routes
                      </h3>
                      <div className="space-y-2">
                        {project.appRoutes.map((route) => (
                          <div
                            key={route.path}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-xs"
                          >
                            <code className="font-mono text-cyan-300">
                              {route.path}
                            </code>
                            <span className="text-right text-slate-400">
                              {route.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.demoCredentials && (
                    <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 space-y-3">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-amber-300">
                        <KeyRound className="h-4 w-4" />
                        Demo Credentials
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-xs font-mono">
                          <span className="text-slate-400">
                            Email:{" "}
                            <span className="text-white">
                              {project.demoCredentials.email}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy("email", project.demoCredentials!.email)
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-300 hover:text-white cursor-pointer"
                          >
                            {copiedField === "email" ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedField === "email" ? "Copied" : "Copy"}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-xs font-mono">
                          <span className="text-slate-400">
                            Password:{" "}
                            <span className="text-white">
                              {project.demoCredentials.password}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                "password",
                                project.demoCredentials!.password,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-[10px] text-slate-300 hover:text-white cursor-pointer"
                          >
                            {copiedField === "password" ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedField === "password" ? "Copied" : "Copy"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* Visual Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <motion.section
            id="gallery"
            {...fadeUp}
            className="scroll-mt-36 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-pink-400">
                05 · Interface Preview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Screens &amp; Visual Walkthrough
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.gallery.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 text-left backdrop-blur-md transition hover:-translate-y-1 hover:border-blue-400/40 cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/0 transition group-hover:bg-slate-950/35 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 border border-white/20 px-3 py-1.5 text-[11px] font-medium text-white">
                        <Maximize2 className="h-3 w-3" />
                        View Larger
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* Outcomes & Lessons Learned */}
        <motion.section
          id="outcomes"
          {...fadeUp}
          className="scroll-mt-36 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
              06 · Impact &amp; Takeaways
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Key Accomplishments &amp; Lessons Learned
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-amber-500/20 bg-[#0E1628]/80 p-6 sm:p-8 space-y-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="h-4 w-4" />
                Key Accomplishments
              </h3>
              <ul className="space-y-3">
                {project.accomplishments.map((acc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed font-light"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{acc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.lessonsLearned && project.lessonsLearned.length > 0 && (
              <div className="rounded-3xl border border-indigo-500/20 bg-[#0E1628]/80 p-6 sm:p-8 space-y-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
                  <Lightbulb className="h-4 w-4" />
                  Engineering Takeaways
                </h3>
                <div className="space-y-4">
                  {project.lessonsLearned.map((lesson) => (
                    <div
                      key={lesson.title}
                      className="rounded-2xl border border-white/5 bg-slate-950/60 p-4 space-y-1.5"
                    >
                      <h4 className="text-sm font-bold text-white">
                        {lesson.title}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-400 font-light">
                        {lesson.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* Bottom CTA */}
        <motion.section
          {...fadeUp}
          className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-linear-to-r from-blue-600/15 via-purple-600/15 to-cyan-500/15 p-8 sm:p-10 text-center space-y-5"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Want to explore {project.title} or discuss a similar build?
          </h2>
          <p className="mx-auto max-w-xl text-sm text-slate-300 leading-relaxed">
            Try the live deployment, browse the repository, or reach out to chat
            about full-stack architecture, GIS visualization, or AI integration.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-900/30 transition hover:from-blue-500 hover:to-purple-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Visit Live Site
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/80 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              <FaGithub className="h-3.5 w-3.5" />
              View Source
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-cyan-300 transition hover:bg-cyan-500/20"
            >
              Let&apos;s Talk
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.section>

        {/* Previous / Next Case Study */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10"
        >
          <Link
            href={`/projects/${prevProject.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-blue-400/35 hover:bg-slate-900/60"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <div className="mt-3">
              <p className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                {prevProject.title}
              </p>
              <p className="text-xs text-slate-400 line-clamp-1">
                {prevProject.subtitle}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/50 p-5 text-left sm:text-right transition hover:border-purple-400/35 hover:bg-slate-900/60"
          >
            <span className="inline-flex sm:justify-end items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="mt-3">
              <p className="text-lg font-bold text-white group-hover:text-purple-300 transition">
                {nextProject.title}
              </p>
              <p className="text-xs text-slate-400 line-clamp-1">
                {nextProject.subtitle}
              </p>
            </div>
          </Link>
        </nav>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#0A0F1D] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {lightboxItem.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="rounded-full bg-slate-800 p-2 text-slate-300 transition hover:bg-slate-700 hover:text-white cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[16/9] w-full bg-slate-950">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
