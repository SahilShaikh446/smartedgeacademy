import React from "react"
import Image from "next/image"
import Link from "next/link"
import { MapPin, Navigation, Sparkles, MonitorCheck, Wifi, Wind, ArrowRight } from "lucide-react"

import { siteConfig } from "@/config/site"

export function SmartEdgeCampusGallery() {
  const labVisuals = [
    {
      src: "/campus/ac-coding-lab.svg",
      alt: "SmartEdge Academy Bhiwandi AC computer lab with dedicated workstations for Java, Python, and Full Stack classes in Gauripada 421305",
      title: "AC Coding & Engineering Lab",
      caption: "Dedicated 1-to-1 workstations with high-speed fiber internet for Java, Python, React & Cloud DevOps.",
    },
    {
      src: "/campus/ai-innovation-desk.svg",
      alt: "AI & Digital Marketing practical training workstation at SmartEdge Academy Bhiwandi 421305",
      title: "AI & Digital Growth Studio",
      caption: "Hands-on training desks for ChatGPT, Google Gemini, Google Flow, n8n Automation & live Meta/Google Ad labs.",
    },
    {
      src: "/campus/interview-prep-room.svg",
      alt: "Mock interview and career counselling room at Laxmi Ajit Complex Gauripada Bhiwandi",
      title: "1-on-1 Mock Interview & Mentorship Cell",
      caption: "Dedicated career mentoring corner for ATS resume reviews, GitHub portfolio audits & interview readiness.",
    },
  ]

  const landmarkDirections = [
    {
      area: "Gauripada & Bhiwandi East (421305)",
      time: "2–5 Mins Walk",
      route: "Located on Mubeen Master Rd near Shiv Mandir, directly opposite Curewell Pharmacy.",
    },
    {
      area: "Dhamankar Naka & Kamatghar (421302)",
      time: "8–10 Mins Auto",
      route: "Direct shared auto from Dhamankar Naka Circle to Gauripada Shiv Mandir stop.",
    },
    {
      area: "Vanjarpatti, Chavindra & Narpoli",
      time: "5–10 Mins Auto",
      route: "Quick auto via Vanjarpatti Naka / Narpoli straight to Mubeen Master Rd.",
    },
    {
      area: "Anjurphata & Mankoli Naka",
      time: "10–15 Mins Auto/Bus",
      route: "Direct route via Anjurphata / Mankoli–Narpoli corridor towards Gauripada.",
    },
  ]

  return (
    <section
      id="campus-gallery"
      className="py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-100/70 dark:bg-sky-950 px-4 py-1.5 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <Sparkles className="size-3.5 text-[#FFD928]" />
            <span>Offline Practical Campus • Gauripada, Bhiwandi 421305</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#062B67] dark:text-white tracking-tight">
            Inside Our Bhiwandi AC Computer Labs
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Learn in air-conditioned, distraction-free practical labs equipped for coding, data visualization, digital marketing campaigns, and AI automation—right at Laxmi Ajit Complex, Gauripada.
          </p>

          {/* Facility Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-800">
              <Wind className="size-3.5 text-[#087BDF]" />
              Fully Air-Conditioned Labs
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-800">
              <MonitorCheck className="size-3.5 text-[#087BDF]" />
              1-Student = 1 PC Policy
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-800">
              <Wifi className="size-3.5 text-[#087BDF]" />
              High-Speed Fiber Internet
            </span>
          </div>
        </div>

        {/* 3 Lab Gallery Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {labVisuals.map((item) => (
            <figure
              key={item.title}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-card overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full bg-[#031B43] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <figcaption className="p-5">
                <h3 className="text-base font-black text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Landmark & Commute Directions Box */}
        <div className="rounded-3xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-slate-900/70 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087BDF] mb-1">
                <MapPin className="size-4" />
                <span>Verified Campus Landmark</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#062B67] dark:text-white">
                {siteConfig.contact.fullAddress}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={siteConfig.contact.googleMapsCidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#062B67] hover:bg-[#087BDF] text-white px-5 py-2.5 text-xs font-bold transition-colors"
              >
                <Navigation className="size-3.5 text-[#FFD928]" />
                <span>Open Google Maps Directions</span>
              </a>
              <Link
                href="/career-counselling"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD928] hover:bg-yellow-300 text-[#062B67] px-5 py-2.5 text-xs font-black transition-colors"
              >
                <span>Schedule Free Campus Visit</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {landmarkDirections.map((dir) => (
              <div
                key={dir.area}
                className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-black text-[#062B67] dark:text-cyan-300">
                    {dir.area}
                  </span>
                </div>
                <span className="inline-block rounded-full bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 mb-2">
                  {dir.time}
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {dir.route}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
