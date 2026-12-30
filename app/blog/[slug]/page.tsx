import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { blogArticles, getBlogArticleBySlug } from "@/constant/blog";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | Oga Mechanic Journal`,
      description: article.excerpt,
      url: `https://www.ogamechanic.org/blog/${article.slug}`,
      type: "article",
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = blogArticles.filter((a) => a.slug !== article.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    image: "https://www.ogamechanic.org/opengraph-image",
    inLanguage: "en-NG",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.ogamechanic.org/blog/${article.slug}`,
    },
    author: {
      "@type": "Organization",
      name: "Oga Mechanic Global",
      url: "https://www.ogamechanic.org",
    },
    publisher: {
      "@id": "https://www.ogamechanic.org/#organization",
    },
  };

  return (
    <main className="bg-white pt-28 lg:pt-32">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ]}
      />
      <JsonLdScript data={articleSchema} />

      <article className="max-w-4xl mx-auto px-6 pb-20">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-950 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>

        {/* Meta + Headline */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] mb-4">
          <span className="text-[#D30309]">{article.category}</span>
          <span className="text-gray-300">•</span>
          <span className="text-gray-500">{article.readTime}</span>
          <span className="text-gray-300">•</span>
          <span className="text-gray-500">{article.publishedAt}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.12] mb-6">
          {article.title}
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10">
          {article.excerpt}
        </p>

        {/* Hero Photo */}
        <div className="relative w-full h-[280px] sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden bg-gray-100 mb-12">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-gray-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-3 pt-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-base text-gray-700 leading-relaxed"
                    >
                      <Check className="w-5 h-5 text-[#D30309] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Service Action Box */}
          <div className="mt-12 p-7 sm:p-8 rounded-2xl bg-gray-50 border border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D30309] mb-1.5">
                Ready to try it?
              </p>
              <p className="text-lg font-bold text-gray-950">
                Get verified help straight from the Oga Mechanic app.
              </p>
            </div>

            <Link
              href={article.serviceCtaHref}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#D30309] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>{article.serviceCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      <section className="border-t border-gray-100 bg-gray-50/60 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-950 tracking-tight">
              More Car Care Guides
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-gray-600 hover:text-[#D30309] transition-colors"
            >
              View all guides
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group flex flex-col"
              >
                <div className="relative h-[200px] rounded-xl overflow-hidden bg-gray-100 mb-4">
                  <Image
                    src={related.image}
                    alt={related.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] mb-2">
                  <span className="text-[#D30309]">{related.category}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500">{related.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-950 leading-snug group-hover:text-[#D30309] transition-colors">
                  {related.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
