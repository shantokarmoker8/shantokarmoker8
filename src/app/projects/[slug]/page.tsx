
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";

import {
  FiGithub,
  FiExternalLink,
  FiArrowLeft,
  FiCheckCircle,
  FiTarget,
  FiLayers,
  FiTool,
  FiCode,
  FiMonitor,
} from "react-icons/fi";

import { projects, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="w-full bg-white pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 md:px-12 lg:px-16">

          {/* Back Navigation */}
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-black/60 transition-colors hover:text-primary"
          >
            <FiArrowLeft />
            Back to Projects
          </Link>

          {/* Project Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              {project.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 text-sm leading-7 text-black/65 sm:text-base">
              {project.description}
            </p>

            {/* Project Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800"
                >
                  <FiGithub />
                  GitHub
                </a>
              )}

              {project.links.backendGithub && (
                <a
                  href={project.links.backendGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-black/15 px-5 py-3 text-sm font-semibold text-black transition-colors hover:border-primary hover:text-primary"
                >
                  <FiGithub />
                  Backend Repository
                </a>
              )}

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-black/15 px-5 py-3 text-sm font-semibold text-black transition-colors hover:border-primary hover:text-primary"
                >
                  <FiExternalLink />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Project Preview */}
          <div className="mt-10 sm:mt-14">
            <h2 className="mb-5 text-xl font-semibold text-black">
              Project Preview
            </h2>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#e6e8e5]">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Project Overview & Technologies */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/10 pt-8 md:grid-cols-2">

            {/* About */}
            <div>
              <div className="flex items-center gap-2">
                <FiLayers className="text-xl text-primary" />

                <h2 className="text-xl font-semibold text-black">
                  About the Project
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-black/65">
                {project.description}
              </p>
            </div>

            {/* Technologies */}
            <div>
              <div className="flex items-center gap-2">
                <FiCode className="text-xl text-primary" />

                <h2 className="text-xl font-semibold text-black">
                  Technologies Used
                </h2>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-[#e6e8e5] px-3 py-2 text-sm font-medium text-black/70"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-12 border-t border-black/10 pt-8">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-xl text-primary" />

              <h2 className="text-xl font-semibold text-black">
                Key Features
              </h2>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-7 text-black/65"
                >
                  <FiCheckCircle className="mt-1 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div className="mt-12 border-t border-black/10 pt-8">
            <div className="flex items-center gap-2">
              <FiTool className="text-xl text-primary" />

              <h2 className="text-xl font-semibold text-black">
                Challenges
              </h2>
            </div>

            <ul className="mt-5 space-y-4">
              {project.challenges.map((challenge, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-7 text-black/65"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          {/* Future Improvements */}
          <div className="mt-12 border-t border-black/10 pt-8">
            <div className="flex items-center gap-2">
              <FiTarget className="text-xl text-primary" />

              <h2 className="text-xl font-semibold text-black">
                Future Improvements
              </h2>
            </div>

            <ul className="mt-5 space-y-4">
              {project.futureImprovements.map((improvement, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-7 text-black/65"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {improvement}
                </li>
              ))}
            </ul>
          </div>

          {/* Game Controls - Moto Rush */}
          {project.controls && project.controls.length > 0 && (
            <div className="mt-12 border-t border-black/10 pt-8">
              <div className="flex items-center gap-2">
                <FiMonitor className="text-xl text-primary" />

                <h2 className="text-xl font-semibold text-black">
                  Game Controls
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.controls.map((control, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-lg border border-black/10 bg-[#e6e8e5] p-4"
                  >
                    <span className="rounded-md bg-white px-3 py-2 text-sm font-bold text-primary">
                      {control.key}
                    </span>

                    <span className="text-sm text-black/65">
                      {control.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificate */}
          {project.links.certificate && (
            <div className="mt-12 border-t border-black/10 pt-8">
              <h2 className="text-xl font-semibold text-black">
                Related Certification
              </h2>

              <a
                href={project.links.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-green-800"
              >
                <FiExternalLink />
                View Certificate
              </a>
            </div>
          )}

          {/* Back to Projects */}
          <div className="mt-12 border-t border-black/10 pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-green-800"
            >
              <FiArrowLeft />
              Explore More Projects
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
