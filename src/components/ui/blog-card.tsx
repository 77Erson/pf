"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/blogs";

interface BlogCardProps {
  blog: BlogPost;
  index?: number;
}

export function BlogCard({ blog, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group relative flex flex-col panel overflow-hidden card-hover"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary">
        <Image
          src={blog.coverImage}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em]">
          {blog.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5 md:p-6 gap-3">
        <p className="label-mono">
          {blog.brand?.name ? `${blog.brand.name} · ` : ""}
          {blog.readTime}
        </p>

        <h3 className="font-display text-xl font-bold leading-snug line-clamp-2 group-hover:text-accent transition-colors">
          <Link href={`/blogs/${blog.slug}`} className="after:absolute after:inset-0">
            {blog.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {blog.excerpt}
        </p>

        {blog.brand?.stats && (
          <p className="font-mono text-xs font-bold text-accent">{blog.brand.stats}</p>
        )}

        <div className="pt-3 border-t border-border flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="text-muted-foreground">{blog.date}</span>
          <span className="inline-flex items-center gap-1.5 text-accent group-hover:gap-2.5 transition-all">
            Read breakdown
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
