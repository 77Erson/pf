import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { BlogsClient } from "@/components/blogs/blogs-client";
import { getAllBlogs } from "@/lib/supabase/blogs-service";

export const metadata: Metadata = {
  title: "Case Studies & Playbooks",
  description:
    "Case studies and playbooks from erson.studio on personal brand strategy, hooks and short-form content for coaches and experts.",
  openGraph: {
    title: "Case Studies & Playbooks",
    description:
      "Case studies and playbooks from erson.studio.",
    url: "https://www.erson.studio/blogs",
  },
  alternates: {
    canonical: "https://www.erson.studio/blogs",
  },
};

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  return (
    <>
      <main className="relative overflow-hidden min-h-screen pt-24 pb-16">
        <Navbar />
        <BlogsClient initialBlogs={blogs} />
        <Footer />
      </main>
      <ScrollToTop />
    </>
  );
}

