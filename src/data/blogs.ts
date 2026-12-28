
import blogsData from "./blogs.json";
import type { Blog } from "@/types/blog";

export const blogs: Blog[] = blogsData as Blog[];

export const getBlogBySlug = (
  slug: string
): Blog | undefined => {
  return blogs.find((blog) => blog.slug === slug);
};
