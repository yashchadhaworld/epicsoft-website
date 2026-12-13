import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, initials } from "@/lib/utils";

/*
 * Building blocks for the coded product previews. They are illustrations:
 * every preview is aria-hidden and wrapped in a <figure> whose caption says
 * what it shows and that it is a concept interface.
 * Layouts respond to their own width via container queries (@container).
 */

export const CHART = {
  blue: "#2A5BFF",
  sky: "#9DB6FF",
  teal: "#13A586",
  amber: "#E39A2D",
  rose: "#E0525F",
  violet: "#7568EE",
  slate: "#A9B4C6",
};

export function AppWindow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container select-none rounded-[1.4rem] bg-white/80 p-1.5 shadow-frame ring-1 ring-steel-900/10",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[1.05rem] bg-[#F5F7FB] text-[12px] leading-tight text-steel-800 ring-1 ring-steel-900/[0.06]">
        {children}
      </div>
    </div>
  );
}

export interface ShellNavItem {
  label: string;
  icon: IconName;
  badge?: string;
}

export function AppShell({
  brand,
  brandColor = CHART.blue,
  nav,
  active,
  title,
  subtitle,
  actions,
  children,
}: {
  brand: string;
  brandColor?: string;
  nav: ShellNavItem[];
  active: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex">
      <aside className="hidden w-[11.5rem] shrink-0 flex-col border-r border-steel-200/70 bg-white px-2.5 py-3.5 @3xl:flex">
        <div className="mb-4 flex items-center gap-2 px-2">
          <span
            className="grid size-6 place-items-center rounded-[7px] text-[11px] font-bold text-white"
            style={{ background: brandColor }}
          >
            {brand[0]}
          </span>
          <span className="text-[13px] font-semibold text-steel-900">{brand}</span>
        </div>
        <div className="space-y-0.5">
          {nav.map((item) => (
            <div
              key={item.label}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-[7px]",
                item.label === active ? "bg-signal-50 font-medium text-signal-700" : "text-steel-500",
              )}
            >
              <Icon name={item.icon} className="size-[15px]" />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="rounded-full bg-signal-600 px-1.5 py-px text-[10px] font-semibold text-white">{item.badge}</span>
              ) : null}
            </div>
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 border-b border-steel-200/70 bg-white px-3.5 py-2.5 @lg:px-4">
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold text-steel-900">{title}</p>
            {subtitle ? <p className="mt-0.5 truncate text-[11px] text-steel-500">{subtitle}</p> : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden h-7 w-40 items-center gap-1.5 rounded-lg bg-steel-50 px-2 text-steel-400 ring-1 ring-inset ring-steel-200 @4xl:flex">
              <Icon name="search" className="size-3.5" />
              Search
            </div>
            {actions}
          </div>
        </div>
        <div className="space-y-3 p-3 @lg:p-3.5">{children}</div>
      </div>
    </div>
  );
}

export function ActionButton({ children, primary, icon }: { children: ReactNode; primary?: boolean; icon?: IconName }) {
  return (
    <span
      className={cn(
        "hidden h-7 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-medium @xl:inline-flex",
        primary ? "bg-signal-600 text-white" : "bg-white text-steel-700 ring-1 ring-inset ring-steel-200",
      )}
    >
      {icon ? <Icon name={icon} className="size-3.5" /> : null}
      {children}
    </span>
  );
}

export function Panel({
  title,
  aside,
  children,
  className,
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl bg-white p-3 ring-1 ring-steel-200/80", className)}>
      {title ? (
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[12.5px] font-semibold text-steel-900">{title}</p>
          {aside ? <div className="text-[11px] text-steel-500">{aside}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function MiniBars({ values, color = CHART.blue }: { values: number[]; color?: string }) {
  const max = Math.max(...values);
  return (
    <div className="flex h-7 items-end gap-[3px]">
      {values.map((value, index) => (
        <span
          key={index}
          className="w-[5px] rounded-[2px]"
          style={{
            height: `${Math.max(12, (value / max) * 100)}%`,
            background: index === values.length - 1 ? color : "#DCE3EE",
          }}
        />
      ))}
    </div>
  );
}

export function Kpi({
  label,
  value,
  delta,
  trend = "up",
  good = true,
  bars,
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  good?: boolean;
  bars?: number[];
  icon?: IconName;
}) {
  return (
    <div className="rounded-xl bg-white p-3 ring-1 ring-steel-200/80">
      <div className="flex items-center gap-1.5 text-[11.5px] text-steel-500">
        {icon ? <Icon name={icon} className="size-3.5 text-steel-400" /> : null}
        {label}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <div>
          <p className="text-[19px] font-semibold tracking-tight text-steel-900 tabular-nums @2xl:text-[21px]">{value}</p>
          {delta ? (
            <p className={cn("mt-1 text-[11px] font-medium tabular-nums", good ? "text-[#0F8A6E]" : "text-[#C9404D]")}>
              {trend === "up" ? "↑" : "↓"} {delta} <span className="font-normal text-steel-400">vs last period</span>
            </p>
          ) : null}
        </div>
        {bars ? <MiniBars values={bars} color={good ? CHART.teal : CHART.rose} /> : null}
      </div>
    </div>
  );
}

/** Line/area chart. Values are drawn in a 100×40 box stretched to fit; labels are HTML so text stays crisp. */
export function AreaChart({
  values,
  compare,
  labels,
  yLabels,
  height = 150,
  color = CHART.blue,
  compareColor = CHART.teal,
  tooltip,
}: {
  values: number[];
  compare?: number[];
  labels: string[];
  yLabels?: string[];
  height?: number;
  color?: string;
  compareColor?: string;
  tooltip?: { index: number; text: string };
}) {
  const all = [...values, ...(compare ?? [])];
  const max = Math.max(...all) * 1.08;
  const min = Math.min(...all) * 0.85;
  const point = (v: number, i: number, n: number) => {
    const x = n === 1 ? 50 : (i / (n - 1)) * 100;
    const y = 40 - ((v - min) / (max - min)) * 38 - 1;
    return [x, y] as const;
  };
  const line = (series: number[]) => series.map((v, i) => point(v, i, series.length).join(",")).join(" ");
  const area = (series: number[]) => `M0,40 L${line(series).replace(/ /g, " L")} L100,40 Z`;
  const tip = tooltip ? point(values[tooltip.index], tooltip.index, values.length) : null;

  return (
    <div className="flex gap-2">
      {yLabels ? (
        <div className="flex flex-col justify-between py-0.5 text-right text-[10px] text-steel-400 tabular-nums" style={{ height }}>
          {yLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height }}>
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="block border-t border-dashed border-steel-200" />
            ))}
          </div>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            {compare ? (
              <>
                <path d={area(compare)} fill={compareColor} fillOpacity={0.14} />
                <polyline
                  points={line(compare)}
                  fill="none"
                  stroke={compareColor}
                  strokeWidth={1.6}
                  vectorEffect="non-scaling-stroke"
                />
              </>
            ) : null}
            <path d={area(values)} fill={color} fillOpacity={compare ? 0.1 : 0.13} />
            <polyline
              points={line(values)}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {tip && tooltip ? (
            <>
              <span
                className="absolute h-full border-l border-dashed border-steel-400"
                style={{ left: `${tip[0]}%`, top: 0 }}
              />
              <span
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                style={{ left: `${tip[0]}%`, top: `${(tip[1] / 40) * 100}%`, background: color }}
              />
              <span
                className="absolute -translate-x-1/2 whitespace-nowrap rounded-md bg-steel-900 px-2 py-1 text-[10.5px] font-medium text-white shadow-lg"
                style={{ left: `${Math.min(80, Math.max(20, tip[0]))}%`, top: `calc(${(tip[1] / 40) * 100}% - 34px)` }}
              >
                {tooltip.text}
              </span>
            </>
          ) : null}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-steel-400">
          {labels.map((label, i) => (
            <span key={`${label}-${i}`}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Vertical bars; the highlighted bar is solid, the rest hatched. */
export function BarChart({
  values,
  labels,
  highlight,
  height = 130,
  color = CHART.blue,
  showValues = true,
}: {
  values: number[];
  labels: string[];
  highlight?: number;
  height?: number;
  color?: string;
  showValues?: boolean;
}) {
  const max = Math.max(...values) * 1.1;
  return (
    <div>
      <div className="flex items-end gap-2" style={{ height }}>
        {values.map((value, index) => (
          <div key={index} className="flex h-full flex-1 flex-col justify-end">
            {showValues ? (
              <span
                className={cn(
                  "mb-1 text-center text-[10.5px] font-medium tabular-nums",
                  index === highlight ? "text-signal-700" : "text-steel-500",
                )}
              >
                {value}
              </span>
            ) : null}
            <span
              className={cn("block rounded-t-[5px]", index === highlight ? "" : "bg-hatched bg-steel-100 ring-1 ring-inset ring-steel-200")}
              style={{ height: `${(value / max) * 100}%`, background: index === highlight ? color : undefined }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2 text-[10px] text-steel-500">
        {labels.map((label) => (
          <span key={label} className="flex-1 truncate text-center">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HBars({
  rows,
  color = CHART.blue,
  format = (v: number) => String(v),
}: {
  rows: { label: string; value: number }[];
  color?: string;
  format?: (value: number) => string;
}) {
  const max = Math.max(...rows.map((row) => row.value));
  return (
    <div className="space-y-2">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="mb-1 flex justify-between text-[11px]">
            <span className="text-steel-600">{row.label}</span>
            <span className="font-medium text-steel-900 tabular-nums">{format(row.value)}</span>
          </div>
          <div className="h-1.5 rounded-full bg-steel-100">
            <div className="h-full rounded-full" style={{ width: `${(row.value / max) * 100}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Donut({ value, color = CHART.blue, label }: { value: number; color?: string; label: string }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-[86px] shrink-0">
      <svg viewBox="0 0 40 40" className="size-full -rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" stroke="#E6EBF2" strokeWidth="5" />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-[15px] font-semibold text-steel-900 tabular-nums">{value}%</p>
          <p className="text-[9.5px] text-steel-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

const PILL_TONES = {
  green: "bg-[#E6F6F0] text-[#0B7A5F]",
  amber: "bg-[#FDF3E2] text-[#9A5B07]",
  red: "bg-[#FCEAEC] text-[#B4313E]",
  blue: "bg-signal-50 text-signal-700",
  gray: "bg-steel-100 text-steel-600",
  violet: "bg-[#EFEDFD] text-[#5A4BD1]",
} as const;

export type PillTone = keyof typeof PILL_TONES;

export function Pill({ tone = "gray", children }: { tone?: PillTone; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-[3px] text-[10.5px] font-medium", PILL_TONES[tone])}>
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

const AVATAR_COLORS = ["#2A5BFF", "#13A586", "#E39A2D", "#7568EE", "#E0525F", "#0E7490"];

export function Avatar({ name, size = 22 }: { name: string; size?: number }) {
  const color = AVATAR_COLORS[name.length % AVATAR_COLORS.length];
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-full text-[9.5px] font-semibold text-white"
      style={{ width: size, height: size, background: color }}
    >
      {initials(name)}
    </span>
  );
}

export function Progress({ value, color = CHART.blue }: { value: number; color?: string }) {
  return (
    <div className="h-1.5 rounded-full bg-steel-100">
      <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

/**
 * Simple data table. `hideBelow` hides a column when the preview is narrow
 * so small tiles stay legible.
 */
export function DataTable({
  columns,
  rows,
}: {
  columns: { label: string; align?: "right"; hideBelow?: "xl" | "2xl" | "3xl" }[];
  rows: ReactNode[][];
}) {
  const hide = (bp?: "xl" | "2xl" | "3xl") =>
    bp === "xl" ? "hidden @xl:table-cell" : bp === "2xl" ? "hidden @2xl:table-cell" : bp === "3xl" ? "hidden @3xl:table-cell" : "";
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="text-[10.5px] text-steel-500">
          {columns.map((column) => (
            <th
              key={column.label}
              className={cn(
                "border-b border-steel-200 bg-steel-50/70 px-2 py-1.5 font-medium first:rounded-l-md last:rounded-r-md",
                column.align === "right" && "text-right",
                hide(column.hideBelow),
              )}
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r} className="text-[11.5px]">
            {row.map((cell, c) => (
              <td
                key={c}
                className={cn(
                  "border-b border-steel-100 px-2 py-[7px] text-steel-700",
                  columns[c]?.align === "right" && "text-right tabular-nums",
                  hide(columns[c]?.hideBelow),
                )}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Phone frame for mobile app previews. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("select-none rounded-[2.4rem] bg-midnight-900 p-[7px] shadow-frame ring-1 ring-white/10", className)}>
      <div className="relative overflow-hidden rounded-[1.95rem] bg-[#F5F7FB] text-[11.5px] leading-tight text-steel-800">
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-midnight-900" />
        {children}
      </div>
    </div>
  );
}
