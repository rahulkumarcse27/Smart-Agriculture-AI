"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Wheat", value: 45 },
  { name: "Rice", value: 30 },
  { name: "Cotton", value: 15 },
  { name: "Maize", value: 10 },
];

const COLORS = ["#22c55e", "#3b82f6", "#eab308", "#ef4444"];

export default function CropDistributionChart() {
  return (
    <div className="h-[350px] w-full min-w-[300px]">
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={120} label>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
