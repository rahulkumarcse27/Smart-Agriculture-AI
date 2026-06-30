"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
export default function WeatherPage() {
  const [weather, setWeather] = useState<any>(null);
  const [city, setCity] = useState("Delhi");

  const getWeather = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/weather/${city}`);

      const data = await res.json();

      setWeather(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-bold">Weather Dashboard</h1>

        <p className="mt-2 text-slate-400">
          Real-time weather monitoring for smart farming
        </p>
        <div className="mt-6 flex gap-3">
          <Input
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <Button onClick={getWeather}>Search</Button>
        </div>
      </div>
      <p className="text-green-400">Current City: {weather?.city}</p>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Temperature</h3>

          <p className="mt-4 text-5xl font-bold">
            {weather?.temperature ?? "--"}°C
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Humidity</h3>

          <p className="mt-4 text-5xl font-bold">
            {weather?.humidity ?? "--"}%
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Wind Speed</h3>

          <p className="mt-4 text-5xl font-bold">
            {weather?.wind_speed ?? "--"}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Condition</h3>

          <p className="mt-4 text-3xl font-bold">{weather?.weather ?? "--"}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-xl font-semibold">Rain Probability</h3>

          <p className="mt-4 text-5xl font-bold text-blue-400">
            {weather?.rain_probability ?? "--"}%
          </p>

          <p className="mt-2 text-slate-400">
            {weather?.rain_probability > 70
              ? "High chance of rainfall"
              : weather?.rain_probability > 40
                ? "Moderate chance of rainfall"
                : "Low chance of rainfall"}
          </p>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-2xl font-semibold text-white">Crop Advice</h3>

        <div className="mt-4 space-y-3 text-slate-300">
          {weather?.temperature > 35 && (
            <p>🌾 High temperature detected. Increase irrigation frequency.</p>
          )}

          {weather?.humidity < 30 && (
            <p>💧 Low humidity detected. Monitor soil moisture carefully.</p>
          )}

          {weather?.wind_speed > 10 && (
            <p>🌬 Avoid pesticide spraying due to strong winds.</p>
          )}

          {weather?.weather?.toLowerCase().includes("rain") && (
            <p>🌧 Delay fertilizer application until rain stops.</p>
          )}
        </div>
      </div>
      <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-2xl font-bold mb-4">
            7-Day Temperature Forecast
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weather?.forecast || []}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="day" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#22c55e"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-2xl font-bold">Disease Risk Analysis</h2>
          <div className="mt-3">
            <span
              className={`rounded-full px-4 py-2 text-sm font-medium
      ${
        weather?.disease_risk === "High"
          ? "bg-red-500/20 text-red-400"
          : weather?.disease_risk === "Medium"
            ? "bg-yellow-500/20 text-yellow-400"
            : "bg-green-500/20 text-green-400"
      }`}
            >
              {weather?.disease_risk} Risk
            </span>
          </div>

          <div className="mt-4">
            {weather?.humidity > 80 ? (
              <div className="rounded-xl bg-red-500/10 p-4">
                <p className="font-semibold text-red-400">
                  🔴 High Disease Risk
                </p>

                <p className="mt-2 text-slate-300">
                  High humidity may increase fungal infections.
                </p>
              </div>
            ) : weather?.humidity > 60 ? (
              <div className="rounded-xl bg-yellow-500/10 p-4">
                <p className="font-semibold text-yellow-400">
                  🟡 Moderate Disease Risk
                </p>

                <p className="mt-2 text-slate-300">
                  Monitor crop health regularly.
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-green-500/10 p-4">
                <p className="font-semibold text-green-400">
                  🟢 Low Disease Risk
                </p>

                <p className="mt-2 text-slate-300">
                  {weather?.disease_risk === "High"
                    ? "High humidity may trigger fungal diseases."
                    : weather?.disease_risk === "Medium"
                      ? "Monitor crops regularly for infection symptoms."
                      : "Weather conditions are favorable."}
                </p>
              </div>
            )}
          </div>
        </div>
        <h2 className="text-2xl font-bold">Smart Farming Recommendation</h2>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-2xl font-bold">Notification Center</h2>

          <div className="mt-4 space-y-3">
            {weather?.notifications?.map((item: any, index: number) => (
              <div
                key={index}
                className="rounded-xl border border-slate-700 p-4"
              >
                <p className="font-semibold capitalize">{item.type}</p>

                <p className="text-slate-400">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3">
          {weather?.temperature > 35 && (
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-400">
              High Heat Alert
            </span>
          )}

          {weather?.humidity > 80 && (
            <span className="ml-2 rounded-full bg-yellow-500/20 px-3 py-1 text-sm text-yellow-400">
              Disease Risk
            </span>
          )}
        </div>

        {weather?.humidity > 80 && (
          <span className="ml-2 rounded-full bg-yellow-500/20 px-3 py-1 text-sm text-yellow-400">
            Disease Risk
          </span>
        )}
      </div>

      <div className="mt-4 space-y-3 text-slate-300">
        {weather?.temperature > 35 && (
          <p>🌡 High temperature detected. Increase irrigation frequency.</p>
        )}

        {weather?.humidity < 30 && (
          <p>💧 Low humidity detected. Monitor soil moisture carefully.</p>
        )}

        {weather?.wind_speed > 5 && (
          <p>🌬 Strong wind expected. Avoid pesticide spraying today.</p>
        )}

        {weather?.weather?.includes("rain") && (
          <p>🌧 Rain expected. Reduce irrigation schedule.</p>
        )}
      </div>
    </div>
  );
}
