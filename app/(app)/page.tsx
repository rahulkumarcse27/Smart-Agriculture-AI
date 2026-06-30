"use client";
import { useState, useEffect } from "react";
import { Droplets, Leaf, Sprout, TrendingUp, CloudSun } from "lucide-react";

import { AlertsCard } from "@/components/alerts-card";
import {
  CropMixChart,
  SoilMoistureChart,
  YieldByCropChart,
} from "@/components/dashboard-charts";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [weather, setWeather] = useState<any>(null);
  const [dashboard, setDashboard] = useState<any>(null);
  const [healthyPercent, setHealthyPercent] = useState(0);

  useEffect(() => {
    const fetchWeather = () => {
      fetch("http://127.0.0.1:8000/weather/Delhi")
        .then((res) => res.json())
        .then((data) => setWeather(data))
        .catch((err) => console.log(err));
    };

    fetchWeather();

    const interval = setInterval(fetchWeather, 300000);

    fetch("http://127.0.0.1:8000/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data))
      .catch((err) => console.log(err));
    fetch("http://127.0.0.1:8000/history")
      .then((res) => res.json())
      .then((data) => {
        const healthy = data.filter((item: any) =>
          item.disease.toLowerCase().includes("healthy"),
        );

        const percentage =
          data.length > 0
            ? Math.round((healthy.length / data.length) * 100)
            : 0;

        setHealthyPercent(percentage);
      });
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <PageHeader
        title="Farm Overview"
        description="Real-time insights across all your fields and crops."
      >
        <Button variant="outline">Export</Button>
        <Button>New Scan</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Active Fields"
          value={dashboard?.fields ?? "--"}
          delta={0}
          icon={Sprout}
        />

        <StatCard
          title="Avg. Soil Moisture"
          value="67"
          unit="%"
          delta={4}
          icon={Droplets}
        />

        <StatCard
          title="Predicted Yield"
          value="5.4"
          unit="t/ha"
          delta={12}
          icon={TrendingUp}
        />

        <StatCard
          title="Healthy Crops"
          value={healthyPercent.toString()}
          unit="%"
          delta={0}
          icon={Leaf}
        />
        <StatCard
          title="Total Scans"
          value={dashboard?.total_scans ?? "--"}
          delta={0}
          icon={TrendingUp}
        />

        <StatCard
          title="Temperature"
          value={weather?.temperature ?? "--"}
          unit="°C"
          delta={0}
          icon={CloudSun}
        />

        <StatCard
          title="Humidity"
          value={weather?.humidity ?? "--"}
          unit="%"
          delta={0}
          icon={Droplets}
        />

        <StatCard
          title="Wind Speed"
          value={weather?.wind_speed ?? "--"}
          unit="m/s"
          delta={0}
          icon={CloudSun}
        />

        <StatCard
          title="Weather"
          value={weather?.weather ?? "--"}
          delta={0}
          icon={CloudSun}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SoilMoistureChart />
        </div>
        <CropMixChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <YieldByCropChart />
        </div>
        <AlertsCard />
      </div>
    </>
  );
}
