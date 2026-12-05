"use client"

import { useRef, type ComponentPropsWithoutRef } from "react"
import { useInView } from "motion/react"

import { cn } from "@/lib/utils"

interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number
  startValue?: number
  direction?: "up" | "down"
  delay?: number
  decimalPlaces?: number
}

export function NumberTicker({
  value,
  className,
  decimalPlaces = 0,
  // Accept legacy animation props cleanly without rendering `0` in SSR HTML
  startValue: _startValue,
  direction: _direction,
  delay: _delay,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "0px" })

  const formattedValue = Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(value)

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block tracking-wider text-black tabular-nums transition-all duration-500 motion-reduce:transition-none dark:text-white",
        isInView ? "opacity-100 translate-y-0" : "opacity-95 translate-y-0.5",
        className
      )}
      {...props}
    >
      {formattedValue}
    </span>
  )
}
