import React from "react"
import Link from "next/link"
import { GraduationCap } from "lucide-react"

import { cn } from "@/lib/utils"

interface SmartEdgeLogoProps {
  className?: string
  iconOnly?: boolean
  linkToHome?: boolean
  light?: boolean
}

export function SmartEdgeLogo({
  className,
  iconOnly = false,
  linkToHome = true,
  light = false,
}: SmartEdgeLogoProps) {
  const content = (
    <div className={cn("flex items-center gap-2 sm:gap-3 select-none min-w-0", className)}>
      {/* SmartEdge Academy Graduation Cap Emblem */}
      <div className="relative flex size-8 sm:size-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br from-[#062B67] via-[#087BDF] to-[#00D5F5] p-1.5 sm:p-2 text-white shadow-md shadow-[#062B67]/25 ring-1 ring-[#00D5F5]/40">
        <GraduationCap className="size-5 sm:size-6 text-white drop-shadow-sm" />
        <span className="absolute -top-1 -right-1 flex size-2 sm:size-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD928] opacity-75"></span>
          <span className="relative inline-flex rounded-full size-2 sm:size-2.5 bg-[#FFD928]"></span>
        </span>
      </div>

      {!iconOnly && (
        <div className="flex flex-col text-left leading-tight min-w-0">
          <div className="flex items-center gap-1 font-black tracking-tight text-[13px] sm:text-base xl:text-lg whitespace-nowrap">
            <span className={cn(light ? "text-white" : "text-[#062B67] dark:text-white")}>
              SmartEdge
            </span>
            <span className="text-[#087BDF] dark:text-[#00D5F5]">Academy</span>
          </div>
          <span
            className={cn(
              "hidden sm:block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase whitespace-nowrap",
              light ? "text-sky-200/90" : "text-slate-500 dark:text-slate-400"
            )}
          >
            AI-Powered Career &amp; Job Skills Academy
          </span>
        </div>
      )}
    </div>
  )

  if (linkToHome) {
    return (
      <Link
        href="/"
        aria-label="SmartEdge Academy Home"
        className="transition-opacity hover:opacity-90 inline-flex items-center focus:outline-hidden shrink-0"
        title="SmartEdge Academy - AI-Powered Career & Job Skills Academy"
      >
        {content}
      </Link>
    )
  }

  return content
}
