import type { Metadata } from "next"

import { constructMetadata } from "@/lib/utils"
import { SmartEdgeHero } from "@/components/sections/smartedge-hero"
import { SmartEdgeTrustPillars } from "@/components/sections/smartedge-trust-pillars"
import { SmartEdgePopularCourses } from "@/components/sections/smartedge-popular-courses"
import { SmartEdgeFeeComparisonTable } from "@/components/sections/smartedge-fee-comparison-table"
import { SmartEdgeWhyUs } from "@/components/sections/smartedge-why-us"
import { SmartEdgeCampusGallery } from "@/components/sections/smartedge-campus-gallery"
import { SmartEdgeLearnByBuilding } from "@/components/sections/smartedge-learn-by-building"
import { SmartEdgeAIEcosystem } from "@/components/sections/smartedge-ai-ecosystem"
import { SmartEdgeCareerJourney } from "@/components/sections/smartedge-career-journey"
import { SmartEdgeTestimonials } from "@/components/sections/smartedge-testimonials"
import { SmartEdgeHomeFAQ } from "@/components/sections/smartedge-home-faq"
import { SmartEdgeCounsellingForm } from "@/components/sections/smartedge-counselling-form"
import { SmartEdgeLocalConnectivity } from "@/components/sections/smartedge-local-connectivity"
import { SmartEdgeLocationContact } from "@/components/sections/smartedge-location-contact"
import { SmartEdgeFinalCTA } from "@/components/sections/smartedge-final-cta"

export const metadata: Metadata = constructMetadata({
  title:
    "SmartEdge Academy Bhiwandi (421305) | IT, AI & Computer Courses From ₹5,000/-",
  description:
    "Best AI, Digital Marketing, Python, Java, Full Stack, Data Analytics & Cloud DevOps training institute in Gauripada, Bhiwandi (421305 & 421302). 1, 2 & 3-month fast-track & career courses from ₹5,000/- with offline AC labs and 100% Job Assistance*.",
  canonicalUrl: "/",
})

export default function Home() {
  return (
    <>
      {/* SECTION 1 – HERO & ABOVE-THE-FOLD SXO CONVERSION */}
      <SmartEdgeHero />

      {/* SECTION 2 – TRUST & BENEFITS (4 PILLARS & STREAM ELIGIBILITY) */}
      <SmartEdgeTrustPillars />

      {/* SECTION 3 – COURSES (IT & AI PRACTICAL GRID + SYLLABUS MODALS) */}
      <SmartEdgePopularCourses />

      {/* SECTION 4 – AEO FEE, DURATION & ELIGIBILITY COMPARISON TABLE */}
      <SmartEdgeFeeComparisonTable />

      {/* SECTION 5 – WHY SMARTEDGE ACADEMY? (9 BENEFITS & SSR METRICS) */}
      <SmartEdgeWhyUs />

      {/* SECTION 6 – INSIDE OUR BHIWANDI AC COMPUTER LABS & LANDMARK DIRECTIONS */}
      <SmartEdgeCampusGallery />

      {/* SECTION 7 – LEARN BY BUILDING (6 PROJECT TRACKS) */}
      <SmartEdgeLearnByBuilding />

      {/* SECTION 8 – AI & AUTOMATION ECOSYSTEM (ORBITING CIRCLES) */}
      <SmartEdgeAIEcosystem />

      {/* SECTION 9 – CAREER ASSISTANCE (6-STEP JOURNEY) */}
      <SmartEdgeCareerJourney />

      {/* SECTION 10 – STUDENT TESTIMONIALS (DEDUPLICATED SINGLE-INSTANCE GRID) */}
      <SmartEdgeTestimonials />

      {/* SECTION 11 – LOCAL & ADMISSIONS FAQ (AEO ACCESSIBLE ACCORDION) */}
      <SmartEdgeHomeFAQ />

      {/* SECTION 12 – FREE CAREER COUNSELLING (WORKING ENQUIRY FORM & WHATSAPP) */}
      <SmartEdgeCounsellingForm />

      {/* SECTION 13 – SERVING BHIWANDI (421305 & 421302) & NEARBY AREAS */}
      <SmartEdgeLocalConnectivity />

      {/* SECTION 14 – LOCATION & CONTACT (CAMPUS & GOOGLE MAPS) */}
      <SmartEdgeLocationContact />

      {/* SECTION 15 – FINAL CTA */}
      <SmartEdgeFinalCTA />
    </>
  )
}
