/** @type {import('next').NextConfig} */
const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://app.posthog.com",
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ")

const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    inlineCss: true,
  },
  images: {
    remotePatterns: [
      { hostname: "localhost" },
      { hostname: "smartedgegroup.in" },
      { hostname: "www.smartedgegroup.in" },
      { hostname: "academy.smartedgegroup.in" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/courses/cloud-devops-bhiwandi",
        destination: "/courses/cloud-devops",
        permanent: true,
      },
      {
        source: "/courses/digital-marketing-with-ai-bhiwandi",
        destination: "/courses/digital-marketing-ai",
        permanent: true,
      },
      {
        source: "/courses/java-classes-bhiwandi",
        destination: "/courses/java-developer",
        permanent: true,
      },
      {
        source: "/courses/software-development-bhiwandi",
        destination: "/courses/java-developer",
        permanent: true,
      },
      {
        source: "/courses/python-classes-bhiwandi",
        destination: "/courses/python-developer",
        permanent: true,
      },
      {
        source: "/courses/full-stack-development-bhiwandi",
        destination: "/courses/mern-stack",
        permanent: true,
      },
      {
        source: "/courses/data-analytics-power-bi-bhiwandi",
        destination: "/courses/data-analyst",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader,
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ]
  },
}

export default nextConfig
