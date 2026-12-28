
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogs, getBlogBySlug } from "@/data/blogs";

interface BlogDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return { title: "Story Not Found" };
  }

  return {
    title: `${blog.title} | Shanto Karmoker`,
    description: blog.excerpt,
  };
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article className="px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-4xl">

          {/* Back Button */}
          <Link
            href="/blog"
            className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-black/60 transition-colors hover:text-[#183b2b]"
          >
            <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
            Back to Stories
          </Link>

          {/* Article Header */}
          <header>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#183b2b]">
              {blog.category}
            </p>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl">
              {blog.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-black/60 sm:text-lg">
              {blog.excerpt}
            </p>

            {/* Meta Information */}
            <div className="mt-7 flex flex-wrap items-center gap-5 border-y border-black/10 py-4 text-sm text-black/55">
              <span className="flex items-center gap-2">
                <FiCalendar className="text-[#183b2b]" />
                {blog.publishedAt}
              </span>

              <span className="flex items-center gap-2">
                <FiClock className="text-[#183b2b]" />
                {blog.readTime}
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl bg-[#e6e8e5]">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Article Content */}
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="space-y-6">
              {blog.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-black/75 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-12 border-t border-black/10 pt-7">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-black">
                Topics
              </h2>

              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-black/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Back to Blog */}
            <div className="mt-12 border-t border-black/10 pt-7">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#183b2b]"
              >
                Explore More Stories
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
