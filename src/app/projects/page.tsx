
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";

import {
  FiGithub,
  FiExternalLink,
  FiArrowLeft,
  FiArrowUpRight,
} from "react-icons/fi";

import { projects } from "@/data/projects";

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="w-full bg-white pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">

          {/* Page Heading */}
          <div className="mb-8 sm:mb-10">
            <Link
              href="/#projects"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-black/60 transition-colors hover:text-primary"
            >
              <FiArrowLeft />
              Back to Home
            </Link>

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              My Work
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-[46px]">
              All <span className="text-primary">Projects</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
              Explore my projects, including web applications and practical
              development work built with modern technologies.
            </p>
          </div>

          {/* Project Count */}
          <div className="mb-6 flex items-center justify-between border-b border-black/10 pb-4">
            <p className="text-sm font-semibold text-black">
              All Projects
            </p>

            <span className="text-sm text-black/50">
              {projects.length} Projects
            </span>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#e6e8e5] transition-shadow duration-300 hover:shadow-xl"
              >
                {/* Project Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#dfe3df]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Project Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-semibold text-black">
                    {project.title}
                  </h2>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-black/65">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-4 border-t border-black/10 pt-4">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-black/45">
                      Technologies
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-black/70"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto grid grid-cols-3 gap-2 border-t border-black/10 pt-4">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-black/15 px-2 py-2.5 text-xs font-semibold text-black transition-colors hover:border-primary hover:text-primary"
                    >
                      <FiGithub className="text-base" />
                      <span className="hidden sm:inline">GitHub</span>
                    </a>

                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                        title="Live Demo"
                        className="inline-flex items-center justify-center gap-1 rounded-md border border-black/15 px-2 py-2.5 text-xs font-semibold text-black transition-colors hover:border-primary hover:text-primary"
                      >
                        <FiExternalLink className="text-base" />
                        <span className="hidden sm:inline">Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-label="Live Demo unavailable"
                        title="Live Demo unavailable"
                        className="inline-flex cursor-not-allowed items-center justify-center gap-1 rounded-md border border-black/10 px-2 py-2.5 text-xs font-semibold text-black/35"
                      >
                        <FiExternalLink className="text-base" />
                        <span className="hidden sm:inline">Live Demo</span>
                      </button>
                    )}

                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label="Project Details"
                      title="Project Details"
                      className="inline-flex items-center justify-center gap-1 rounded-md bg-primary px-2 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-green-800"
                    >
                      <span className="hidden sm:inline">Details</span>
                      <FiArrowUpRight className="text-base" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
