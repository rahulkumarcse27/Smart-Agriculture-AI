import { AlertTriangle, Bug, CloudRain, Droplets, Sprout } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const alerts = [
  {
    icon: Bug,
    title: "Leaf rust risk on Field B-12",
    detail: "Humidity and temperature favor fungal spread.",
    level: "High",
    tone: "destructive" as const,
  },
  {
    icon: Droplets,
    title: "Low soil moisture — Field A-04",
    detail: "Moisture at 28%. Irrigation recommended within 24h.",
    level: "Medium",
    tone: "secondary" as const,
  },
  {
    icon: CloudRain,
    title: "Heavy rainfall expected",
    detail: "45mm forecast over the next 3 days.",
    level: "Info",
    tone: "outline" as const,
  },
  {
    icon: Sprout,
    title: "Optimal sowing window — Maize",
    detail: "Conditions ideal for the next 5 days.",
    level: "Good",
    tone: "default" as const,
  },
]

export function AlertsCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertTriangle className="size-4 text-primary" />
          <CardTitle>Field Alerts</CardTitle>
        </div>
        <CardDescription>AI-detected items needing attention</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className="flex items-start gap-3 rounded-lg border bg-card p-3"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
              <alert.icon className="size-4" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium leading-tight">{alert.title}</p>
                <Badge variant={alert.tone} className="shrink-0">
                  {alert.level}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{alert.detail}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
