"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { chartColors, tooltipStyle } from "./ChartTheme";
import type { PendudukPerRW } from "@/lib/db/demografi";

export default function PendudukPerWilayahChart({ data }: { data: PendudukPerRW[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="4 4" stroke={chartColors.grid} vertical={false} />
        <XAxis dataKey="rw" tick={{ fontSize: 12, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(21,131,86,0.06)" }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="lakiLaki" name="Laki-laki" fill={chartColors.primary} radius={[6, 6, 0, 0]} />
        <Bar dataKey="perempuan" name="Perempuan" fill={chartColors.accent} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
