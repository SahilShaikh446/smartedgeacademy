import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  MapPin,
  Clock,
  Navigation,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Bus,
  ChevronRight,
  GraduationCap,
  HelpCircle,
  Sparkles,
} from "lucide-react"

import { siteConfig } from "@/config/site"
import { LOCAL_AREAS, getLocationBySlug } from "@/config/locations"
import { constructMetadata } from "@/lib/utils"
import { FeeTransparencySection } from "@/components/sections/fee-transparency-section"
import { ShimmerButton } from "@/registry/magicui/shimmer-button"

interface LocationPageProps {
  params: Promise<{
    area: string
  }>
}

export async function generateStaticParams() {
  return LOCAL_AREAS.map((loc) => ({
    area: loc.slug,
  }))
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { area } = await params
  const location = getLocationBySlug(area)

  if (!location) {
    return { title: "Location Not Found | SmartEdge Academy" }
  }

  return constructMetadata({
    title: location.seoTitle,
    description: location.seoDescription,
    canonicalUrl: `/locations/${location.slug}`,
    keywords: [
      `IT Training Institute near ${location.shortLabel}`,
      `Computer Classes ${location.areaName}`,
      `AI Courses ${location.pinCode}`,
      ...siteConfig.keywords,
    ],
  })
}

export default async function LocationAreaPage({ params }: LocationPageProps) {
  const { area } = await params
  const location = getLocationBySlug(area)

  if (!location) {
    notFound()
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
        name: "Contact & Campus",
        item: `${siteConfig.url}/contact`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.areaName,
        item: `${siteConfig.url}/locations/${location.slug}`,
      },
    ],
  }

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-border/50 bg-slate-50/70 dark:bg-slate-900/40 py-3">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="size-3 text-slate-400" />
            <Link href="/contact" className="hover:text-foreground">
              Bhiwandi Campus
            </Link>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="text-[#087BDF] font-semibold">
              {location.areaName}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-[#062B67]/10 via-background to-background dark:from-[#031B43] dark:via-background dark:to-background border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="rounded-full bg-[#FFD928] text-[#062B67] px-3 py-1 text-xs font-black">
                PIN {location.pinCode}
              </span>
              <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-xs font-bold inline-flex items-center gap-1">
                <Clock className="size-3.5" />
                <span>{location.travelTime} to Campus</span>
              </span>
              <span className="rounded-full bg-sky-100 dark:bg-sky-950 text-[#087BDF] dark:text-cyan-300 px-3 py-1 text-xs font-bold">
                Courses From ₹5,000/-
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#062B67] dark:text-white tracking-tight leading-tight">
              {location.headline}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {location.localDemandSummary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/career-counselling" className="inline-flex">
                <ShimmerButton
                  as="span"
                  shimmerColor="#FFD928"
                  background="linear-gradient(135deg, #062B67 0%, #087BDF 100%)"
                  className="px-7 py-3.5 text-sm font-bold text-white shadow-md"
                >
                  <span>Visit Campus for Free Career Counselling</span>
                  <ArrowRight className="size-4 ml-2" />
                </ShimmerButton>
              </Link>

              <a
                href={siteConfig.contact.googleMapsCidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#062B67] dark:border-cyan-400 px-5 py-3 text-xs font-bold text-[#062B67] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                <Navigation className="size-4 text-[#087BDF]" />
                <span>Google Maps Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Commute & Top Courses Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Route & Landmarks */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <Bus className="size-5 text-[#087BDF]" />
                <span>How to Reach SmartEdge Academy from {location.shortLabel}</span>
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                <div className="rounded-xl bg-sky-50 dark:bg-sky-950/60 p-3 border border-sky-100 dark:border-sky-900">
                  <div className="text-slate-500 font-semibold">Travel Time</div>
                  <div className="text-sm font-black text-[#062B67] dark:text-white mt-0.5">
                    {location.travelTime}
                  </div>
                </div>
                <div className="rounded-xl bg-sky-50 dark:bg-sky-950/60 p-3 border border-sky-100 dark:border-sky-900">
                  <div className="text-slate-500 font-semibold">Approx Distance</div>
                  <div className="text-sm font-black text-[#062B67] dark:text-white mt-0.5">
                    {location.distance}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 mb-5">
                {location.routeSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <span className="size-5 rounded-full bg-[#062B67] text-[#FFD928] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="text-xs font-bold uppercase text-slate-400 mb-2">
                  Nearby Route Landmarks:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {location.landmarks.map((lm) => (
                    <span
                      key={lm}
                      className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {lm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Campus NAP Card */}
            <div className="rounded-3xl bg-[#031B43] text-white p-6 sm:p-8 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#FFD928] mb-2">
                <MapPin className="size-4" />
                <span>SmartEdge Academy Campus</span>
              </div>
              <p className="text-sm font-semibold leading-relaxed text-slate-100">
                {siteConfig.contact.fullAddress}
              </p>
              <p className="text-xs text-slate-300 mt-2">
                {siteConfig.contact.hours} • Email: {siteConfig.contact.email}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD928] text-[#062B67] px-4 py-2 text-xs font-black"
                >
                  <Phone className="size-3.5" />
                  <span>Call {siteConfig.contact.displayPhone}</span>
                </a>
                <a
                  href={siteConfig.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-4 py-2 text-xs font-bold"
                >
                  <MessageCircle className="size-3.5" />
                  <span>WhatsApp Counselling</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Popular Courses + FAQs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <GraduationCap className="size-5 text-[#087BDF]" />
                <span>Popular Courses for {location.shortLabel} Students</span>
              </h2>

              <div className="space-y-3">
                {location.topCourses.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/courses/${c.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#087BDF] transition-colors"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#087BDF]">
                        {c.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {c.duration} • <span className="font-bold text-[#062B67] dark:text-[#FFD928]">{c.fee}</span> • 100% Job Assistance*
                      </div>
                    </div>
                    <ArrowRight className="size-4 text-[#087BDF] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-black text-[#062B67] dark:text-white mb-4 flex items-center gap-2">
                <HelpCircle className="size-5 text-[#087BDF]" />
                <span>Local Student FAQs</span>
              </h2>
              <div className="space-y-4">
                {location.faqs.map((f, idx) => (
                  <div key={idx} className="border-b border-border/50 last:border-0 pb-3 last:pb-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {f.question}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enriched Local Batch Flexibility, Career Relevance & Campus Lab Visuals */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-black text-[#062B67] dark:text-white">
              Flexible Batch Timings &amp; Career Focus for {location.shortLabel}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Learners commuting from {location.shortLabel} ({location.pinCode}) do not have to sacrifice college lectures or work shifts. Our Gauripada AC labs operate Monday to Saturday from 09:00 AM to 07:00 PM with structured Morning, Afternoon, Evening, and Saturday lab practice sessions—saving students 2+ hours of daily train fatigue to Thane or Mumbai.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="font-black text-[#062B67] dark:text-cyan-400">Morning &amp; Afternoon</div>
                <div className="text-slate-500 mt-0.5">Ideal for degree college &amp; full-time job seekers</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <div className="font-black text-[#062B67] dark:text-cyan-400">Evening &amp; Saturday</div>
                <div className="text-slate-500 mt-0.5">Built for working logistics, MIS &amp; office staff</div>
              </div>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Local &amp; MMR Hiring Alignment:</strong> Train for logistics Power BI/MIS roles across Bhiwandi as well as software, cloud, and digital marketing careers in Thane &amp; Mumbai.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>100% Job Assistance*:</strong> Includes single-column ATS resume formatting, live GitHub portfolio projects, and 1-on-1 mock interviews before employer referrals.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xs">
              <Image
                src="/campus/ac-coding-lab.svg"
                alt={`SmartEdge Academy air-conditioned coding lab in Gauripada serving ${location.shortLabel} students`}
                width={480}
                height={320}
                className="w-full h-auto object-cover"
              />
              <div className="p-3 text-xs font-bold text-[#062B67] dark:text-slate-200">
                AC Computer Coding Lab — Gauripada Campus
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xs">
              <Image
                src="/campus/ai-innovation-desk.svg"
                alt={`Hands-on AI automation, Power BI and Digital Marketing training workstation near ${location.shortLabel}`}
                width={480}
                height={320}
                className="w-full h-auto object-cover"
              />
              <div className="p-3 text-xs font-bold text-[#062B67] dark:text-slate-200">
                AI Tools &amp; Analytics Practice Pods
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeeTransparencySection />
    </div>
  )
}
