"use client";

import { useState } from "react";
import { Calendar, Droplets, Sun, TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const forecastConfig = {
  predicted: { label: "Predicted (t/ha)", color: "var(--chart-1)" },
  historical: { label: "Historical Avg", color: "var(--chart-3)" },
} satisfies ChartConfig;

export default function YieldPredictionPage() {
  const [yieldData, setYieldData] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const forecast: any[] = yieldData?.forecast || [];
  const [formData, setFormData] = useState({
    crop: "rice",
    area: 12,
    rainfall: 210,
    temperature: 27,
    fertilizer_use: "optimal",
  });
  const getYieldPrediction = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/yield-prediction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log(data);

      setYieldData(data);
      setSubmitted(true);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <PageHeader
        title="Yield Prediction"
        description="Forecast harvest output using climate and field data."
      >
        <Button variant="outline">Compare Seasons</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Predicted Yield"
          value={yieldData?.predicted_yield || 0}
          unit="t/ha"
          delta={14}
          icon={TrendingUp}
        />
        <StatCard
          title="Confidence"
          value={yieldData?.confidence || 0}
          unit="%"
          icon={TrendingUp}
        />
        <StatCard
          title="Irrigation Need"
          value={yieldData?.irrigation || "N/A"}
          icon={Droplets}
        />
        <StatCard
          title="Days to Harvest"
          value={yieldData?.days_to_harvest || 0}
          unit="days"
          icon={Calendar}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Prediction Inputs</CardTitle>

            <CardDescription>Adjust field parameters</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="crop">Crop</FieldLabel>
                <Select
                  value={formData.crop}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      crop: value || "rice",
                    })
                  }
                >
                  <SelectTrigger id="crop">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="rice">Rice</SelectItem>
                      <SelectItem value="wheat">Wheat</SelectItem>
                      <SelectItem value="maize">Maize</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="area">Field Area (acres)</FieldLabel>
                <Input
                  id="area"
                  type="number"
                  value={formData.area}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      area: Number(e.target.value),
                    })
                  }
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="rain">Rainfall (mm)</FieldLabel>
                  <Input
                    id="rain"
                    type="number"
                    value={formData.rainfall}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        rainfall: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="temp">Temp (°C)</FieldLabel>
                  <Input
                    id="temp"
                    type="number"
                    value={formData.temperature}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        temperature: Number(e.target.value),
                      })
                    }
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="fert">Fertilizer Use</FieldLabel>

                <Select
                  value={formData.fertilizer_use}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      fertilizer_use: value || "optimal",
                    })
                  }
                >
                  <SelectTrigger id="fert">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="optimal">Optimal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={getYieldPrediction}>
              <Sun data-icon="inline-start" />
              Run Forecast
            </Button>
          </CardFooter>
        </Card>

        {submitted && yieldData && (
          <Card>
            <CardHeader>
              <CardTitle>Prediction Result</CardTitle>
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Analytics</CardTitle>
                </CardHeader>

                <CardContent className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border p-4">
                    <p className="text-sm text-muted-foreground">
                      Estimated Income
                    </p>

                    <p className="text-2xl font-bold">
                      ₹{yieldData?.estimated_income}
                    </p>
                  </div>

                  <div className="rounded-lg border p-4">
                    <p className="text-sm text-muted-foreground">
                      Expected Profit
                    </p>

                    <p className="text-2xl font-bold text-green-500">
                      ₹{yieldData?.estimated_profit}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    yieldData?.health_score >= 80
                      ? "bg-green-500/20 text-green-400"
                      : yieldData?.health_score >= 60
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {yieldData?.soil_status}
                </span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <hr />

              <p>
                <strong>Health Score:</strong> {yieldData.health_score}
              </p>

              <p>
                <strong>Soil Status:</strong> {yieldData.soil_status}
              </p>

              <p>
                <strong>Estimated Income:</strong> ₹{yieldData.estimated_income}
              </p>

              <p>
                <strong>Estimated Profit:</strong> ₹{yieldData.estimated_profit}
              </p>

              <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
                <p className="font-semibold text-green-400">
                  AI Recommendation
                </p>

                <p className="mt-2 text-sm">{yieldData.recommendation}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>8-Week Yield Forecast</CardTitle>
            <CardDescription>
              Predicted vs historical average output
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={forecastConfig}
              className="h-[320px] w-full"
            >
              <LineChart
                data={forecast}
                margin={{ left: 0, right: 12, top: 12 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="week"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={32}
                  domain={[3, 6]}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <ReferenceLine
                  y={5}
                  stroke="var(--muted-foreground)"
                  strokeDasharray="4 4"
                />
                <Line
                  dataKey="historical"
                  type="monotone"
                  stroke="var(--color-historical)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
                <Line
                  dataKey="predicted"
                  type="monotone"
                  stroke="var(--color-predicted)"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
