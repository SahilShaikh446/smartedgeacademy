import { siteConfig } from "@/config/site"
import { COURSES } from "@/config/courses"

/**
 * Global JSON-LD emitted in app/layout.tsx:
 * ONLY EducationalOrganization + LocalBusiness and WebSite.
 */
export function StructuredData() {
  const globalGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/android-chrome-512x512.png`,
        image: `${siteConfig.url}/og-image.jpg`,
        slogan: siteConfig.slogan,
        description: siteConfig.description,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        priceRange: siteConfig.pricing.priceRange,
        hasMap: siteConfig.contact.googleMapsCidUrl,
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.parentCompany,
          url: "https://www.smartedgegroup.in/",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address.streetAddress,
          addressLocality: siteConfig.contact.address.addressLocality,
          addressRegion: siteConfig.contact.address.addressRegion,
          postalCode: siteConfig.contact.address.postalCode,
          addressCountry: siteConfig.contact.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "19.28827",
          longitude: "73.05389",
        },
        areaServed: [
          { "@type": "City", name: "Bhiwandi" },
          {
            "@type": "PostalAddress",
            postalCode: "421305",
            addressLocality: "Gauripada, Bhiwandi",
            addressCountry: "IN",
          },
          {
            "@type": "PostalAddress",
            postalCode: "421302",
            addressLocality: "Dhamankar Naka, Bhiwandi",
            addressCountry: "IN",
          },
          { "@type": "Place", name: "Gauripada, Bhiwandi" },
          { "@type": "Place", name: "Dhamankar Naka, Bhiwandi" },
          { "@type": "Place", name: "Mankoli, Bhiwandi" },
          { "@type": "Place", name: "Anjurphata, Bhiwandi" },
          { "@type": "Place", name: "Narpoli, Bhiwandi" },
          { "@type": "Place", name: "Chavindra, Bhiwandi" },
          { "@type": "Place", name: "Vanjarpatti, Bhiwandi" },
          { "@type": "City", name: "Thane" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            contactType: "admissions & student counselling",
            email: siteConfig.contact.email,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Marathi"],
          },
        ],
        sameAs: [
          siteConfig.contact.googleMapsCidUrl,
          siteConfig.links.instagram,
          siteConfig.links.facebook,
          siteConfig.links.linkedin,
          siteConfig.links.twitter,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraph) }}
    />
  )
}

/**
 * Route-scoped 21-course ItemList emitted ONLY on `/` and `/courses`.
 */
export function CoursesItemListSchema() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteConfig.url}/#courses`,
    name: "SmartEdge Academy IT, AI & Digital Marketing Courses in Bhiwandi",
    numberOfItems: COURSES.length,
    itemListElement: COURSES.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        "@id": `${siteConfig.url}/courses/${course.slug}#course`,
        name: course.title,
        description: course.shortDescription,
        url: `${siteConfig.url}/courses/${course.slug}`,
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
        educationalCredentialAwarded:
          "SmartEdge Academy Certificate of Completion",
        timeRequired: course.duration,
        offers: {
          "@type": "Offer",
          url: `${siteConfig.url}/courses/${course.slug}`,
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: course.numericPrice,
            maxPrice: 35000,
            priceCurrency: "INR",
          },
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: ["Onsite", "Blended"],
          location: {
            "@type": "Place",
            name: "SmartEdge Academy Bhiwandi Campus",
            address: siteConfig.contact.fullAddress,
          },
        },
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
    />
  )
}
