"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface MarketChartProps {
  title: string;
  data: any[];
  dataKey: string;
  color: string;
}

export default function MarketChart({
  title,
  data,
  dataKey,
  color,
}: MarketChartProps) {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
