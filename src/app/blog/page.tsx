
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogs } from "@/data/blogs";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-black/60 transition-colors hover:text-[#183b2b]"
            >
              <FiArrowLeft />
              Back to Home
            </Link>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#183b2b]">
              My Experiences
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl lg:text-6xl">
              Stories & Insights
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
              A collection of my learning experiences, development
              journey, project challenges, and thoughts about technology.
            </p>
          </div>

          {/* Blog List */}
          <div className="border-t border-black/10">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group border-b border-black/10 py-7 sm:py-9"
              >
                <Link
                  href={`/blog/${blog.slug}`}
                  className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[220px_1fr] sm:gap-8 lg:grid-cols-[280px_1fr_40px]"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#e6e8e5]">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium">
                      <span className="uppercase tracking-wider text-[#183b2b]">
                        {blog.category}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-black/30" />

                      <span className="text-black/50">
                        {blog.publishedAt}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-black/30" />

                      <span className="text-black/50">
                        {blog.readTime}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold leading-snug text-black transition-colors duration-300 group-hover:text-[#183b2b] sm:text-2xl lg:text-3xl">
                      {blog.title}
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
                      {blog.excerpt}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#183b2b]">
                      Read Full Story
                      <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="hidden justify-end lg:flex">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#183b2b] transition-all duration-300 group-hover:border-[#183b2b] group-hover:bg-[#183b2b] group-hover:text-white">
                      <FiArrowUpRight className="text-lg" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {blogs.length === 0 && (
            <p className="py-16 text-center text-black/50">
              No stories available yet.
            </p>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}
