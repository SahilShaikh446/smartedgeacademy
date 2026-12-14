"use client"

import Link from "next/link"
import React from "react"

const STORAGE_KEY = "smartedge_selected_course"

export function saveSelectedCourse(courseTitle: string) {
  if (typeof window !== "undefined" && courseTitle) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, courseTitle)
    } catch {
      // Ignore storage access errors in private browsing modes
    }
  }
}

export function consumeSelectedCourse(): string | null {
  if (typeof window === "undefined") return null
  try {
    const hashMatch = window.location.hash.match(/^#course=(.+)$/)
    if (hashMatch && hashMatch[1]) {
      return decodeURIComponent(hashMatch[1])
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    if (stored) {
      window.sessionStorage.removeItem(STORAGE_KEY)
      return stored
    }
  } catch {
    // Ignore storage errors
  }
  return null
}

interface CounsellingCourseLinkProps
  extends Omit<React.ComponentProps<typeof Link>, "href"> {
  courseTitle?: string
}

/**
 * Clean link to `/career-counselling` without `?course=` query parameters.
 * Persists selected course in sessionStorage so crawlers see canonical `/career-counselling`.
 */
export function CounsellingCourseLink({
  courseTitle,
  onClick,
  children,
  ...props
}: CounsellingCourseLinkProps) {
  return (
    <Link
      href="/career-counselling"
      onClick={(e) => {
        if (courseTitle) {
          saveSelectedCourse(courseTitle)
        }
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </Link>
  )
}
