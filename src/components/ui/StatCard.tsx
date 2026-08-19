import { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  delay = 0,
}: {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="group rounded-2xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-950/5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/10">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
          <Icon className="h-5.5 w-5.5" />
        </div>
        <p className="font-display mt-4 text-3xl font-semibold text-primary-950">
          <Counter to={value} suffix={suffix} />
        </p>
        <p className="mt-1 text-sm font-medium text-neutral-500">{label}</p>
      </div>
    </Reveal>
  );
}
