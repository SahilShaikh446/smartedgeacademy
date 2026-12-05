import React from "react"
import Link from "next/link"
import { HelpCircle, ChevronDown, ArrowRight } from "lucide-react"

import { HOME_FAQS } from "@/config/faqs"

export function SmartEdgeHomeFAQ() {
  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-border/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-100/70 dark:bg-sky-950 px-4 py-1.5 text-xs font-bold text-[#087BDF] dark:text-cyan-300 mb-3">
            <HelpCircle className="size-3.5 text-[#FFD928]" />
            <span>Admissions, Fees &amp; Career FAQ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#062B67] dark:text-white tracking-tight">
            Frequently Asked Questions — Bhiwandi Campus
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Clear answers about starting fees (₹5,000/-), 1, 2 &amp; 3-month course durations, eligibility for non-IT students, and 100% job assistance support*.
          </p>
        </div>

        {/* Accessible Native <details> Accordion for Instant SSR Crawlability */}
        <div className="space-y-3.5">
          {HOME_FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5 sm:p-6 shadow-2xs open:border-[#087BDF]/50 open:shadow-md transition-all"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-black text-slate-900 dark:text-white">
                <span>{faq.question}</span>
                <ChevronDown className="size-5 shrink-0 text-[#087BDF] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-3 border-t border-border/50">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/career-counselling"
            className="inline-flex items-center gap-2 rounded-full bg-[#062B67] hover:bg-[#087BDF] text-[#FFD928] hover:text-white px-6 py-3 text-xs sm:text-sm font-black transition-colors"
          >
            <span>Have Another Question? Book Free Career Counselling</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
