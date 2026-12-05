"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react"

import { siteConfig } from "@/config/site"

interface ComparisonRow {
  slug: string
  name: string
  track: string
  duration: string
  startingFee: string
  eligibility: string
  jobAssistance: string
}

export function SmartEdgeFeeComparisonTable() {
  const [filter, setFilter] = useState<"all" | "fast-track" | "career">("all")

  const rows: ComparisonRow[] = [
    {
      slug: "chatgpt-for-professionals",
      name: "ChatGPT for Professionals",
      track: "fast-track",
      duration: "1 – 2 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "google-gemini",
      name: "Google Gemini & Workspace AI",
      track: "fast-track",
      duration: "1 – 2 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "ai-tools-productivity",
      name: "AI Tools & Productivity",
      track: "fast-track",
      duration: "1 – 2 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / Office & Job Seekers",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "google-flow-ai-video",
      name: "Google Flow (AI Video & Voice)",
      track: "fast-track",
      duration: "2 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "Creators / 12th Pass / Any Stream",
      jobAssistance: "Portfolio & Freelance Support*",
    },
    {
      slug: "power-bi",
      name: "Power BI & Advanced Excel",
      track: "fast-track",
      duration: "2 – 3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / BCom / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "sql-developer",
      name: "SQL Developer",
      track: "fast-track",
      duration: "2 – 3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "n8n-workflow-automation",
      name: "n8n & Business Automation",
      track: "fast-track",
      duration: "2 – 3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "Any Graduate / Working Staff",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "digital-marketing-with-ai-bhiwandi",
      name: "Digital Marketing with AI (SEO, Ads, AEO/GEO)",
      track: "career",
      duration: "3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / BCom / BA / BMS / Any Stream",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "graphic-designer",
      name: "Graphic Designer with AI",
      track: "career",
      duration: "3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "10th / 12th Pass / Creative Stream",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "data-analytics-power-bi-bhiwandi",
      name: "Data Analyst (Excel, SQL, Power BI, Python)",
      track: "career",
      duration: "3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / BCom / BSc / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "antigravity-ai-development",
      name: "Antigravity (AI-Powered Software Dev)",
      track: "career",
      duration: "3 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "Beginners / CS / IT / Engineering",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "python-classes-bhiwandi",
      name: "Python Developer & PPA Automation",
      track: "career",
      duration: "3 – 5 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / BSc / BCA / Any Graduate",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "java-classes-bhiwandi",
      name: "Java Developer (Spring Boot & Microservices)",
      track: "career",
      duration: "3 – 6 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / IT & Non-IT Graduates",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "full-stack-development-bhiwandi",
      name: "MERN Stack / React & React Native",
      track: "career",
      duration: "4 – 6 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "12th Pass / BCA / BSc / Engineering",
      jobAssistance: "100% Job Assistance*",
    },
    {
      slug: "cloud-devops-bhiwandi",
      name: "Cloud & DevOps (AWS, Linux, Docker, K8s)",
      track: "career",
      duration: "3 – 6 Months",
      startingFee: "From ₹5,000/-",
      eligibility: "BSc IT / BCA / BTech / MCA",
      jobAssistance: "100% Job Assistance*",
    },
  ]

  const visibleRows =
    filter === "all" ? rows : rows.filter((r) => r.track === filter)

  return (
    <section
      id="fee-comparison"
      className="py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-100/70 dark:bg-sky-950 px-4 py-1.5 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <Sparkles className="size-3.5 text-[#FFD928]" />
            <span>Transparent Fees &amp; Track Comparison</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#062B67] dark:text-white tracking-tight">
            Course Fees, Durations &amp; Eligibility in Bhiwandi
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Compare 1-month fast-track AI courses starting from ₹5,000/- with 3 to 6-month job-ready software engineering programs at SmartEdge Academy.
          </p>

          {/* Filter Buttons */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-1">
            {[
              { id: "all", label: "All Tracks" },
              { id: "fast-track", label: "1–3 Month Fast-Track (From ₹5k)" },
              { id: "career", label: "3–6 Month Career Tracks" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "fast-track" | "career")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#062B67] text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Semantic HTML Table for Featured Snippets & AEO */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-card">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#062B67] text-white text-xs uppercase tracking-wider">
                <th scope="col" className="py-4 px-5 font-bold">Course Name</th>
                <th scope="col" className="py-4 px-4 font-bold">Duration</th>
                <th scope="col" className="py-4 px-4 font-bold">Starting Fee</th>
                <th scope="col" className="py-4 px-4 font-bold">Eligibility</th>
                <th scope="col" className="py-4 px-4 font-bold">Job Assistance</th>
                <th scope="col" className="py-4 px-5 font-bold text-right">Syllabus / Enquire</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
              {visibleRows.map((row) => {
                const waUrl = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(
                  `Hello SmartEdge Academy, please share the syllabus and complete fee structure for ${row.name} (${row.duration}).`
                )}`

                return (
                  <tr
                    key={row.slug}
                    className="hover:bg-sky-50/50 dark:hover:bg-slate-900/60 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-bold text-slate-900 dark:text-white">
                      <Link
                        href={`/courses/${row.slug}`}
                        className="hover:text-[#087BDF] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{row.name}</span>
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      {row.duration}
                    </td>
                    <td className="py-3.5 px-4 font-black text-[#062B67] dark:text-[#FFD928]">
                      {row.startingFee}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {row.eligibility}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="size-3.5 shrink-0" />
                        <span>{row.jobAssistance}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-[11px] font-bold transition-colors"
                      >
                        <MessageCircle className="size-3" />
                        <span>Get Fees</span>
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            *Starting fees apply to foundational / 1–2 month fast-track modules; installment plans available across all tracks.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 font-bold text-[#087BDF] hover:underline"
          >
            <span>View Full Catalog (21+ Courses)</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
