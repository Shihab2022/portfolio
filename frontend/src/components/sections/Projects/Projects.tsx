"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS } from "@/src/data/project";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden px-6 py-24 text-slate-100 md:px-12 lg:px-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-14 flex flex-col items-center text-center md:mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] text-indigo-400 ">
            • FEATURED WORKS &amp; CASE STUDIES •
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
            Featured{" "}
            <span className="bg-linear-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
              &amp; Works
            </span>
          </h2>

          <div className="flex items-center gap-1 mt-5 mb-4">
            <div className="w-8 h-0.5 bg-linear-to-r from-transparent to-purple-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <div className="w-8 h-0.5 bg-linear-to-l from-transparent to-blue-500" />
          </div>

          <p className="text-slate-400 max-w-xl text-xs md:text-sm leading-relaxed">
            A curated selection of products and platforms built across AI
            systems, real-time messaging, spatial intelligence, and service
            operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-slate-950/40 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]"
            >
              <Link
                href={`/projects/${project.id}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-white/5 bg-slate-900"
                aria-label={`View ${project.title} case study`}
              >
                <Image
                  height={400}
                  width={640}
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-blue-400/30 bg-slate-950/70 px-3 py-1 text-[10px] font-mono font-bold tracking-widest text-blue-300 backdrop-blur-sm">
                  PROJECT {project.number}
                </span>
                <span className="absolute bottom-4 left-5 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                  {project.year} / {project.category.split(" • ")[0]}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
                    {project.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    <Link
                      href={`/projects/${project.id}`}
                      className="transition hover:text-cyan-300"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="line-clamp-4 text-sm font-light leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 mb-6 flex flex-wrap gap-1.5">
                  {project.allTech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-1 text-[10px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.allTech.length > 4 && (
                    <span className="rounded-md bg-blue-500/15 px-2 py-1 text-[10px] font-mono text-blue-300">
                      +{project.allTech.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-slate-800">
                  <Link
                    href={`/projects/${project.id}`}
                    className="group/button inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs font-bold tracking-wider text-white shadow-md shadow-purple-900/20 transition-all duration-300 hover:from-blue-500 hover:to-purple-500 active:scale-[0.98]"
                  >
                    VIEW CASE STUDY
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/button:translate-x-1" />
                  </Link>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                      title="Visit Live Site"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
                      title="View Source Code"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
