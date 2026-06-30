"use client";

import { useEffect, useState } from "react";
import MarketChart from "@/components/market-chart";
const marketData = [
  {
    crop: "Wheat",
    market: "Delhi Mandi",
    price: 2450,
    change: "+3%",
  },
  {
    crop: "Rice",
    market: "Karnal Mandi",
    price: 3200,
    change: "+2%",
  },
  {
    crop: "Maize",
    market: "Hisar Mandi",
    price: 2100,
    change: "-1%",
  },
  {
    crop: "Cotton",
    market: "Sirsa Mandi",
    price: 6400,
    change: "+5%",
  },
];

const wheatData = [
  { day: "Mon", wheat: 2300 },
  { day: "Tue", wheat: 2320 },
  { day: "Wed", wheat: 2340 },
  { day: "Thu", wheat: 2400 },
  { day: "Fri", wheat: 2450 },
];

const riceData = [
  { day: "Mon", rice: 3000 },
  { day: "Tue", rice: 3050 },
  { day: "Wed", rice: 3100 },
  { day: "Thu", rice: 3150 },
  { day: "Fri", rice: 3200 },
];

const cottonData = [
  { day: "Mon", cotton: 6860 },
  { day: "Tue", cotton: 6840 },
  { day: "Wed", cotton: 6820 },
  { day: "Thu", cotton: 6810 },
  { day: "Fri", cotton: 6800 },
];
export default function MarketPricesPage() {
  const [prices, setPrices] = useState<any[]>([]);
  useEffect(() => {
    fetch("http://127.0.0.1:8000/market-prices")
      .then((res) => res.json())
      .then((data) => setPrices(data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-bold text-white">Market Prices</h1>

        <p className="mt-2 text-slate-400">
          Live crop market trends and mandi prices
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {prices.map((crop, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <h3 className="text-2xl text-slate-300">{crop.crop}</h3>

            <p className="mt-4 text-6xl font-bold text-white">₹{crop.price}</p>

            <p
              className={`mt-3 text-xl font-semibold ${
                crop.change > 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {crop.change > 0 ? "↑" : "↓"} {Math.abs(crop.change)}%
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <MarketChart
            title="Wheat Price Trend"
            data={wheatData}
            dataKey="wheat"
            color="#22c55e"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <MarketChart
            title="Rice Price Trend"
            data={riceData}
            dataKey="rice"
            color="#3b82f6"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <MarketChart
            title="Cotton Price Trend"
            data={cottonData}
            dataKey="cotton"
            color="#ef4444"
          />
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 mt-6">
        <h2 className="text-2xl font-bold text-white">AI Market Insights</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-6">
            <h2 className="mb-4 text-2xl font-bold text-green-400">
              📈 Top Gainers
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Cotton</span>
                <span className="text-green-400">+5.0%</span>
              </div>

              <div className="flex justify-between">
                <span>Wheat</span>
                <span className="text-green-400">+3.2%</span>
              </div>

              <div className="flex justify-between">
                <span>Rice</span>
                <span className="text-green-400">+1.8%</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6">
            <h2 className="mb-4 text-2xl font-bold text-red-400">
              📉 Top Losers
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Maize</span>
                <span className="text-red-400">-1.2%</span>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
                <h2 className="mb-4 text-3xl font-bold">Market Summary</h2>

                <p className="text-slate-300 leading-8">
                  Wheat and Rice prices are showing stable growth this week.
                  Cotton demand remains high due to increased textile activity.
                  Farmers are advised to monitor mandi prices before selling
                  large inventories.
                </p>
              </div>

              <div className="flex justify-between">
                <span>Soybean</span>
                <span className="text-red-400">-0.8%</span>
              </div>

              <div className="flex justify-between">
                <span>Cotton</span>
                <span className="text-red-400">-0.5%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl bg-green-500/10 p-4 border border-green-500/20">
            <p className="font-semibold text-green-400">
              📈 Cotton Market Rising
            </p>

            <p className="text-slate-400">
              Cotton prices increased by 5% this week.
            </p>
          </div>

          <div className="rounded-xl bg-blue-500/10 p-4 border border-blue-500/20">
            <p className="font-semibold text-blue-400">🌾 Wheat Stable</p>

            <p className="text-slate-400">
              Wheat prices remain stable with steady demand.
            </p>
          </div>

          <div className="rounded-xl bg-yellow-500/10 p-4 border border-yellow-500/20">
            <p className="font-semibold text-yellow-400">
              🚜 Farmer Suggestion
            </p>

            <p className="text-slate-400">
              Consider storing maize for 1-2 weeks for better prices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
