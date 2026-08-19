"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { chartColors, tooltipStyle } from "./ChartTheme";
import type { MataPencaharian } from "@/lib/db/demografi";
import { useIsMobile } from "@/lib/useIsMobile";

export default function MataPencaharianChart({ data: rawData }: { data: MataPencaharian[] }) {
  const data = [...rawData].sort((a, b) => b.jumlah - a.jumlah);
  const isMobile = useIsMobile();

  return (
    <ResponsiveContainer width="100%" height={isMobile ? 640 : 520}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="4 4" stroke={chartColors.grid} horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 12, fill: chartColors.text }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="jenis"
          width={isMobile ? 108 : 170}
          tick={{ fontSize: isMobile ? 9.5 : 11, fill: chartColors.text }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(21,131,86,0.06)" }} />
        <Bar dataKey="jumlah" name="Jumlah" fill={chartColors.primary} radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
