"use client";

import { useEffect, useState } from "react";

export default function IrrigationPlannerPage() {
  const [weather, setWeather] = useState<any>(null);
  const [crop, setCrop] = useState("Wheat");
  const [area, setArea] = useState(1);
  const [history, setHistory] = useState<any[]>([]);
  const getWaterNeed = () => {
    const waterPerAcre: any = {
      Wheat: 1200,
      Rice: 2500,
      Cotton: 1800,
      Maize: 1400,
    };

    return waterPerAcre[crop] * area;
  };

  const getRecommendation = () => {
    if (!weather) return "Loading...";

    if (crop === "Rice") {
      return "🌾 Rice requires standing water. Maintain field moisture.";
    }

    if (crop === "Cotton") {
      return "🌱 Avoid over-irrigation for cotton.";
    }

    if (crop === "Maize") {
      return "🌽 Moderate irrigation recommended for maize.";
    }

    if (weather.temperature > 38) {
      return "🔥 High temperature detected. Increase irrigation by 15%.";
    }

    if (weather.humidity < 30) {
      return "💧 Low humidity detected. Water crops twice daily.";
    }

    if (weather.weather.toLowerCase().includes("rain")) {
      return "🌧 Rain expected. Skip irrigation today.";
    }

    return "✅ Irrigation schedule is normal.";
  };

  useEffect(() => {
    fetch("http://127.0.0.1:8000/weather/Delhi")
      .then((res) => res.json())
      .then((data) => setWeather(data));

    const savedHistory = localStorage.getItem("irrigationHistory");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-bold text-white">Irrigation Planner</h1>

        <p className="mt-2 text-slate-400">
          Smart irrigation recommendations based on weather
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Temperature</h3>
          <p className="mt-4 text-5xl font-bold">
            {weather?.temperature ?? "--"}°C
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Rain Probability</h3>

          <p className="mt-4 text-5xl font-bold text-blue-400">20%</p>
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
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">
          Water Requirement Calculator
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 p-3"
          >
            <option>Wheat</option>
            <option>Rice</option>
            <option>Cotton</option>
            <option>Maize</option>
          </select>

          <input
            type="number"
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            placeholder="Farm Area (Acre)"
            className="rounded-xl border border-slate-700 bg-slate-900 p-3"
          />
        </div>
      </div>

      <div
        className={`mb-4 inline-flex rounded-full px-4 py-2 ${
          weather?.humidity < 30
            ? "bg-red-500/20 text-red-400"
            : "bg-green-500/20 text-green-400"
        }`}
      >
        Irrigation Status:
        {weather?.humidity < 30 ? " Urgent" : " Active"}
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-2xl font-bold">Crop Health Status</h2>

        <div className="mt-4">
          <div className="h-4 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-green-500" style={{ width: "82%" }} />
          </div>

          <p className="mt-2 text-green-400">82% Healthy</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-3xl font-bold">
          AI Irrigation Recommendation
        </h2>
        {weather?.temperature > 40 && (
          <div className="mb-4 rounded-xl bg-red-500/20 p-4 text-red-400">
            🔥 Extreme Heat Alert
          </div>
        )}

        {weather?.humidity < 30 && (
          <div className="mb-4 rounded-xl bg-yellow-500/20 p-4 text-yellow-400">
            💧 Low Humidity Alert
          </div>
        )}
        <div className="mt-4">
          <p className="mb-2 text-slate-400">Irrigation Efficiency</p>

          <div className="h-4 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-green-500" style={{ width: "85%" }} />
          </div>

          <p className="mt-2 text-green-400">85% Efficient</p>
          <div className="mt-6 rounded-xl border border-slate-700 p-4">
            <h3 className="text-lg font-semibold">Monthly Water Estimate</h3>

            <p className="mt-2 text-3xl font-bold">
              {getWaterNeed() * 30} Liters
            </p>
          </div>
        </div>

        <p className="text-lg text-slate-300">{getRecommendation()}</p>
        <div className="mt-4 rounded-xl bg-green-500/10 p-4">
          <p className="text-green-400 font-semibold">Recommended Water:</p>

          <p className="text-2xl font-bold text-white">
            {getWaterNeed()} Liters
          </p>
          <button className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Export PDF Report
          </button>
          <button
            onClick={() => {
              const newRecord = {
                date: new Date().toLocaleDateString(),
                crop,
                area,
                water: getWaterNeed(),
              };

              const updated = [...history, newRecord];

              setHistory(updated);

              localStorage.setItem(
                "irrigationHistory",
                JSON.stringify(updated),
              );
            }}
            className="mt-4 rounded-xl bg-green-600 px-4 py-2 text-white"
          >
            Save Plan
          </button>
        </div>
        <p className="mt-4 text-slate-400">Approx Tanks Needed:</p>

        <p className="text-xl font-bold">
          {Math.ceil(getWaterNeed() / 1000)} Tanks
        </p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-2xl font-bold">Water Saving Insights</h2>

        <div className="mt-4 space-y-2">
          <p className="text-green-400">💧 Water Saved This Month: 3500 L</p>

          <p className="text-blue-400">🌱 Irrigation Efficiency: 85%</p>

          <p className="text-yellow-400">⚡ Energy Saved: 12%</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">Irrigation History</h2>

        <table className="w-full">
          <thead>
            <tr className="text-left text-slate-400">
              <th>Date</th>
              <th>Crop</th>
              <th>Area</th>
              <th>Water</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.crop}</td>
                <td>{item.area} Acre</td>
                <td>{item.water} L</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">
          Upcoming Irrigation Schedule
        </h2>

        <table className="w-full">
          <thead>
            <tr className="text-slate-400">
              <th>Date</th>
              <th>Crop</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>22 Jun</td>
              <td>Wheat</td>
              <td>06:00 AM</td>
            </tr>

            <tr>
              <td>23 Jun</td>
              <td>Rice</td>
              <td>05:30 AM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
