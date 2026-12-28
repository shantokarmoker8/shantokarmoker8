"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-[440px] w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#e6e8e5] transition-shadow duration-300 hover:shadow-xl sm:h-[460px] lg:h-[480px]">
      {/* Project Image */}
      <div className="relative aspect-[16/8] w-full shrink-0 overflow-hidden bg-[#dfe3df]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Project Information */}
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 min-h-[48px] text-xl font-semibold leading-6 text-black">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 min-h-[60px] text-sm leading-5 text-black/65">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-3 h-[76px] shrink-0 overflow-hidden border-t border-black/10 pt-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md bg-white px-2 py-1 text-xs font-medium text-black/70"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Project Links */}
        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-black/10 pt-3">
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white px-2 py-2 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white"
          >
            <FiGithub />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white px-2 py-2 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              <FiExternalLink />
              <span className="hidden sm:inline">Live Demo</span>
            </a>
          ) : (
            <button
              disabled
              className="flex cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white px-2 py-2 text-xs font-medium text-black/40"
            >
              <FiExternalLink />
              <span className="hidden sm:inline">Live Demo</span>
            </button>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#183b2b] px-2 py-2 text-xs font-medium text-white transition-colors hover:bg-black"
          >
            <span className="hidden sm:inline">Details</span>
            <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  // Homepage-এ শুধু প্রথম ৩টি project দেখাবে
  const recentProjects = projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#183b2b]">
              My Work
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/60 sm:text-base">
              A selection of projects I've built while learning and
              exploring modern web technologies.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#183b2b] transition-colors hover:text-black"
          >
            View All Projects
            <FiArrowRight />
          </Link>
        </div>

        {/* Mobile Slider */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1.1}
            pagination={{ clickable: true }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
            }}
            className="!pb-12"
          >
            {recentProjects.map((project) => (
              <SwiperSlide key={project.id}>
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden grid-cols-3 gap-6 lg:grid">
          {recentProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}