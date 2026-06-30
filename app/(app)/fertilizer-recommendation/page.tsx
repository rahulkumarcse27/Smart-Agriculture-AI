"use client";
import { useState } from "react";
import { FlaskConical, Sprout } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts";

import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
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

const gapConfig = {
  current: { label: "Current", color: "var(--chart-1)" },
  optimal: { label: "Optimal", color: "var(--chart-2)" },
} satisfies ChartConfig;

const fertilizers = [
  {
    name: "Urea (46-0-0)",
    dose: "55 kg/acre",
    reason: "Correct nitrogen deficit",
  },
  {
    name: "DAP (18-46-0)",
    dose: "40 kg/acre",
    reason: "Boost phosphorus levels",
  },
  { name: "MOP (0-0-60)", dose: "15 kg/acre", reason: "Maintain potassium" },
];

const scoreConfig = { value: { label: "Soil Health" } } satisfies ChartConfig;

export default function FertilizerPage() {
  const [fertilizerData, setFertilizerData] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const scoreColor =
    fertilizerData?.health_score >= 80
      ? "text-green-500"
      : fertilizerData?.health_score >= 60
        ? "text-yellow-500"
        : "text-red-500";
  const [formData, setFormData] = useState({
    crop: "wheat",
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    moisture: 62,
  });
  const nutrientGap = [
    {
      nutrient: "Nitrogen",
      current: formData.nitrogen,
      fill: "var(--chart-1)",
    },
    {
      nutrient: "Phosphorus",
      current: formData.phosphorus,
      fill: "var(--chart-2)",
    },
    {
      nutrient: "Potassium",
      current: formData.potassium,
      fill: "var(--chart-3)",
    },
  ];
  const score = [
    {
      name: "health",
      value: fertilizerData?.health_score || 0,
      fill: "var(--chart-1)",
    },
  ];

  const getFertilizer = async () => {
    try {
      setSubmitted(false);

      const response = await fetch("http://127.0.0.1:8000/fertilizer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      setFertilizerData(data);
      setSubmitted(true);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <PageHeader
        title="Fertilizer Recommendation"
        description="Optimize nutrient application based on soil test results."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Soil Test Input</CardTitle>
            <CardDescription>Enter current readings</CardDescription>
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
                      crop: value || "wheat",
                    })
                  }
                >
                  <SelectTrigger id="crop">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="wheat">Wheat</SelectItem>
                      <SelectItem value="rice">Rice</SelectItem>
                      <SelectItem value="maize">Maize</SelectItem>
                      <SelectItem value="cotton">Cotton</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <div className="grid grid-cols-3 gap-3">
                <Field>
                  <FieldLabel htmlFor="n">N</FieldLabel>
                  <Input
                    id="n"
                    type="number"
                    value={formData.nitrogen}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nitrogen: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p">P</FieldLabel>
                  <Input
                    id="p"
                    type="number"
                    value={formData.phosphorus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phosphorus: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="k">K</FieldLabel>
                  <Input
                    id="k"
                    type="number"
                    value={formData.potassium}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        potassium: Number(e.target.value),
                      })
                    }
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="moisture">Soil Moisture (%)</FieldLabel>
                <Input
                  id="moisture"
                  type="number"
                  value={formData.moisture}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      moisture: Number(e.target.value),
                    })
                  }
                />
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={getFertilizer}>
              <FlaskConical data-icon="inline-start" />
              Calculate
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Nutrient Gap Analysis</CardTitle>
            <CardDescription>
              Current vs optimal levels (kg/acre)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={gapConfig} className="h-[260px] w-full">
              <BarChart
                data={nutrientGap}
                margin={{ left: 0, right: 12, top: 12 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="nutrient"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={32}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="current" radius={[4, 4, 0, 0]}>
                  {nutrientGap.map((n) => (
                    <Cell key={n.nutrient} fill={n.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Fertilizers</CardTitle>
            <CardDescription>
              Application plan for the next cycle
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {submitted && fertilizerData && (
              <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 mb-4">
                <h3 className="font-bold text-xl text-green-400">
                  {fertilizerData.recommendations[0].name}
                </h3>

                <p className="mt-2">
                  <strong>Amount:</strong>{" "}
                  {fertilizerData.recommendations[0].amount}
                </p>

                <p>
                  <strong>Schedule:</strong> {fertilizerData.schedule}
                </p>

                <p>
                  <strong>Soil:</strong> {fertilizerData.soil}
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="rounded-lg border p-3">
                    <div className="rounded-lg border p-3">
                      <p className="text-muted-foreground text-sm">
                        Recommended Fertilizer
                      </p>

                      <p className="font-bold text-green-500">
                        {fertilizerData.recommendations[0].name}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground text-sm">
                      Recommended Dose
                    </p>

                    <p className="font-bold">
                      {fertilizerData.recommendations[0].amount}
                    </p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground text-sm">
                      Application Schedule
                    </p>
                    <p>{fertilizerData.schedule}</p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-muted-foreground text-sm">Soil Status</p>
                    <p className="mt-2">
                      <strong>Risk Level:</strong> {fertilizerData.risk_level}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">
                      Estimated Cost
                    </p>
                    <p className="font-bold">
                      ₹{fertilizerData.estimated_cost}
                    </p>
                  </div>
                  <div className="rounded-lg border p-4 mt-4">
                    <p className="text-sm text-muted-foreground">
                      Why This Fertilizer?
                    </p>

                    <p className="mt-2">{fertilizerData.reason}</p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">
                      Yield Increase
                    </p>
                    <p className="font-bold text-green-500">
                      +{fertilizerData.yield_increase}%
                    </p>
                  </div>

                  <div className="rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">
                      Expected Profit
                    </p>
                    <p className="font-bold text-green-500">
                      ₹{fertilizerData.profit}
                    </p>
                  </div>
                </div>
              </div>
            )}
            {fertilizerData?.recommendations?.map((f: any) => (
              <div
                key={f.name}
                className="flex items-center justify-between gap-4 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.reason}</p>
                </div>

                <Badge variant="secondary">{f.amount}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Soil Health Score</CardTitle>
            <CardDescription>Overall nutrient balance</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ChartContainer
              config={scoreConfig}
              className="mx-auto aspect-square h-[200px]"
            >
              <RadialBarChart
                data={score}
                startAngle={90}
                endAngle={
                  90 - ((fertilizerData?.health_score || 0) / 100) * 360
                }
                innerRadius={70}
                outerRadius={110}
              >
                <RadialBar dataKey="value" background cornerRadius={8} />
              </RadialBarChart>
            </ChartContainer>
            <div className="-mt-32 flex flex-col items-center">
              <span
                className={`text-3xl font-semibold ${
                  (fertilizerData?.health_score || 0) >= 80
                    ? "text-green-500"
                    : (fertilizerData?.health_score || 0) >= 60
                      ? "text-yellow-500"
                      : "text-red-500"
                }`}
              >
                {fertilizerData?.health_score || 0}
              </span>
              <span className="text-xs text-muted-foreground">
                {(fertilizerData?.health_score || 0) >= 80
                  ? "Excellent"
                  : (fertilizerData?.health_score || 0) >= 60
                    ? "Good"
                    : "Poor"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
