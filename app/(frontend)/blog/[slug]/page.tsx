import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCalendarAlt, FaUserAlt } from "react-icons/fa";
import {
  getIndustrialBlog,
  getIndustrialBlogImage,
} from "@/lib/blogs";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import SocialBar from "@/components/SocialBar";
import Footer from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getIndustrialBlog(slug);
  if (!blog) return {};

  return {
    title: blog.title,
    description: blog.excerpt || undefined,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getIndustrialBlog(slug);
  if (!blog) notFound();

  const imageUrl = getIndustrialBlogImage(blog.imageUrl);
  const date = blog.publishedAt;
  const formattedDate = date ? new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }) : "";

  return <><TopBar /><Navbar /><SocialBar /><main className="blog-detail-page compact-page min-h-screen bg-[#ffffff]">
    <section className="border-b border-[#FF7A00]/25 bg-[#081A3A] text-white"><div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8"><div className="flex gap-2 text-sm text-white/60"><Link href="/" className="hover:text-[#FF7A00]">Home</Link><span>/</span><Link href="/blog" className="hover:text-[#FF7A00]">Blog</Link><span>/</span><span className="text-[#FF7A00]">Article</span></div><span className="mt-7 inline-flex rounded-full bg-[#FF7A00] px-4 py-2 text-[10px] font-black uppercase tracking-wider text-[#081A3A]">Industrial Insights</span><h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">{blog.title}</h1><div className="mt-6 flex gap-5 text-sm text-white/70"><span className="flex items-center gap-2"><FaUserAlt className="text-[#FF7A00]" />Admin</span>{formattedDate && <span className="flex items-center gap-2"><FaCalendarAlt className="text-[#FF7A00]" />{formattedDate}</span>}</div></div></section>
    <section className="py-12 sm:py-16"><article className="mx-auto max-w-5xl overflow-hidden rounded-[26px] border border-[#081A3A]/15 bg-white shadow-[0_16px_50px_rgba(8,26,58,0.08)]">{imageUrl && <div className="relative aspect-video"><Image src={imageUrl} alt={blog.imageAlt || blog.title} fill priority sizes="(max-width: 1100px) 100vw, 1000px" className="object-cover" /></div>}<div className="px-6 py-8 sm:px-10 lg:px-14">{blog.excerpt && <div className="mb-8 rounded-2xl border border-[#FF7A00]/25 bg-[#FFFFFF] p-5 text-lg font-semibold leading-8 text-[#081A3A]">{blog.excerpt}</div>}{blog.richContentHtml ? <div className="industrial-blog-rich-content break-words text-base leading-8 text-[#0A2E73]" dangerouslySetInnerHTML={{ __html: blog.richContentHtml }} /> : <div className="whitespace-pre-line text-base leading-8 text-[#0A2E73]">{blog.content || "Blog content is not available."}</div>}<div className="my-10 h-px bg-[#081A3A]/10" /><Link href="/blog" className="inline-flex items-center gap-2 rounded-xl border border-[#081A3A] px-5 py-3 text-sm font-black text-[#081A3A] transition hover:bg-[#081A3A] hover:text-white"><FaArrowLeft />Back to Blogs</Link></div></article></section>
  </main><Footer /></>;
}
