
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiArrowUpRight,
  FiImage,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const projects = [
  {
    id: "cash-khata",
    title: "Cash Khata",
    description:
      "A digital cash management application designed to track transactions and manage daily financial records efficiently.",
    images: [] as string[],
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/shantokarmoker8/cash-khata",
    live: "",
  },
  {
    id: "mobile-shop-management",
    title: "Mobile Shop Management",
    description:
      "A shop management solution for organizing products, tracking sales, and managing daily business operations.",
    images: [] as string[],
    technologies: ["React", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/shantokarmoker8/mobile-shop-management",
    live: "",
  },
  {
    id: "eventhive",
    title: "EventHive",
    description:
      "An event management platform designed to manage events, bookings, and attendee information through APIs.",
    images: [] as string[],
    technologies: ["Node.js", "Express", "TypeScript", "PostgreSQL"],
    github: "https://github.com/shantokarmoker8/learnNodeJs",
    live: "",
  },
];

type Project = (typeof projects)[number];

function ProjectImageCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const previousImage = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="relative aspect-[16/8] w-full shrink-0 overflow-hidden bg-[#dfe3df]">
      {images.length > 0 ? (
        <>
          <img
            src={images[activeIndex]}
            alt={`${title} screenshot ${activeIndex + 1}`}
            className="h-full w-full object-cover"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow transition-colors hover:bg-primary hover:text-white"
              >
                <FiChevronLeft />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow transition-colors hover:bg-primary hover:text-white"
              >
                <FiChevronRight />
              </button>

              <div className="absolute bottom-3 left-0 flex w-full justify-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show image ${index + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === index
                        ? "w-5 bg-primary"
                        : "w-2 bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-black/35">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/70">
            <FiImage className="text-2xl" />
          </div>

          <span className="text-[10px] font-medium uppercase tracking-[0.15em]">
            Project Preview
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-[440px] w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#e6e8e5] transition-shadow duration-300 hover:shadow-xl sm:h-[460px] lg:h-[480px]">
      <ProjectImageCarousel images={project.images} title={project.title} />

      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 min-h-[48px] text-xl font-semibold leading-6 text-black">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 min-h-[60px] text-sm leading-5 text-black/65">
          {project.description}
        </p>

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

        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-black/10 pt-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-md border border-black/15 px-2 py-2.5 text-xs font-semibold text-black transition-colors hover:border-primary hover:text-primary"
          >
            <FiGithub className="shrink-0 text-base" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              title="Live Demo"
              className="inline-flex min-w-0 items-center justify-center gap-1 rounded-md border border-black/15 px-2 py-2.5 text-xs font-semibold text-black transition-colors hover:border-primary hover:text-primary"
            >
              <FiExternalLink className="shrink-0 text-base" />
              <span className="hidden sm:inline">Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Live Demo unavailable"
              title="Live Demo unavailable"
              className="inline-flex min-w-0 cursor-not-allowed items-center justify-center gap-1 rounded-md border border-black/10 px-2 py-2.5 text-xs font-semibold text-black/35"
            >
              <FiExternalLink className="shrink-0 text-base" />
              <span className="hidden sm:inline">Live Demo</span>
            </button>
          )}

          <Link
            href={`/projects/${project.id}`}
            aria-label="Project Details"
            title="Project Details"
            className="inline-flex min-w-0 items-center justify-center gap-1 rounded-md bg-primary px-2 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-green-800"
          >
            <span className="hidden sm:inline">Details</span>
            <FiArrowUpRight className="shrink-0 text-base" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              My Recent Work
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-[46px]">
              Featured <span className="text-primary">Projects</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-black/65 sm:text-base">
              A selection of projects that reflect my learning, development
              skills, and practical experience.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-green-800"
          >
            View All Projects
            <FiArrowRight />
          </Link>
        </div>

        <div className="lg:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={14}
            slidesPerView={1.08}
            centeredSlides
            pagination={{ clickable: true }}
            breakpoints={{
              480: {
                slidesPerView: 1.4,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.8,
                spaceBetween: 18,
              },
            }}
            className="about-swiper !pb-8"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id} className="h-auto">
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-3 gap-7 lg:grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
