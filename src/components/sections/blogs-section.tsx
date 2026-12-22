"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogsData } from "@/data/blogs";
import { BlogCard } from "@/components/ui/blog-card";
import { SectionHeader } from "@/components/ui/section-header";

export function BlogsSection({ index = "05" }: { index?: string }) {
  const featuredBlogs = blogsData.slice(0, 3);

  return (
    <section id="case-studies" className="section">
      <div className="container-custom">
        <SectionHeader
          index={index}
          label="Case studies"
          title={
            <>
              Receipts, <span className="text-accent">not advice.</span>
            </>
          }
          description="Breakdowns of real projects: what we changed, why, and what happened to the numbers."
          aside={
            <Link href="/blogs" className="btn-outline">
              All case studies
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredBlogs.map((blog, index) => (
            <BlogCard key={blog.id} blog={blog} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
