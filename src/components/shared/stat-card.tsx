import type { Stat } from "@/types";

export function StatCard({ value, label }: Stat) {
  return (
    <div className="flex h-20 w-24 flex-col items-center justify-center rounded-xl bg-primary-2 text-primary-1 md:h-24 md:w-28 lg:h-28 lg:w-32">
      <span className="text-2xl font-bold md:text-3xl lg:text-4xl">{value}</span>
      <span className="text-[10px] font-medium md:text-xs">{label}</span>
    </div>
  );
}
