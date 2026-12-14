"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Phone,
  Sparkles,
  GraduationCap,
  MessageCircle,
  BrainCircuit,
  Award,
  IndianRupee,
  Clock,
  Laptop,
  CalendarCheck,
  FileDown,
} from "lucide-react"

import { siteConfig } from "@/config/site"
import { WordRotate } from "@/registry/magicui/word-rotate"
import { BorderBeam } from "@/registry/magicui/border-beam"
import { ShimmerButton } from "@/registry/magicui/shimmer-button"
import { Particles } from "@/registry/magicui/particles"

export function SmartEdgeHero() {
  const syllabusWhatsAppUrl = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(
    "Hello SmartEdge Academy Bhiwandi, please share the Course Syllabus & Fee Structure (starting from ₹5,000/-) and upcoming batch timings."
  )}`

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-5 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24 border-b border-border/50 bg-gradient-to-b from-[#062B67]/5 via-background to-background dark:from-[#031B43] dark:via-background dark:to-background"
    >
      {/* Background Animated Particles */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={55}
        color="#087BDF"
        size={0.6}
        staticity={25}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Pill: Institute Identity */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#087BDF]/30 bg-sky-50 dark:bg-sky-950/70 px-4 py-1.5 text-xs font-bold text-[#062B67] dark:text-cyan-300 shadow-xs mb-4 backdrop-blur-xs">
              <span className="flex size-2 rounded-full bg-[#087BDF] animate-pulse" />
              <span className="font-extrabold tracking-wide uppercase">
                SmartEdge Academy • Gauripada, Bhiwandi
              </span>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-[#087BDF] dark:text-[#00D5F5] font-semibold hidden sm:inline">
                421305 &amp; 421302
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#062B67] dark:text-white leading-[1.12] text-balance">
              DON&apos;T JUST GET A DEGREE.{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#087BDF] via-[#00D5F5] to-[#062B67] dark:from-sky-400 dark:via-cyan-300 dark:to-blue-400">
                GET JOB-READY WITH AI.
              </span>
            </h1>

            {/* Rotating Words */}
            <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-2 text-lg sm:text-2xl font-black text-slate-800 dark:text-slate-200">
              <span>SmartEdge Academy helps you:</span>
              <div className="py-0.5">
                <WordRotate
                  words={["Learn.", "Build.", "Innovate.", "Get Hired."]}
                  className="font-black text-[#087BDF] dark:text-[#00D5F5] underline decoration-[#FFD928] decoration-4 underline-offset-4"
                />
              </div>
            </div>

            {/* Above-the-Fold 4 SXO Highlights */}
            <div className="mt-3.5 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
              <div className="flex items-center gap-2 rounded-xl border border-[#FFD928]/70 bg-[#FFD928]/15 dark:bg-[#FFD928]/10 px-3 py-2 sm:px-3.5 sm:py-2.5">
                <IndianRupee className="size-4 text-[#062B67] dark:text-[#FFD928] shrink-0" />
                <span className="text-xs sm:text-sm font-black text-[#062B67] dark:text-[#FFD928]">
                  Courses Starting from ₹5,000/-
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#087BDF]/30 bg-sky-50/90 dark:bg-sky-950/50 px-3 py-2 sm:px-3.5 sm:py-2.5">
                <Clock className="size-4 text-[#087BDF] dark:text-cyan-400 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  1, 2 &amp; 3-Month Fast-Track &amp; Career Programs
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-950/40 px-3 py-2 sm:px-3.5 sm:py-2.5">
                <Sparkles className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  100% Job Assistance After Course Completion*
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 sm:px-3.5 sm:py-2.5">
                <Laptop className="size-4 text-[#087BDF] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Offline Practical Lab Training in Bhiwandi (Gauripada)
                </span>
              </div>
            </div>

            {/* Stream Eligibility Callout */}
            <div className="mt-3 sm:mt-4 flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-sky-100/60 dark:bg-sky-950/40 rounded-xl px-3.5 py-2 border border-sky-200 dark:border-sky-800 w-full">
              <GraduationCap className="size-4 text-[#087BDF] shrink-0" />
              <span>
                <strong>Open to IT &amp; Non-IT Students:</strong> 12th Pass, BSc, BCA, BCom, MCom, Engineering or Any Stream.
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <Link href="/courses" className="inline-flex w-full sm:w-auto">
                <ShimmerButton
                  as="span"
                  shimmerColor="#FFD928"
                  background="linear-gradient(135deg, #062B67 0%, #087BDF 100%)"
                  className="px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#062B67]/25 w-full sm:w-auto"
                >
                  <span>Explore Courses &amp; Fees</span>
                  <ArrowRight className="size-4 ml-2" />
                </ShimmerButton>
              </Link>

              <a
                href={syllabusWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-xs transition-colors"
              >
                <FileDown className="size-4" />
                <span>Download Syllabus &amp; Fee Structure on WhatsApp</span>
              </a>
            </div>

            {/* Compact Micro-CTA Card: Book Free Demo Class & Campus Tour */}
            <div className="mt-5 w-full rounded-2xl border-2 border-[#FFD928] bg-gradient-to-r from-[#062B67] to-[#031B43] text-white p-4 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFD928] text-[#062B67] shrink-0">
                  <CalendarCheck className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-[#FFD928]">
                    Book Free Demo Class &amp; Campus Tour
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-200">
                    Visit Laxmi Ajit Complex, Gauripada (Mon–Sat: 09:00 AM – 07:00 PM)
                  </div>
                </div>
              </div>

              <Link
                href="/career-counselling"
                className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFD928] hover:bg-yellow-300 text-[#062B67] px-4 py-2 text-xs font-black transition-colors"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Brand Promise Ribbon */}
            <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span className="text-[#062B67] dark:text-sky-300">SKILLS</span>
              <span>|</span>
              <span className="text-[#087BDF] dark:text-cyan-300">KNOWLEDGE</span>
              <span>|</span>
              <span className="text-indigo-600 dark:text-indigo-400">OPPORTUNITIES</span>
              <span>|</span>
              <span className="text-amber-600 dark:text-amber-400">A BRIGHTER YOU</span>
            </div>
          </div>

          {/* Right Column: Visual Featuring Admission Flex Poster & Animated Cards */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md rounded-3xl p-2 bg-gradient-to-tr from-[#062B67] via-[#087BDF] to-[#00D5F5] shadow-2xl">
              <BorderBeam
                size={240}
                duration={12}
                delay={0}
                colorFrom="#FFD928"
                colorTo="#00D5F5"
              />

              <div className="relative overflow-hidden rounded-[22px] bg-[#031B43]">
                <Image
                  src="/smartedge-admission-flex.jpg"
                  alt="SmartEdge Academy Bhiwandi Admission Poster - IT, AI and Computer Classes Starting from 5000 Rupees in Gauripada 421305"
                  width={600}
                  height={800}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="w-full h-auto object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                />

                {/* Non-overlapping Footer Strip inside Poster Card */}
                <div className="bg-[#031B43] p-4 sm:p-5 text-white border-t border-white/10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#FFD928]">
                        Starting ₹5,000/- • 1, 2 &amp; 3-Month Batches
                      </div>
                      <div className="text-sm font-black text-white">
                        Offline AC Lab Training in Gauripada
                      </div>
                    </div>
                    <Link
                      href="/career-counselling"
                      className="rounded-full bg-[#FFD928] text-[#031B43] px-3.5 py-2 text-xs font-black hover:bg-yellow-300 transition-colors shrink-0 whitespace-nowrap"
                    >
                      Book Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Dedicated Non-Overlapping Trust Badges Below Poster Card */}
            <div className="mt-4 w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 shadow-sm flex items-center gap-2.5">
                <div className="size-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold shrink-0">
                  <BrainCircuit className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Fees From ₹5,000/-</div>
                  <div className="text-xs font-black text-slate-900 dark:text-white truncate">Practical AI &amp; IT Labs</div>
                </div>
              </div>

              <Link
                href="/career-assistance"
                className="rounded-2xl bg-[#062B67] text-white border border-[#FFD928]/60 px-3.5 py-2.5 shadow-md flex items-center gap-2.5 hover:bg-[#087BDF] transition-colors"
              >
                <div className="size-8 rounded-xl bg-[#FFD928] text-[#062B67] flex items-center justify-center font-black shrink-0">
                  <Award className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase text-[#FFD928]">Career Support</div>
                  <div className="text-xs font-black text-white truncate">100% Job Assistance*</div>
                </div>
              </Link>
            </div>

            {/* Quick Contact Below Visual */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-400">
              <a
                href={siteConfig.links.phone}
                className="flex items-center gap-1.5 hover:text-[#087BDF] transition-colors"
              >
                <Phone className="size-3.5 text-[#087BDF]" />
                <span>Call: {siteConfig.contact.displayPhone}</span>
              </a>
              <span>•</span>
              <span>Gauripada, Bhiwandi (421305)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
