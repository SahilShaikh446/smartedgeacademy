"use client"

import React, { useState, useMemo } from "react"
import { Search, GraduationCap } from "lucide-react"

import type { CourseItem } from "@/config/courses"
import { CourseCard } from "@/components/course-card"

interface CoursesDirectoryClientProps {
  courses: CourseItem[]
}

type DirectoryFilter =
  | "All"
  | "1-2 Months Fast-Track"
  | "3 Months Job-Ready"
  | "IT & Development"
  | "AI & Automation"

export function CoursesDirectoryClient({ courses }: CoursesDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<DirectoryFilter>("All")

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All" ||
        course.category === activeCategory ||
        course.trackGroup === activeCategory
      const query = searchQuery.toLowerCase().trim()
      const matchesSearch =
        query === "" ||
        course.title.toLowerCase().includes(query) ||
        course.subtitle.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.duration.toLowerCase().includes(query) ||
        course.skillsCovered.some((s) => s.toLowerCase().includes(query)) ||
        course.toolsAndTech.some((t) => t.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [courses, activeCategory, searchQuery])

  const filters: { id: DirectoryFilter; label: string }[] = [
    { id: "All", label: `All (${courses.length})` },
    { id: "1-2 Months Fast-Track", label: "1–2 Months (From ₹5k)" },
    { id: "3 Months Job-Ready", label: "3 Months Career" },
    { id: "IT & Development", label: "IT & Development" },
    { id: "AI & Automation", label: "AI & Automation" },
  ]

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-border/60">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full lg:w-auto overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveCategory(f.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === f.id
                    ? "bg-[#062B67] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search course, skill, fee, or tool"
              placeholder="Search course, skill, fee, tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-card pl-10 pr-4 py-2.5 text-xs sm:text-sm font-medium text-foreground focus:outline-hidden focus:ring-2 focus:ring-[#087BDF]"
            />
          </div>
        </div>

        {/* Results Counter */}
        <div className="mb-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
          <span>Showing {filteredCourses.length} job-oriented programs (Fees starting from ₹5,000/-)</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-[#087BDF] hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center max-w-md mx-auto my-12">
            <GraduationCap className="size-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No matching courses found
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((c) => (
              <CourseCard key={c.id} course={c} highlightFeatured={Boolean(c.popular)} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
