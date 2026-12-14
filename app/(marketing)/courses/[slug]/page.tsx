import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import {
  Clock,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Briefcase,
  Layers,
  Code2,
  MessageCircle,
  HelpCircle,
  ChevronRight,
  IndianRupee,
  FileDown,
  MapPin,
} from "lucide-react"

import { siteConfig } from "@/config/site"
import {
  COURSE_SEO_META,
  SEO_COURSE_SLUGS,
  getCourseBySlug,
} from "@/config/courses"
import { constructMetadata } from "@/lib/utils"
import { CounsellingCourseLink } from "@/lib/counselling-selection"
import { FeeTransparencySection } from "@/components/sections/fee-transparency-section"
import { ShimmerButton } from "@/registry/magicui/shimmer-button"
import { BorderBeam } from "@/registry/magicui/border-beam"

interface CoursePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return SEO_COURSE_SLUGS.map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    return {
      title: "Course Not Found | SmartEdge Academy",
    }
  }

  const seoMeta = COURSE_SEO_META[course.slug]

  return constructMetadata({
    title:
      seoMeta?.title || `${course.title} Course in Bhiwandi | SmartEdge Academy`,
    description:
      seoMeta?.description ||
      `Learn ${course.title} in ${course.duration} offline AC lab batches in Gauripada, Bhiwandi starting from ₹5,000 with projects & job assistance.`,
    canonicalUrl: `/courses/${course.slug}`,
    keywords: [
      `${course.title} in Bhiwandi`,
      `${course.title} classes in Bhiwandi 421305`,
      `${course.title} course fees Bhiwandi`,
      `${course.title} near Dhamankar Naka 421302`,
      ...siteConfig.keywords,
    ],
  })
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  const syllabusWhatsAppUrl = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(
    `Hello SmartEdge Academy Bhiwandi, please send the complete Syllabus, Batch Timings, and Fee Structure (starting ${course.startingFee}) for ${course.title}.`
  )}`

  const localFaqs = [
    ...course.faqs,
    {
      question: `What is the starting fee and duration for ${course.title} in Bhiwandi?`,
      answer: `Fees at SmartEdge Academy start from ₹5,000/- for fast-track modules, with flexible ${course.duration} (${course.durationOptions.join(" / ")}) options and monthly installments available at our Gauripada (421305) campus.`,
    },
    {
      question: `Where are ${course.title} offline lab classes conducted?`,
      answer: `All offline practical classes take place in AC computer labs at 1st Floor, Laxmi Ajit Complex, Mubeen Master Rd, near Shiv Mandir, opp. Curewell Pharmacy, Gauripada, Bhiwandi 421305 (Mon–Sat: 09:00 AM – 07:00 PM).`,
    },
  ]

  // Single unified Course + BreadcrumbList JSON-LD graph referencing global #organization
  const courseGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${siteConfig.url}/courses/${course.slug}#course`,
        name: `${course.title} in Bhiwandi`,
        description: course.shortDescription,
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
        educationalCredentialAwarded:
          "SmartEdge Academy Certificate of Completion",
        timeRequired: course.duration,
        occupationalCredentialAwarded:
          course.careerOpportunities.roles.join(", "),
        offers: {
          "@type": "Offer",
          category: "Paid",
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: course.numericPrice,
            maxPrice: 35000,
            priceCurrency: "INR",
          },
          availability: "https://schema.org/InStock",
          url: `${siteConfig.url}/courses/${course.slug}`,
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: ["Onsite", "Blended"],
          location: {
            "@type": "Place",
            name: "SmartEdge Academy Bhiwandi Campus",
            address: siteConfig.contact.fullAddress,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/courses/${course.slug}#breadcrumb`,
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
            name: "All Courses",
            item: `${siteConfig.url}/courses`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${course.title} in Bhiwandi`,
            item: `${siteConfig.url}/courses/${course.slug}`,
          },
        ],
      },
    ],
  }

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseGraphSchema) }}
      />

      {/* Breadcrumb Header */}
      <div className="border-b border-border/50 bg-slate-50/70 dark:bg-slate-900/40 py-3">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3 text-slate-400" />
            <Link href="/courses" className="hover:text-foreground transition-colors">
              Courses
            </Link>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-[#087BDF] font-semibold">
              {course.title} in Bhiwandi
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden py-12 md:py-20 bg-gradient-to-b from-[#062B67]/10 via-background to-background dark:from-[#031B43] dark:via-background dark:to-background border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="rounded-full bg-[#FFD928] px-3 py-1 text-xs font-black text-[#062B67]">
                  {course.startingFee}
                </span>
                <span className="rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-1 text-xs font-bold text-[#087BDF] dark:text-cyan-400">
                  {course.category}
                </span>
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  100% Job Assistance*
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Clock className="size-3.5 text-slate-400" />
                  <span>{course.duration}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-[#062B67] dark:text-white tracking-tight leading-tight">
                {course.title} in Bhiwandi | Fees Starting ₹5,000/- | 100% Job Assistance
              </h1>
              <div className="mt-2 text-base sm:text-lg font-semibold text-[#087BDF] dark:text-cyan-400">
                {course.subtitle}
              </div>

              <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                {course.fullDescription}
              </p>

              {/* Duration Options Pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Track Options:
                </span>
                {course.durationOptions.map((opt) => (
                  <span
                    key={opt}
                    className="rounded-xl border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 px-3 py-1 text-xs font-bold text-[#062B67] dark:text-cyan-300"
                  >
                    {opt}
                  </span>
                ))}
              </div>

              {/* Eligibility Bar */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-900 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                <GraduationCap className="size-4 text-[#087BDF] shrink-0" />
                <span>
                  <strong>Eligibility:</strong> {course.eligibility}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <CounsellingCourseLink courseTitle={course.title} className="inline-flex">
                  <ShimmerButton
                    as="span"
                    shimmerColor="#FFD928"
                    background="linear-gradient(135deg, #062B67 0%, #087BDF 100%)"
                    className="px-7 py-3 text-sm font-bold text-white shadow-md"
                  >
                    <span>Book Free Demo Class</span>
                    <ArrowRight className="size-4 ml-2" />
                  </ShimmerButton>
                </CounsellingCourseLink>

                <a
                  href={syllabusWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-xs font-bold shadow-xs transition-colors"
                >
                  <FileDown className="size-4" />
                  <span>Download Syllabus &amp; Fee Structure on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Card: Quick Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl border-2 border-[#FFD928] bg-card p-6 shadow-xl relative overflow-hidden">
                <BorderBeam
                  size={180}
                  duration={10}
                  delay={0}
                  colorFrom="#FFD928"
                  colorTo="#087BDF"
                />

                <div className="text-xs font-bold uppercase tracking-wider text-[#087BDF] mb-1">
                  Course Snapshot
                </div>
                <h2 className="text-xl font-black text-[#062B67] dark:text-white mb-4">
                  Fees, Duration &amp; Lab Facts
                </h2>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-slate-500">Starting Fee:</span>
                    <span className="font-black text-[#062B67] dark:text-[#FFD928] flex items-center gap-1">
                      <IndianRupee className="size-3.5" />
                      {course.startingFee}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-slate-500">Duration Options:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-slate-500">Job Assistance:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      100% Support*
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-slate-500">Avg Starting Package:</span>
                    <span className="font-bold text-[#062B67] dark:text-white">
                      {course.careerOpportunities.avgSalary}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-slate-500">Campus Lab Mode:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      Offline AC Lab (Gauripada)
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-border/50">
                  <div className="text-[11px] font-bold text-slate-500 mb-2 uppercase">
                    Tools &amp; Tech Stack:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {course.toolsAndTech.map((tool, idx) => (
                      <span
                        key={idx}
                        className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            {/* Skills Covered Section */}
            <div>
              <h2 className="text-2xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <Code2 className="size-6 text-[#087BDF]" />
                <span>Skills You Will Master</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.skillsCovered.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-3.5 shadow-2xs"
                  >
                    <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Capstone Projects Section */}
            <div>
              <h2 className="text-2xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <Layers className="size-6 text-[#087BDF]" />
                <span>Bhiwandi &amp; Enterprise Capstone Projects</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Recruiters hire proof of work. During this program at our Gauripada lab, you will build real-world projects deployed online with full GitHub documentation.
              </p>
              <div className="space-y-4">
                {course.whatYouWillBuild.map((project, pIdx) => (
                  <div
                    key={pIdx}
                    className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 shadow-xs hover:border-[#087BDF]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="size-6 rounded-full bg-sky-100 dark:bg-sky-950 text-[#087BDF] dark:text-cyan-400 text-xs font-bold flex items-center justify-center">
                        {pIdx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Curriculum Module Breakdown */}
            <div>
              <h2 className="text-2xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <Calendar className="size-6 text-[#087BDF]" />
                <span>Curriculum &amp; Module Breakdown</span>
              </h2>
              <div className="space-y-4">
                {course.curriculum.map((mod, mIdx) => (
                  <div
                    key={mIdx}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5 shadow-2xs"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#062B67] dark:text-cyan-300 mb-3 flex items-center gap-2">
                      <span className="size-5 rounded-full bg-[#062B67] text-[#FFD928] text-[10px] font-black flex items-center justify-center">
                        {mIdx + 1}
                      </span>
                      <span>{mod.title}</span>
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 pl-7">
                      {mod.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-1.5">
                          <span className="size-1.5 rounded-full bg-[#087BDF]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Local FAQs */}
            <div>
              <h2 className="text-2xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <HelpCircle className="size-6 text-[#087BDF]" />
                <span>Frequently Asked Questions in Bhiwandi</span>
              </h2>
              <div className="space-y-3">
                {localFaqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Career Opportunities Card */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 shadow-xs">
              <div className="flex items-center gap-2.5 mb-4">
                <Briefcase className="size-5 text-[#087BDF]" />
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Career Pathways
                </h3>
              </div>

              <div className="mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Target Job Roles:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {course.careerOpportunities.roles.map((role, rIdx) => (
                    <span
                      key={rIdx}
                      className="rounded-lg bg-sky-50 dark:bg-sky-950 px-2.5 py-1 text-xs font-semibold text-[#062B67] dark:text-sky-300 border border-sky-100 dark:border-sky-900"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Hiring Industries:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {course.careerOpportunities.hiringIndustries.map((ind, iIdx) => (
                    <span
                      key={iIdx}
                      className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs text-slate-700 dark:text-slate-300"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Campus Visit Card */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087BDF] mb-2">
                <MapPin className="size-4" />
                <span>Offline AC Computer Labs</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                {siteConfig.contact.fullAddress}
              </p>
              <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-3">
                {siteConfig.contact.hours}
              </p>
              <a
                href={siteConfig.contact.googleMapsCidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#087BDF] hover:underline inline-flex items-center gap-1"
              >
                <span>Get Google Maps Directions</span>
                <ArrowRight className="size-3" />
              </a>
            </div>

            {/* Booking Counselling Card */}
            <div className="rounded-3xl border-2 border-[#062B67] bg-gradient-to-br from-[#062B67] to-[#031B43] text-white p-6 shadow-xl text-center">
              <Sparkles className="size-8 text-[#FFD928] mx-auto mb-2" />
              <h3 className="text-xl font-black text-white">
                Book Free Demo Class
              </h3>
              <p className="mt-2 text-xs text-slate-200 leading-relaxed">
                Visit our Gauripada campus or schedule a 1-on-1 counseling session to get batch timings &amp; fees starting from ₹5,000/-.
              </p>

              <CounsellingCourseLink
                courseTitle={course.title}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD928] text-[#062B67] font-black text-xs py-3 hover:bg-yellow-300 transition-colors shadow-md"
              >
                <span>Book Free Counselling</span>
                <ArrowRight className="size-4" />
              </CounsellingCourseLink>

              <a
                href={syllabusWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 transition-colors"
              >
                <MessageCircle className="size-4" />
                <span>WhatsApp Syllabus &amp; Fees</span>
              </a>

              <div className="mt-4 text-[11px] text-slate-300">
                Or call:{" "}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="font-bold text-white hover:underline"
                >
                  {siteConfig.contact.displayPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeeTransparencySection defaultCourse={course.title} />
    </div>
  )
}
