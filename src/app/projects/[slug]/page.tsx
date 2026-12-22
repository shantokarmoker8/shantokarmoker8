
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  FiGithub,
  FiExternalLink,
  FiArrowLeft,
  FiImage,
} from "react-icons/fi";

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

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((item) => item.id === slug);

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
              Project Details
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 text-sm leading-7 text-black/65 sm:text-base">
              {project.description}
            </p>

            {/* Project Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800"
              >
                <FiGithub />
                GitHub Repository
              </a>

              {project.live && (
                <a
                  href={project.live}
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

          {/* Project Images */}
          <div className="mt-10 sm:mt-14">
            <h2 className="mb-5 text-xl font-semibold text-black">
              Project Preview
            </h2>

            {project.images.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.images.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="overflow-hidden rounded-2xl border border-black/10 bg-[#e6e8e5]"
                  >
                    <img
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-black/10 bg-[#e6e8e5] text-black/35">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/70">
                  <FiImage className="text-3xl" />
                </div>

                <span className="text-xs font-medium uppercase tracking-[0.15em]">
                  Project Preview
                </span>
              </div>
            )}
          </div>

          {/* Project Information */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/10 pt-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-black">
                About the Project
              </h2>

              <p className="mt-4 text-sm leading-7 text-black/65">
                {project.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-black">
                Technologies Used
              </h2>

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
