"use client"

import { Clock, MapPin } from "lucide-react"
import { useSitePreferences } from "@/components/site-preferences"
import { businessInfo, type BusinessInfo } from "@/lib/business"

export function Availability({ info = businessInfo }: { info?: BusinessInfo }) {
  const { locale, t } = useSitePreferences()
  const entries = [
    { label: t.availability.coverage, value: info.coverage?.[locale], Icon: MapPin },
    { label: t.availability.hours, value: info.hours?.[locale], Icon: Clock },
  ].filter((entry) => entry.value)

  if (entries.length === 0) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h3 className="font-heading text-lg font-semibold text-card-foreground">
        {t.availability.title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {entries.map(({ label, value, Icon }) => (
          <li key={label} className="flex items-center gap-3 p-2 text-sm">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block font-medium text-card-foreground">{label}</span>
              <span className="text-muted-foreground">{value}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
