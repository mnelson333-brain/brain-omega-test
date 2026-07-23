import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from "recharts";
import { CYAN, AMBER, RED, type TestResult } from "@/data/sampleResults";

interface Props {
  history: TestResult[];
  height?: number;
  color?: string;
}

export function TrendChart({ history, height = 260, color = "#1D2939" }: Props) {
  const data = history.map((h) => ({ date: h.date, score: h.score }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: -20 }}>
        <ReferenceArea y1={0} y2={45} fill={RED} fillOpacity={0.06} />
        <ReferenceArea y1={45} y2={80} fill={AMBER} fillOpacity={0.07} />
        <ReferenceArea y1={80} y2={100} fill={CYAN} fillOpacity={0.08} />
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fontWeight: 700, fill: "#64748B" }}
          axisLine={{ stroke: "#E2E8F0" }}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          ticks={[0, 45, 80, 100]}
          tick={{ fontSize: 11, fontWeight: 700, fill: "#64748B" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ stroke: "#94A3B8", strokeDasharray: "4 4" }}
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #E2E8F0",
            fontSize: 12,
            fontWeight: 700,
          }}
          formatter={(value: number) => [`${value}/100`, "Brain Omega Index"]}
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke={color}
          strokeWidth={3}
          dot={{ r: 5, fill: "white", stroke: color, strokeWidth: 3 }}
          activeDot={{ r: 7 }}
          isAnimationActive
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
