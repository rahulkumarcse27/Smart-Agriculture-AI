"use client";

import DiseaseTrendChart from "@/components/disease-trend-chart";
import DiseaseAnalyticsChart from "@/components/disease-analytics-chart";
import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";
import { saveAs } from "file-saver";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
const seasonRevenue = [
  { season: "Rabi '23", revenue: 420, cost: 240 },
  { season: "Kharif '23", revenue: 510, cost: 290 },
  { season: "Rabi '24", revenue: 480, cost: 270 },
  { season: "Kharif '24", revenue: 620, cost: 310 },
  { season: "Rabi '25", revenue: 580, cost: 300 },
];

const revenueConfig = {
  revenue: { label: "Revenue (₹k)", color: "var(--chart-1)" },
  cost: { label: "Cost (₹k)", color: "var(--chart-3)" },
} satisfies ChartConfig;

const productivity = [
  { month: "Jan", yield: 3.8 },
  { month: "Feb", yield: 4.1 },
  { month: "Mar", yield: 4.5 },
  { month: "Apr", yield: 4.9 },
  { month: "May", yield: 5.2 },
  { month: "Jun", yield: 5.5 },
];

const productivityConfig = {
  yield: { label: "Yield (t/ha)", color: "var(--chart-1)" },
} satisfies ChartConfig;

const reports = [
  {
    id: "RPT-118",
    name: "Q2 Yield Summary",
    type: "Yield",
    field: "All Fields",
    date: "Jun 1, 2025",
    status: "Ready",
  },
  {
    id: "RPT-117",
    name: "Soil Health Audit",
    type: "Soil",
    field: "Field A-04",
    date: "May 28, 2025",
    status: "Ready",
  },
  {
    id: "RPT-116",
    name: "Disease Outbreak Log",
    type: "Disease",
    field: "Field B-12",
    date: "May 22, 2025",
    status: "Ready",
  },
  {
    id: "RPT-115",
    name: "Fertilizer Usage",
    type: "Inputs",
    field: "All Fields",
    date: "May 15, 2025",
    status: "Processing",
  },
  {
    id: "RPT-114",
    name: "Irrigation Efficiency",
    type: "Water",
    field: "Field C-08",
    date: "May 9, 2025",
    status: "Ready",
  },
];

export default function ReportsPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filterDisease, setFilterDisease] = useState("all");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [confidenceFilter, setConfidenceFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const exportCSV = () => {
    const csvRows = [
      ["ID", "Disease", "Confidence"],
      ...history.map((item) => [item.id, item.disease, item.confidence]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "disease-history.csv";

    a.click();

    window.URL.revokeObjectURL(url);
  };
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const exportCSV = () => {
      if (history.length === 0) return;

      const rows = history.map((item) => ({
        ID: item.id,
        Disease: item.disease,
        Confidence: item.confidence,
      }));

      const csv = [
        Object.keys(rows[0]).join(","),
        ...rows.map((r) => Object.values(r).join(",")),
      ].join("\n");

      const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;",
      });

      saveAs(blob, "disease-history.csv");
    };

    console.log("USER =", user);

    setCurrentUser(user);

    fetch("http://127.0.0.1:8000/history")
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
      })
      .catch((err) => console.log(err));
  }, []);
  const filteredHistory = history
    .filter((item) => item.disease.toLowerCase().includes(search.toLowerCase()))
    .filter((item) =>
      filterDisease === "all"
        ? true
        : item.disease.toLowerCase().includes(filterDisease),
    )
    .filter((item) =>
      confidenceFilter === "all"
        ? true
        : item.confidence >= Number(confidenceFilter),
    )
    .sort((a, b) =>
      sortOrder === "desc"
        ? b.confidence - a.confidence
        : a.confidence - b.confidence,
    );
  const paginatedHistory = filteredHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  return (
    <>
      <PageHeader
        title="Reports"
        description="Analyze farm performance and export detailed records."
      >
        <Select defaultValue="2025">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="2025">2026</SelectItem>
              <SelectItem value="2024">2025</SelectItem>
              <SelectItem value="2023">2024</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <a
          href={`http://127.0.0.1:8000/download-report/${currentUser?.email}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline">Export</Button>
        </a>
      </PageHeader>

      <Tabs defaultValue="financial">
        <TabsList>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
        </TabsList>
        <TabsContent value="financial">
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Cost by Season</CardTitle>
              <CardDescription>
                Profitability across recent seasons
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={revenueConfig}
                className="h-[300px] w-full"
              >
                <BarChart
                  data={seasonRevenue}
                  margin={{ left: 0, right: 12, top: 12 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis
                    dataKey="season"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    width={36}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="revenue"
                    fill="var(--color-revenue)"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="cost"
                    fill="var(--color-cost)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="productivity">
          <Card>
            <CardHeader>
              <CardTitle>Yield Productivity Trend</CardTitle>
              <CardDescription>Average output per hectare</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={productivityConfig}
                className="h-[300px] w-full"
              >
                <LineChart
                  data={productivity}
                  margin={{ left: 0, right: 12, top: 12 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis
                    dataKey="month"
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
                  <Line
                    dataKey="yield"
                    type="monotone"
                    stroke="var(--color-yield)"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mb-6 grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-slate-400">Total Reports</p>
            <h3 className="mt-2 text-3xl font-bold">{history.length}</h3>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-slate-400">Disease Reports</p>
            <h3 className="mt-2 text-3xl font-bold text-red-400">
              {
                history.filter(
                  (item) => !item.disease.toLowerCase().includes("healthy"),
                ).length
              }
            </h3>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-slate-400">Healthy Reports</p>
            <h3 className="mt-2 text-3xl font-bold text-green-400">
              {
                history.filter((item) =>
                  item.disease.toLowerCase().includes("healthy"),
                ).length
              }
            </h3>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-slate-400">Downloads</p>
            <h3 className="mt-2 text-3xl font-bold text-blue-400">
              {reports.length}
            </h3>
          </CardContent>
        </Card>
      </div>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Disease Analytics</CardTitle>
          <CardDescription>Disease distribution across crops</CardDescription>
        </CardHeader>

        <CardContent>
          <DiseaseAnalyticsChart />
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Disease Trends</CardTitle>
          <CardDescription>Monthly disease detection trend</CardDescription>
        </CardHeader>

        <CardContent>
          <DiseaseTrendChart />
        </CardContent>
      </Card>
      <Card className="mb-6 border-green-500/20">
        <CardHeader>
          <CardTitle>🤖 AI Insights</CardTitle>
          <CardDescription>AI generated farm analysis</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            <div className="rounded-xl bg-slate-800/40 p-4">
              <p className="font-semibold">Most Common Disease</p>

              <p className="text-green-400">Early Blight</p>
            </div>

            <div className="rounded-xl bg-slate-800/40 p-4">
              <p className="font-semibold">Highest Confidence Prediction</p>

              <p className="text-blue-400">Healthy Plant (99%)</p>
            </div>

            <div className="rounded-xl bg-slate-800/40 p-4">
              <p className="font-semibold">Disease Risk Level</p>

              <p className="text-yellow-400">Medium Risk</p>
            </div>

            <div className="rounded-xl bg-slate-800/40 p-4">
              <p className="font-semibold">Suggested Action</p>

              <p className="text-green-400">
                Continue monitoring fields and apply preventive fungicide.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Disease Prediction History</CardTitle>
          <CardDescription>Previous disease detections</CardDescription>
        </CardHeader>
        <div className="mt-4">
          <input
            type="text"
            placeholder="Search disease..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
          />
        </div>

        <div className="mt-3">
          <select
            value={filterDisease}
            onChange={(e) => setFilterDisease(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
          >
            <option value="all">All Diseases</option>
            <option value="healthy">Healthy</option>
            <option value="blight">Blight</option>
            <option value="spot">Leaf Spot</option>
          </select>
        </div>
        <Button onClick={exportCSV} className="mb-4">
          Export CSV
        </Button>
        <div className="mt-3">
          <select
            value={confidenceFilter}
            onChange={(e) => setConfidenceFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
          >
            <option value="all">All Confidence</option>
            <option value="90">90%+</option>
            <option value="95">95%+</option>
          </select>
        </div>
        <div className="mt-3">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
          >
            <option value="desc">Highest Confidence First</option>
            <option value="asc">Lowest Confidence First</option>
          </select>
        </div>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Disease</TableHead>
                <TableHead>Confidence</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedHistory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.disease}</TableCell>
                  <TableCell>{item.confidence}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="rounded-lg bg-slate-800 px-4 py-2"
            >
              Previous
            </button>

            <span className="flex items-center px-3">Page {currentPage}</span>

            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg bg-green-600 px-4 py-2"
            >
              Next
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>
            Download or review your saved reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Field</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="size-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{r.type}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {r.field}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {r.date}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={r.status === "Ready" ? "default" : "secondary"}
                    >
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <a
                      href={`http://127.0.0.1:8000/download-report/${currentUser?.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={r.status !== "Ready"}
                      >
                        <Download data-icon="inline-start" />
                        PDF
                      </Button>
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
