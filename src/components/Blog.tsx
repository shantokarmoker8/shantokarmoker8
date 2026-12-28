
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

import { blogs } from "@/data/blogs";

export default function Blog() {
  const recentBlogs = blogs.slice(0, 2);

  return (
    <section
      id="blog"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#183b2b]">
              My Experiences
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
              Stories & Insights
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-black/60 sm:text-base">
              Thoughts, experiences, and lessons from my journey
              in web development and technology.
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#183b2b]"
          >
            View All Stories
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Editorial Blog List */}
        <div className="border-t border-black/10">
          {recentBlogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group border-b border-black/10 py-7 sm:py-9"
            >
              <Link
                href={`/blog/${blog.slug}`}
                className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[220px_1fr] sm:gap-8 lg:grid-cols-[280px_1fr_40px]"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#e6e8e5]">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col">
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

                  <h3 className="text-xl font-semibold leading-snug text-black transition-colors duration-300 group-hover:text-[#183b2b] sm:text-2xl lg:text-3xl">
                    {blog.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
                    {blog.excerpt}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#183b2b]">
                    Read Full Story
                    <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>

                {/* Desktop Arrow */}
                <div className="hidden justify-end lg:flex">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#183b2b] transition-all duration-300 group-hover:border-[#183b2b] group-hover:bg-[#183b2b] group-hover:text-white">
                    <FiArrowUpRight className="text-lg" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
