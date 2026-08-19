"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { chartColors, tooltipStyle } from "./ChartTheme";
import type { PendudukPerUsia } from "@/lib/db/demografi";

export default function UsiaChart({ data }: { data: PendudukPerUsia[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="usiaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartColors.primary} stopOpacity={0.35} />
            <stop offset="100%" stopColor={chartColors.primary} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="4 4" stroke={chartColors.grid} vertical={false} />
        <XAxis dataKey="kelompok" tick={{ fontSize: 11, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipStyle} />
        <Area
          type="monotone"
          dataKey="jumlah"
          name="Jumlah Penduduk"
          stroke={chartColors.primary}
          strokeWidth={2.5}
          fill="url(#usiaFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
