"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Clock,
  GraduationCap,
  CheckCircle2,
  Code,
  Layers,
  Terminal,
  Cpu,
  Database,
  BarChart,
  Bot,
  Zap,
  Palette,
  Smartphone,
  IndianRupee,
  FileDown,
  BookOpen,
  Award,
  MessageCircle,
} from "lucide-react"

import { type CourseItem } from "@/config/courses"
import { siteConfig } from "@/config/site"
import { BorderBeam } from "@/registry/magicui/border-beam"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface CourseCardProps {
  course: CourseItem
  highlightFeatured?: boolean
}

export function getCourseIcon(id: string) {
  switch (id) {
    case "java-developer":
      return <Terminal className="size-5 text-amber-500" />
    case "python-developer":
    case "ppa-developer":
      return <Code className="size-5 text-blue-500" />
    case "data-science":
      return <Cpu className="size-5 text-indigo-500" />
    case "data-analyst":
      return <BarChart className="size-5 text-emerald-500" />
    case "power-bi":
      return <BarChart className="size-5 text-yellow-500" />
    case "sql-developer":
      return <Database className="size-5 text-cyan-500" />
    case "graphic-designer":
      return <Palette className="size-5 text-purple-500" />
    case "mobile-app-developer":
      return <Smartphone className="size-5 text-pink-500" />
    case "chatgpt-for-professionals":
    case "google-gemini":
    case "ai-tools-productivity":
      return <Bot className="size-5 text-emerald-500" />
    case "antigravity-ai-development":
      return <Zap className="size-5 text-cyan-400" />
    case "n8n-workflow-automation":
    case "business-automation":
      return <Layers className="size-5 text-rose-500" />
    default:
      return <GraduationCap className="size-5 text-[#087BDF]" />
  }
}

export function CourseCard({ course, highlightFeatured = true }: CourseCardProps) {
  const isFeatured = highlightFeatured && course.featured
  const whatsappSyllabusUrl = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(
    `Hello SmartEdge Academy Bhiwandi, please send me the Syllabus, Batch Timings, and Fee Structure (starting ${course.startingFee}) for the "${course.title}" course.`
  )}`

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-card overflow-hidden ${
        isFeatured
          ? "border-sky-500/50 shadow-md ring-1 ring-sky-500/20"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      {isFeatured && (
        <BorderBeam
          size={200}
          duration={8}
          colorFrom="#087BDF"
          colorTo="#FFD928"
        />
      )}

      <div className="p-6">
        {/* Category & Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            {getCourseIcon(course.id)}
            <span>{course.category}</span>
          </span>

          <span className="inline-flex items-center rounded-full bg-[#FFD928]/20 border border-[#FFD928]/40 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#062B67] dark:text-[#FFD928]">
            {course.badge}
          </span>
        </div>

        {/* Course Title & Subtitle */}
        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-[#087BDF] transition-colors">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>
        <div className="text-xs font-semibold text-[#087BDF] dark:text-cyan-400 mb-3">
          {course.subtitle}
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">
          {course.shortDescription}
        </p>

        {/* Pricing, Duration & Job Assistance Strip */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-sky-50/80 dark:bg-slate-900/80 border border-sky-100 dark:border-slate-800 p-2.5 mb-4 text-[11px]">
          <div className="flex items-center gap-1.5 font-extrabold text-[#062B67] dark:text-[#FFD928]">
            <IndianRupee className="size-3.5 shrink-0" />
            <span>{course.startingFee}</span>
          </div>
          <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200 justify-end">
            <Clock className="size-3.5 text-[#087BDF] shrink-0" />
            <span>{course.duration}</span>
          </div>
          <div className="col-span-2 flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 pt-1.5 border-t border-sky-200/60 dark:border-slate-800">
            <Award className="size-3.5 shrink-0" />
            <span>100% Job Assistance After Completion*</span>
          </div>
        </div>

        {/* Skills Covered Pills */}
        <div className="mb-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Key Skills Mastered
          </div>
          <div className="flex flex-wrap gap-1.5">
            {course.skillsCovered.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-900/60 px-2 py-0.5 text-[11px] font-medium text-sky-900 dark:text-sky-200"
              >
                {skill}
              </span>
            ))}
            {course.skillsCovered.length > 4 && (
              <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                +{course.skillsCovered.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* What Students Will Build Preview */}
        {course.whatYouWillBuild.length > 0 && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 p-3 text-xs border border-slate-100 dark:border-slate-800/80">
            <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1 mb-1 text-[11px]">
              <CheckCircle2 className="size-3 text-emerald-500" />
              <span>Portfolio Project:</span>
            </span>
            <span className="text-slate-600 dark:text-slate-300 text-[11px] line-clamp-2">
              {course.whatYouWillBuild[0].title} — {course.whatYouWillBuild[0].description}
            </span>
          </div>
        )}
      </div>

      {/* CTAs Footer */}
      <div className="p-6 pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {/* Quick Syllabus Modal Trigger */}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#087BDF] dark:text-cyan-300 hover:underline cursor-pointer"
              >
                <BookOpen className="size-3.5" />
                <span>Quick Syllabus</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="rounded-full bg-[#FFD928] text-[#062B67] px-2.5 py-0.5 text-[10px] font-black uppercase">
                    {course.startingFee}
                  </span>
                  <span className="rounded-full bg-sky-100 dark:bg-sky-950 text-[#087BDF] dark:text-cyan-300 px-2.5 py-0.5 text-[10px] font-bold">
                    {course.duration}
                  </span>
                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-bold">
                    100% Job Assistance*
                  </span>
                </div>
                <DialogTitle className="text-xl font-black text-[#062B67] dark:text-white">
                  {course.title} — Syllabus &amp; Fee Overview
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm">
                  {course.subtitle} • Offline AC Lab Training in Gauripada, Bhiwandi (421305)
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-2 text-xs sm:text-sm">
                {/* Duration Options */}
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3 border border-border/60">
                  <div className="font-bold text-slate-900 dark:text-white mb-1.5 text-xs uppercase tracking-wider">
                    Flexible Track Durations:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {course.durationOptions.map((opt) => (
                      <span
                        key={opt}
                        className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold"
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modules */}
                <div>
                  <div className="font-bold text-slate-900 dark:text-white mb-2 text-xs uppercase tracking-wider">
                    Course Modules:
                  </div>
                  <div className="space-y-2.5">
                    {course.curriculum.map((mod, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 p-3"
                      >
                        <div className="font-bold text-[#062B67] dark:text-cyan-300 text-xs mb-1">
                          {mod.title}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-600 dark:text-slate-300">
                          {mod.topics.map((topic, tIdx) => (
                            <li key={tIdx} className="flex items-center gap-1.5">
                              <span className="size-1 rounded-full bg-[#087BDF]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal CTAs */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <a
                    href={whatsappSyllabusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="size-4" />
                    <span>Download Syllabus &amp; Fees on WhatsApp</span>
                  </a>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#062B67] hover:bg-[#031B43] text-[#FFD928] px-4 py-2.5 text-xs font-black transition-colors"
                  >
                    <span>Full Course Page</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#062B67] dark:text-slate-200 hover:text-[#087BDF] transition-colors"
          >
            <span>Details</span>
            <span className="sr-only"> for {course.title}</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>

        <a
          href={whatsappSyllabusUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#087BDF] hover:bg-[#0664b8] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-transform hover:scale-105 active:scale-95"
        >
          <FileDown className="size-3.5" />
          <span>Syllabus &amp; Fees</span>
        </a>
      </div>
    </div>
  )
}
