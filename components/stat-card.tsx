import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  title,
  value,
  unit,
  delta,
  icon: Icon,
}: {
  title: string;
  value: string;
  unit?: string;
  delta?: number;
  icon: LucideIcon;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card
      className="
    border-slate-800
    bg-slate-900/40
    backdrop-blur-xl
    hover:border-green-500/40
    hover:shadow-lg
    hover:shadow-green-500/10
    transition-all
    duration-300
  "
    >
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-sm font-medium text-slate-400">
          {title}
        </CardTitle>
        <div
          className="
  flex
  size-12
  items-center
  justify-center
  rounded-xl
  bg-green-500/10
  text-green-400
  border
  border-green-500/20
"
        >
          <Icon className="size-4" />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight text-white">
            {value}
          </span>

          {unit ? <span className="text-sm text-slate-400">{unit}</span> : null}
        </div>

        {delta !== undefined ? (
          <div className="flex items-center gap-1 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                positive ? "text-primary" : "text-destructive",
              )}
            >
              {positive ? (
                <ArrowUpRight className="size-3" />
              ) : (
                <ArrowDownRight className="size-3" />
              )}
              {Math.abs(delta)}%
            </span>

            <span className="text-slate-400">live data</span>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
