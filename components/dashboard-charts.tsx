"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const moistureData = [
  { month: "Jan", moisture: 42, rainfall: 30 },
  { month: "Feb", moisture: 48, rainfall: 38 },
  { month: "Mar", moisture: 55, rainfall: 50 },
  { month: "Apr", moisture: 61, rainfall: 64 },
  { month: "May", moisture: 58, rainfall: 70 },
  { month: "Jun", moisture: 67, rainfall: 88 },
  { month: "Jul", moisture: 72, rainfall: 95 },
  { month: "Aug", moisture: 69, rainfall: 82 },
]

const moistureConfig = {
  moisture: { label: "Soil Moisture %", color: "var(--chart-1)" },
  rainfall: { label: "Rainfall mm", color: "var(--chart-3)" },
} satisfies ChartConfig

const yieldData = [
  { crop: "Wheat", actual: 4.2, target: 4.6 },
  { crop: "Rice", actual: 5.8, target: 5.5 },
  { crop: "Maize", actual: 6.1, target: 6.4 },
  { crop: "Soybean", actual: 2.9, target: 3.1 },
  { crop: "Cotton", actual: 2.4, target: 2.2 },
]

const yieldConfig = {
  actual: { label: "Actual (t/ha)", color: "var(--chart-1)" },
  target: { label: "Target (t/ha)", color: "var(--chart-2)" },
} satisfies ChartConfig

const cropMix = [
  { name: "Cereals", value: 45, fill: "var(--chart-1)" },
  { name: "Pulses", value: 22, fill: "var(--chart-2)" },
  { name: "Oilseeds", value: 18, fill: "var(--chart-3)" },
  { name: "Fiber", value: 15, fill: "var(--chart-4)" },
]

const cropMixConfig = {
  value: { label: "Acreage" },
  Cereals: { label: "Cereals", color: "var(--chart-1)" },
  Pulses: { label: "Pulses", color: "var(--chart-2)" },
  Oilseeds: { label: "Oilseeds", color: "var(--chart-3)" },
  Fiber: { label: "Fiber", color: "var(--chart-4)" },
} satisfies ChartConfig

export function SoilMoistureChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Moisture & Rainfall</CardTitle>
        <CardDescription>Field average over the current season</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={moistureConfig} className="h-[280px] w-full">
          <AreaChart data={moistureData} margin={{ left: 0, right: 12, top: 12 }}>
            <defs>
              <linearGradient id="fillMoisture" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-moisture)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--color-moisture)" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="fillRainfall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-rainfall)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--color-rainfall)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              dataKey="rainfall"
              type="monotone"
              stroke="var(--color-rainfall)"
              fill="url(#fillRainfall)"
              strokeWidth={2}
            />
            <Area
              dataKey="moisture"
              type="monotone"
              stroke="var(--color-moisture)"
              fill="url(#fillMoisture)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function YieldByCropChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Yield vs Target by Crop</CardTitle>
        <CardDescription>Tonnes per hectare this season</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={yieldConfig} className="h-[280px] w-full">
          <BarChart data={yieldData} margin={{ left: 0, right: 12, top: 12 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="crop" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="actual" fill="var(--color-actual)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="target" fill="var(--color-target)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function CropMixChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crop Acreage Mix</CardTitle>
        <CardDescription>Share of total cultivated land</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={cropMixConfig}
          className="mx-auto aspect-square h-[280px]"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={cropMix} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={4}>
              {cropMix.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-translate-y-2 flex-wrap gap-2"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
