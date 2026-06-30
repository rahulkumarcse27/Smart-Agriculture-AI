import Link from "next/link"
import { Leaf, ShieldCheck, Sprout, TrendingUp } from "lucide-react"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sprout className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-semibold">AgriSense</span>
            <span className="text-xs text-muted-foreground">Smart Agriculture</span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          {"\u00A9"} {new Date().getFullYear()} AgriSense. All rights reserved.
        </p>
      </div>

      <div className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <Link href="/" className="text-sm font-medium text-sidebar-foreground/80 hover:text-sidebar-foreground">
          Back to site
        </Link>
        <div className="flex flex-col gap-6">
          <h2 className="text-balance text-3xl font-semibold leading-tight">
            Grow smarter with AI-powered farming insights.
          </h2>
          <p className="max-w-md text-pretty text-sm text-sidebar-foreground/70">
            Detect crop diseases, get tailored crop and fertilizer recommendations,
            and forecast your yield — all from one intelligent dashboard.
          </p>
          <ul className="flex flex-col gap-4">
            {[
              { icon: Leaf, text: "Instant plant disease detection" },
              { icon: TrendingUp, text: "Accurate yield predictions" },
              { icon: ShieldCheck, text: "Data-driven crop protection" },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-sm">
                <div className="flex size-9 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
                  <item.icon className="size-4" />
                </div>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm text-sidebar-foreground/60">
          Trusted by 12,000+ farms across 40 regions.
        </div>
      </div>
    </div>
  )
}
