import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  CheckCircle2,
  GraduationCap,
  ListChecks,
  Phone,
  Sparkles,
} from "lucide-react"

import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/config/blog"
import { siteConfig } from "@/config/site"
import { constructMetadata } from "@/lib/utils"
import { FeeTransparencySection } from "@/components/sections/fee-transparency-section"

interface BlogArticlePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getBlogArticleBySlug(slug)

  if (!article) {
    return {
      title: "Guide Not Found | SmartEdge Academy",
    }
  }

  return constructMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    canonicalUrl: `/blog/${article.slug}`,
    keywords: [...article.tags, ...siteConfig.keywords],
  })
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params
  const article = getBlogArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${siteConfig.url}/blog/${article.slug}#article`,
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.publishedDate,
        dateModified: article.lastModified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteConfig.url}/blog/${article.slug}`,
        },
        author: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: "SmartEdge Academy Curriculum & Career Team",
        },
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        image: siteConfig.ogImage,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/blog/${article.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog & Guides",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${siteConfig.url}/blog/${article.slug}`,
          },
        ],
      },
    ],
  }

  const otherGuides = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  )

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumbs */}
      <div className="border-b border-border/50 bg-slate-50/70 dark:bg-slate-900/40 py-3">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3 text-slate-400 shrink-0" />
            <Link href="/blog" className="hover:text-foreground transition-colors">
              Blog &amp; Guides
            </Link>
            <ChevronRight className="size-3 text-slate-400 shrink-0" />
            <span className="text-[#087BDF] font-semibold truncate">
              {article.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Article Hero */}
      <section className="py-10 md:py-16 bg-gradient-to-b from-[#062B67]/8 via-background to-background border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087BDF] hover:underline mb-5"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to All Career Guides</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4 text-xs">
            <span className="rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-1 font-bold text-[#087BDF] dark:text-cyan-300">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <Clock className="size-3.5" />
              {article.readTime}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <Calendar className="size-3.5" />
              Updated {article.lastModified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#062B67] dark:text-white tracking-tight leading-[1.15]">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.summary}
          </p>

          {/* Editorial Team Attribution */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border/60">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-[#062B67] text-[#FFD928] flex items-center justify-center font-black text-sm">
                SE
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  SmartEdge Academy Curriculum &amp; Career Team
                </div>
                <div className="text-xs text-slate-500">
                  Practical IT &amp; AI Lab Mentors • Gauripada, Bhiwandi (421305)
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body + TOC */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* TOC Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <nav
                aria-label="Table of Contents"
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#062B67] dark:text-cyan-400 mb-3">
                  <ListChecks className="size-4" />
                  <span>In This Career Guide</span>
                </div>
                <ol className="space-y-2 text-sm">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-slate-600 dark:text-slate-300 hover:text-[#087BDF] transition-colors flex items-start gap-2"
                      >
                        <span className="font-bold text-[#087BDF] shrink-0">
                          {idx + 1}.
                        </span>
                        <span>{sec.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Related Courses Box */}
              <div className="rounded-2xl border border-[#087BDF]/20 bg-sky-50/60 dark:bg-sky-950/30 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#087BDF] dark:text-cyan-300">
                  <GraduationCap className="size-4" />
                  <span>Recommended Bhiwandi Courses</span>
                </div>
                <div className="space-y-2.5">
                  {article.relatedCourses.map((rc) => (
                    <Link
                      key={rc.slug}
                      href={`/courses/${rc.slug}`}
                      className="block rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 hover:border-[#087BDF] transition-colors"
                    >
                      <div className="text-xs font-extrabold text-[#062B67] dark:text-white">
                        {rc.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 flex items-center justify-between">
                        <span>{rc.duration} • From ₹5,000/-</span>
                        <ArrowRight className="size-3 text-[#087BDF]" />
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/career-counselling"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#062B67] hover:bg-[#087BDF] text-white font-bold text-xs py-2.5 transition-colors"
                >
                  <Sparkles className="size-3.5 text-[#FFD928]" />
                  <span>Book Free Campus Counselling</span>
                </Link>
              </div>
            </aside>

            {/* Article Sections */}
            <article className="lg:col-span-8 space-y-10">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-black text-[#062B67] dark:text-white tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xs my-4">
                      <table className="w-full min-w-[540px] text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#062B67] text-white text-xs uppercase tracking-wider">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="py-3 px-4 font-bold"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-sky-50/40 dark:hover:bg-slate-900/40"
                            >
                              {row.map((cell, cIdx) =>
                                cIdx === 0 ? (
                                  <th
                                    key={cIdx}
                                    scope="row"
                                    className="py-3 px-4 font-bold text-[#062B67] dark:text-white align-top"
                                  >
                                    {cell}
                                  </th>
                                ) : (
                                  <td
                                    key={cIdx}
                                    className="py-3 px-4 text-slate-600 dark:text-slate-300 align-top"
                                  >
                                    {cell}
                                  </td>
                                )
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              {/* Inline Demo Callout */}
              <div className="rounded-3xl bg-[#031B43] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#FFD928]">
                    Practical Next Step in Bhiwandi
                  </div>
                  <h3 className="text-xl font-black">
                    Want a personalized career roadmap &amp; free AC lab demo?
                  </h3>
                  <p className="text-xs sm:text-sm text-sky-100/85">
                    Visit 1st Floor, Laxmi Ajit Complex, Gauripada (421305) Mon–Sat
                    9 AM–7 PM or call our admissions desk directly.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/career-counselling"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFD928] text-[#031B43] font-extrabold text-xs px-5 py-3 hover:bg-yellow-300 transition-colors"
                  >
                    <span>Book Free Demo Class</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 text-white font-bold text-xs px-4 py-3 hover:bg-white/20 transition-colors"
                  >
                    <Phone className="size-3.5" />
                    <span>{siteConfig.contact.displayPhone}</span>
                  </a>
                </div>
              </div>

              {/* Other Guides */}
              <div className="pt-6 border-t border-border/60">
                <h2 className="text-lg font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                  <BookOpen className="size-4 text-[#087BDF]" />
                  <span>More Career &amp; Tech Guides</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {otherGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/blog/${g.slug}`}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#087BDF] transition-colors flex flex-col justify-between"
                    >
                      <div className="text-xs font-bold text-[#087BDF] mb-1">
                        {g.category}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-3 mb-2">
                        {g.title}
                      </div>
                      <span className="text-xs font-bold text-[#087BDF] inline-flex items-center gap-1">
                        <span>Read {g.title.split(":")[0]}</span>
                        <ArrowRight className="size-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <FeeTransparencySection />
    </div>
  )
}
