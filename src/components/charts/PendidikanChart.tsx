"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { chartColors, tooltipStyle } from "./ChartTheme";
import type { PendidikanPenduduk } from "@/lib/db/demografi";
import { useIsMobile } from "@/lib/useIsMobile";

const palette = [
  chartColors.primary,
  chartColors.primaryLight,
  chartColors.accent,
  chartColors.accentLight,
  "#0f4432",
  "#78dba8",
  "#964a16",
];

export default function PendidikanChart({ data }: { data: PendidikanPenduduk[] }) {
  const isMobile = useIsMobile();

  return (
    <ResponsiveContainer width="100%" height={isMobile ? 380 : 320}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="4 4" stroke={chartColors.grid} horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 12, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="kategori"
          width={isMobile ? 112 : 170}
          tick={{ fontSize: isMobile ? 10 : 11.5, fill: chartColors.text }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(21,131,86,0.06)" }} />
        <Bar dataKey="jumlah" name="Jumlah" radius={[0, 6, 6, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={palette[i % palette.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
