"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

import { COURSES } from "@/config/courses"
import { CourseCard } from "@/components/course-card"

type FilterTab =
  | "All"
  | "1-2 Months Fast-Track"
  | "3 Months Job-Ready"
  | "IT & Development"
  | "AI & Automation"

export function SmartEdgePopularCourses() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All")

  const filteredCourses = COURSES.filter((c) => {
    if (activeTab === "All") return true
    if (activeTab === "IT & Development" || activeTab === "AI & Automation") {
      return c.category === activeTab
    }
    return c.trackGroup === activeTab
  })

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "All", label: `All Courses (${COURSES.length})` },
    { id: "1-2 Months Fast-Track", label: "1–2 Months (From ₹5,000/-)" },
    { id: "3 Months Job-Ready", label: "3 Months Job-Ready" },
    { id: "IT & Development", label: "IT & Development" },
    { id: "AI & Automation", label: "AI & Automation" },
  ]

  return (
    <section
      id="courses"
      className="py-16 md:py-24 bg-slate-50/50 dark:bg-slate-950/40 border-b border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-100/70 dark:bg-sky-950 px-4 py-1 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <Sparkles className="size-3.5 text-[#FFD928]" />
            <span>Starting From ₹5,000/- • 1, 2, 3 &amp; 4–6 Month Batches</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#031B43] dark:text-white tracking-tight">
            Learn In-Demand Skills. Build Your Future.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Explore 21 practical courses in Bhiwandi with transparent starting fees, live AC lab projects, and 100% Job Assistance after completion*.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl sm:rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#062B67] text-white shadow-sm dark:bg-[#087BDF]"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} highlightFeatured />
          ))}
        </div>

        {/* View All Courses Bar */}
        <div className="mt-12 text-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#062B67] dark:border-cyan-400 bg-white dark:bg-slate-900 px-8 py-3 text-sm font-bold text-[#062B67] dark:text-cyan-300 shadow-sm hover:bg-[#062B67] hover:text-white dark:hover:bg-cyan-400 dark:hover:text-slate-950 transition-all"
          >
            <span>Explore Full Course Directory &amp; Syllabus</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
