import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { blogArticles } from "@/constant/blog";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Automotive Blog & Car Care Guides",
  description:
    "Practical car maintenance guides, VIN check tips, genuine spare parts advice, and roadside safety articles for Nigerian drivers and car owners.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Oga Mechanic Journal — Car Care & Buying Guides",
    description:
      "Practical VIN check tips, genuine OEM spare parts advice, maintenance checklists, and roadside safety guides for Nigerian drivers.",
    url: "https://www.ogamechanic.org/blog",
    type: "website",
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Oga Mechanic Journal",
  url: "https://www.ogamechanic.org/blog",
  publisher: {
    "@id": "https://www.ogamechanic.org/#organization",
  },
  blogPost: blogArticles.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    url: `https://www.ogamechanic.org/blog/${article.slug}`,
    articleSection: article.category,
    inLanguage: "en-NG",
  })),
};

export default function BlogPage() {
  const featuredArticle =
    blogArticles.find((article) => article.featured) || blogArticles[0];
  const articles = blogArticles.filter(
    (article) => article.slug !== featuredArticle.slug
  );

  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <JsonLdScript data={blogSchema} />
      <PageHero
        image={images.abouthero}
        title="Oga Mechanic Journal"
        alt="Oga Mechanic automotive guides and car care articles"
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Featured Editorial Lead Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 mb-16 border-b border-gray-200">
            <Link
              href={`/blog/${featuredArticle.slug}`}
              className="lg:col-span-6 relative h-[300px] sm:h-[360px] rounded-2xl overflow-hidden bg-gray-100 group block"
            >
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]">
                <span className="text-[#D30309]">{featuredArticle.category}</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500">{featuredArticle.readTime}</span>
              </div>

              <Link href={`/blog/${featuredArticle.slug}`} className="block group">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight leading-tight group-hover:text-[#D30309] transition-colors">
                  {featuredArticle.title}
                </h2>
              </Link>

              <p className="text-gray-600 text-base leading-relaxed">
                {featuredArticle.excerpt}
              </p>

              {featuredArticle.highlights && (
                <ul className="space-y-2.5 pt-2">
                  {featuredArticle.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-gray-700"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D30309] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-gray-950 hover:text-[#D30309] transition-colors"
                >
                  <span>Read full guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Column Visual Editorial Grid */}
          <div className="mb-10 flex items-end justify-between gap-4">
            <h3 className="text-2xl font-bold text-gray-950 tracking-tight">
              Latest Car Care &amp; Ownership Guides
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.slug} className="group flex flex-col">
                <Link
                  href={`/blog/${article.slug}`}
                  className="relative h-[210px] rounded-xl overflow-hidden bg-gray-100 mb-5 block"
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] mb-2.5">
                  <span className="text-[#D30309]">{article.category}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500">{article.readTime}</span>
                </div>

                <Link href={`/blog/${article.slug}`}>
                  <h4 className="text-xl font-bold text-gray-950 leading-snug mb-3 group-hover:text-[#D30309] transition-colors">
                    {article.title}
                  </h4>
                </Link>

                <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                  {article.excerpt}
                </p>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-[#D30309] transition-colors w-fit"
                >
                  <span>Read guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
