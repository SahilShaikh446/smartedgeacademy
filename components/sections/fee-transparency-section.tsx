"use client"

import React, { useState, useId } from "react"
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
  Calendar,
  Layers,
} from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"

const TRACKS = [
  {
    track: "Track 1: 1–2 Month Fast-Track AI & Tool Tracks",
    courses: "ChatGPT, Google Gemini, AI Tools & Productivity, Google Flow",
    duration: "1 – 2 Months",
    feeStructure: "Starting ₹5,000/-",
    bestFor: "Working professionals, office staff & quick upskilling",
  },
  {
    track: "Track 2: 2–3 Month Job-Ready Core Tracks",
    courses: "Power BI, SQL, n8n Automation, Digital Marketing with AI, Data Analyst, Graphic Design",
    duration: "2 – 3 Months",
    feeStructure: "From ₹5,000/- per module (installments available)",
    bestFor: "BCom, BA, 12th Pass & Non-IT job seekers",
  },
  {
    track: "Track 3: 3–6 Month Software & Cloud Engineering Tracks",
    courses: "Java Developer, Python Developer, MERN Stack, Data Science, Cloud & DevOps",
    duration: "3 – 6 Months",
    feeStructure: "From ₹5,000/- (EMI / installment options up to ₹35,000 range)",
    bestFor: "BSc IT, BCA, Engineering & serious career switchers",
  },
]

const COURSE_TRACK_OPTIONS = [
  "Track 1: 1–2 Month Fast-Track AI (ChatGPT, Gemini, Flow)",
  "Track 2: Digital Marketing with AI (3 Months)",
  "Track 2: Data Analyst / Power BI / SQL (2–3 Months)",
  "Track 2: n8n & Business Automation (2–3 Months)",
  "Track 2: Graphic Designer with AI (3 Months)",
  "Track 3: Java / Python Developer (3–6 Months)",
  "Track 3: MERN Stack / React / Mobile App (3–6 Months)",
  "Track 3: Data Science / Cloud & DevOps (3–6 Months)",
]

interface FeeTransparencySectionProps {
  defaultCourse?: string
}

export function FeeTransparencySection({
  defaultCourse,
}: FeeTransparencySectionProps) {
  const uid = useId()
  const nameId = `${uid}-demo-name`
  const phoneId = `${uid}-demo-phone`
  const courseId = `${uid}-demo-course`

  const [fullName, setFullName] = useState("")
  const [mobileNumber, setMobileNumber] = useState("")
  const [courseTrack, setCourseTrack] = useState(
    defaultCourse || COURSE_TRACK_OPTIONS[0]
  )
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")
    const cleanedPhone = mobileNumber.replace(/[\s\-\+]/g, "")
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.")
      return
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone.slice(-10))) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp / mobile number.")
      return
    }

    setStatus("submitting")
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: "demo-lead@academy.smartedgegroup.in",
          qualification: "Fee & Syllabus Demo Request",
          interestedCourse: courseTrack,
          preferredMode: "Offline Practical Lab (Gauripada, Bhiwandi)",
          message: `Demo class & WhatsApp syllabus PDF request for ${courseTrack}.`,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setStatus("error")
        setErrorMsg(data.error || "Could not submit right now. Please message on WhatsApp.")
        return
      }

      setStatus("success")
      const waText = encodeURIComponent(
        `Hi SmartEdge Academy! My name is ${fullName.trim()} (${mobileNumber.trim()}). Please share the exact batch fees, schedule & full syllabus PDF for "${courseTrack}" and book my free demo class at Gauripada, Bhiwandi.`
      )
      window.open(
        `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${waText}`,
        "_blank",
        "noopener,noreferrer"
      )
    } catch {
      setStatus("error")
      setErrorMsg("Network error. Please call or WhatsApp +91 98206 24436 directly.")
    }
  }

  return (
    <section
      id="fee-tracks-demo"
      className="py-12 md:py-16 bg-slate-50 dark:bg-slate-900/40 border-y border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#087BDF]/20 bg-sky-50 dark:bg-sky-950/60 px-3.5 py-1 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <Layers className="size-3.5" />
            <span>Transparent Course Tracks &amp; Installment Options</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062B67] dark:text-white tracking-tight">
            Batch Tracks, Fee Structure &amp; Free Demo Class
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Start with affordable 1-month modular courses from{" "}
            <strong className="text-[#062B67] dark:text-cyan-300">₹5,000/-</strong> or
            enroll in a comprehensive 3–6 month career track with monthly installment flexibility
            in our Gauripada, Bhiwandi AC labs.
          </p>
        </div>

        {/* 3-Track Fee & Batch Transparency Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="bg-[#062B67] text-white text-xs uppercase tracking-wider">
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Program Track
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Included Courses
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Duration
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Starting Fee &amp; Options
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Ideal For
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {TRACKS.map((row) => (
                <tr
                  key={row.track}
                  className="hover:bg-sky-50/50 dark:hover:bg-slate-900/60 transition-colors"
                >
                  <th
                    scope="row"
                    className="py-4 px-5 font-bold text-[#062B67] dark:text-white align-top"
                  >
                    {row.track}
                  </th>
                  <td className="py-4 px-5 text-slate-600 dark:text-slate-300 align-top">
                    {row.courses}
                  </td>
                  <td className="py-4 px-5 font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap align-top">
                    {row.duration}
                  </td>
                  <td className="py-4 px-5 font-bold text-emerald-700 dark:text-emerald-400 align-top">
                    {row.feeStructure}
                  </td>
                  <td className="py-4 px-5 text-slate-600 dark:text-slate-300 align-top">
                    {row.bestFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Compact 3-Field Inline Lead Form */}
        <div className="rounded-3xl bg-gradient-to-br from-[#031B43] to-[#062B67] p-6 sm:p-8 text-white shadow-xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFD928]">
                <Calendar className="size-3.5" />
                <span>Free Campus Demo &amp; Syllabus PDF</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Book Free Demo Class &amp; Get Full Syllabus PDF on WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-sky-100/85">
                Visit our Gauripada campus (Mon–Sat, 9 AM–7 PM) for a free AC lab
                demo or speak with admissions directly.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  <Phone className="size-3.5 text-[#FFD928]" />
                  <span>Call {siteConfig.contact.displayPhone}</span>
                </a>
                <span className="text-[11px] text-sky-200">
                  100% Job Assistance* | Installments Available
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {status === "success" ? (
                <div className="rounded-2xl bg-white/10 border border-emerald-400/40 p-5 text-center space-y-2">
                  <CheckCircle2 className="size-8 text-emerald-400 mx-auto" />
                  <p className="font-bold text-base">
                    Demo Request Received — Opening WhatsApp Syllabus Chat
                  </p>
                  <p className="text-xs text-sky-100">
                    If WhatsApp did not open automatically, call us at{" "}
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="underline font-bold text-[#FFD928]"
                    >
                      {siteConfig.contact.displayPhone}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor={nameId}
                      className="block text-[11px] font-semibold text-sky-100 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id={nameId}
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full h-10 rounded-xl bg-white text-slate-900 px-3 text-sm outline-none focus:ring-2 focus:ring-[#FFD928]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={phoneId}
                      className="block text-[11px] font-semibold text-sky-100 mb-1"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id={phoneId}
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="e.g. 9820624436"
                      className="w-full h-10 rounded-xl bg-white text-slate-900 px-3 text-sm outline-none focus:ring-2 focus:ring-[#FFD928]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={courseId}
                      className="block text-[11px] font-semibold text-sky-100 mb-1"
                    >
                      Course Track *
                    </label>
                    <select
                      id={courseId}
                      value={courseTrack}
                      onChange={(e) => setCourseTrack(e.target.value)}
                      className="w-full h-10 rounded-xl bg-white text-slate-900 px-3 text-sm outline-none focus:ring-2 focus:ring-[#FFD928]"
                    >
                      {defaultCourse &&
                      !COURSE_TRACK_OPTIONS.includes(defaultCourse) ? (
                        <option value={defaultCourse}>{defaultCourse}</option>
                      ) : null}
                      {COURSE_TRACK_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="sm:col-span-3 text-xs font-semibold text-[#FFD928]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="sm:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <Button
                      type="submit"
                      disabled={status === "submitting"}
                      className="h-11 rounded-full bg-[#FFD928] hover:bg-[#f2cb1d] text-[#031B43] font-extrabold px-6 text-sm shadow-md cursor-pointer"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="size-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <MessageCircle className="size-4 mr-2" />
                          Book Demo &amp; Get Syllabus on WhatsApp
                        </>
                      )}
                    </Button>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-200">
                      <Sparkles className="size-3.5 text-[#00D5F5]" />
                      Mon–Sat 9 AM–7 PM • Gauripada, Bhiwandi (421305)
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
