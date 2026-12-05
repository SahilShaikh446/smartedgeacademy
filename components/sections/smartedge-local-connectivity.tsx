import React from "react"
import Link from "next/link"
import { MapPin, ArrowRight, Clock, Bus } from "lucide-react"

import { LOCAL_AREAS } from "@/config/locations"

export function SmartEdgeLocalConnectivity() {
  return (
    <section
      id="bhiwandi-areas"
      className="py-16 md:py-20 bg-slate-50/70 dark:bg-slate-950/60 border-b border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-100/70 dark:bg-sky-950 px-4 py-1.5 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <MapPin className="size-3.5 text-[#FFD928]" />
            <span>Hyper-Local Campus Accessibility</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#062B67] dark:text-white tracking-tight">
            Serving Students Across Bhiwandi (421305 &amp; 421302) &amp; Nearby Areas
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Located at Laxmi Ajit Complex, Mubeen Master Rd, Gauripada (421305), our practical labs are a quick commute from{" "}
            <strong>
              Mankoli, Anjurphata, Narpoli, Chavindra, Vanjarpatti, Gauripada, and Dhamankar Naka (421302)
            </strong>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LOCAL_AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/locations/${area.slug}`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-6 shadow-2xs hover:shadow-lg hover:border-[#087BDF]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="rounded-full bg-[#062B67] text-[#FFD928] px-2.5 py-0.5 text-[10px] font-black">
                    PIN {area.pinCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    <Clock className="size-3" />
                    <span>{area.travelTime}</span>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-[#087BDF] transition-colors mb-2">
                  {area.areaName}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {area.localDemandSummary}
                </p>

                <div className="flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-4">
                  <Bus className="size-3.5 text-[#087BDF] shrink-0 mt-0.5" />
                  <span>{area.commuteMode}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-border/50 inline-flex items-center gap-1.5 text-xs font-bold text-[#087BDF] dark:text-cyan-400">
                <span>View Commute Route &amp; Batches</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
