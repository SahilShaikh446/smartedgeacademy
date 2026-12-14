import Link from "next/link"
import { Phone, ArrowRight, MessageSquare, Sparkles, MessageCircle } from "lucide-react"

import { siteConfig } from "@/config/site"
import { docsConfig } from "@/config/docs"
import { Separator } from "@/components/ui/separator"
import { LogoButton } from "@/components/logo-button"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ModeToggle } from "@/components/mode-toggle"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  return (
    <header className="bg-background/95 sticky top-0 z-40 w-full border-b border-border/60 backdrop-blur-md shadow-xs">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 xl:gap-5 min-w-0">
            <MobileNav className="flex lg:hidden shrink-0" />
            <LogoButton />
            <MainNav items={docsConfig.mainNav} className="hidden lg:flex shrink-0" />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-bold text-slate-700 hover:text-[#087BDF] dark:text-slate-300 dark:hover:text-cyan-400 transition-colors"
              title="Call SmartEdge Academy Admissions"
              aria-label={`Call SmartEdge Academy at ${siteConfig.contact.displayPhone}`}
            >
              <div className="flex size-7 items-center justify-center rounded-full bg-sky-50 text-[#087BDF] dark:bg-sky-950 dark:text-cyan-400 shrink-0">
                <Phone className="size-3.5" />
              </div>
              <span>{siteConfig.contact.displayPhone}</span>
            </a>

            <a
              href={siteConfig.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <MessageCircle className="size-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            <Separator orientation="vertical" className="hidden xl:block h-5" />

            <Link
              href="/career-counselling"
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-[#062B67] hover:bg-[#031B43] text-[#FFD928] font-black text-[11px] sm:text-xs px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm hover:shadow transition-all border border-[#FFD928]/40 whitespace-nowrap shrink-0"
              )}
            >
              <Sparkles className="size-3 sm:size-3.5 mr-1 text-[#FFD928] shrink-0" />
              <span className="sm:hidden">Counselling</span>
              <span className="hidden sm:inline">Free Counselling</span>
            </Link>

            <Separator orientation="vertical" className="hidden sm:block h-5" />

            <div className="shrink-0">
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
