import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

/**
 * Small, decorative pictures of each kind of software, used on the homepage
 * service tiles. They are drawn with plain shapes (no real data or brands) and
 * hidden from screen readers, since each tile has its own title.
 */

export type SceneKey = "website" | "mobile" | "saas" | "ai" | "business" | "store";

function Bar({ className }: { className: string }) {
  return <span className={`block rounded-full ${className}`} />;
}

function WebsiteScene() {
  return (
    <div className="h-full overflow-hidden rounded-xl bg-white shadow-[0_12px_30px_-18px_rgb(7_21_48/0.45)] ring-1 ring-steel-200">
      <div className="flex items-center gap-1.5 border-b border-steel-100 px-3 py-2">
        <span className="size-2 rounded-full bg-steel-300" />
        <span className="size-2 rounded-full bg-steel-300" />
        <span className="size-2 rounded-full bg-steel-300" />
        <span className="ml-2 h-2.5 flex-1 rounded-full bg-steel-100" />
      </div>
      <div className="grid grid-cols-[1.15fr_1fr] gap-3 p-3.5">
        <div className="space-y-2 pt-1">
          <Bar className="h-2.5 w-11/12 bg-steel-800" />
          <Bar className="h-2.5 w-3/5 bg-steel-800" />
          <Bar className="mt-3 h-1.5 w-full bg-steel-200" />
          <Bar className="h-1.5 w-4/5 bg-steel-200" />
          <span className="mt-3 block h-5 w-16 rounded-full bg-signal-600" />
        </div>
        <div className="rounded-lg bg-[linear-gradient(140deg,var(--color-signal-200),var(--color-signal-500))]" />
      </div>
    </div>
  );
}

function MobileScene() {
  return (
    <div className="flex h-full items-end justify-center gap-3">
      <div className="h-full w-[4.75rem] rounded-[1.25rem] bg-midnight-900 p-1 shadow-[0_16px_30px_-16px_rgb(7_21_48/0.6)]">
        <div className="flex h-full flex-col gap-1.5 overflow-hidden rounded-[1rem] bg-white p-1.5">
          <Bar className="mx-auto h-1.5 w-7 bg-steel-200" />
          <div className="space-y-1 rounded-lg bg-signal-600 p-2">
            <Bar className="h-1.5 w-1/2 bg-white/60" />
            <Bar className="h-2.5 w-3/4 bg-white" />
          </div>
          {["bg-signal-100", "bg-amber-100", "bg-signal-100"].map((tone, index) => (
            <div key={index} className="flex items-center gap-1.5 rounded-md bg-steel-50 p-1.5">
              <span className={`size-3.5 shrink-0 rounded ${tone}`} />
              <Bar className="h-1.5 flex-1 bg-steel-200" />
            </div>
          ))}
          <div className="mt-auto flex justify-around border-t border-steel-100 pt-1.5">
            <span className="size-2 rounded-full bg-signal-600" />
            <span className="size-2 rounded-full bg-steel-200" />
            <span className="size-2 rounded-full bg-steel-200" />
          </div>
        </div>
      </div>
      <div className="mb-2 h-[78%] w-[4.25rem] rounded-[1.1rem] bg-white p-1 shadow-[0_12px_26px_-16px_rgb(7_21_48/0.5)] ring-1 ring-steel-200">
        <div className="flex h-full flex-col gap-1.5 rounded-[0.8rem] bg-steel-50 p-1.5">
          <span className="h-8 rounded-md bg-[linear-gradient(140deg,var(--color-signal-200),var(--color-signal-400))]" />
          <Bar className="h-1.5 w-4/5 bg-steel-300" />
          <Bar className="h-1.5 w-3/5 bg-steel-200" />
          <span className="mt-auto h-3.5 rounded-full bg-midnight-900" />
        </div>
      </div>
    </div>
  );
}

function SaasScene() {
  return (
    <div className="grid h-full grid-cols-[2rem_1fr] overflow-hidden rounded-xl bg-white shadow-[0_12px_30px_-18px_rgb(7_21_48/0.45)] ring-1 ring-steel-200">
      <div className="flex flex-col items-center gap-2 bg-midnight-900 py-3">
        <span className="size-3.5 rounded bg-signal-500" />
        <span className="size-2.5 rounded bg-white/25" />
        <span className="size-2.5 rounded bg-white/25" />
        <span className="size-2.5 rounded bg-white/25" />
      </div>
      <div className="flex flex-col p-3">
        <div className="grid grid-cols-3 gap-2">
          {["w-3/4", "w-1/2", "w-2/3"].map((width, index) => (
            <div key={index} className="space-y-1.5 rounded-md bg-steel-50 p-1.5 ring-1 ring-inset ring-steel-100">
              <Bar className="h-1 w-1/2 bg-steel-300" />
              <Bar className={`h-2 ${width} bg-steel-800`} />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 64" className="mt-2 w-full flex-1" preserveAspectRatio="none">
          <defs>
            <linearGradient id="saas-scene-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-signal-500)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--color-signal-500)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 54 C 22 50 34 40 56 42 S 92 26 116 30 S 156 12 176 14 S 196 6 200 5 L 200 64 L 0 64 Z" fill="url(#saas-scene-fill)" />
          <path d="M0 54 C 22 50 34 40 56 42 S 92 26 116 30 S 156 12 176 14 S 196 6 200 5" fill="none" stroke="var(--color-signal-600)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

function AiScene() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-1">
      <div className="ml-auto w-[62%] space-y-1.5 rounded-2xl rounded-br-md bg-signal-600 px-3 py-2.5">
        <Bar className="h-1.5 w-full bg-white/80" />
        <Bar className="h-1.5 w-2/3 bg-white/80" />
      </div>
      <div className="flex items-end gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-midnight-900 text-white">
          <Icon name="bot" className="size-4" />
        </span>
        <div className="w-[70%] space-y-1.5 rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-[0_10px_24px_-16px_rgb(7_21_48/0.5)] ring-1 ring-steel-200">
          <Bar className="h-1.5 w-full bg-steel-300" />
          <Bar className="h-1.5 w-5/6 bg-steel-300" />
          <div className="flex items-center gap-1.5 pt-0.5">
            <span className="grid size-3.5 place-items-center rounded-full bg-emerald-100 text-emerald-700">
              <Icon name="check" className="size-2.5" strokeWidth={3} />
            </span>
            <Bar className="h-1.5 w-1/2 bg-emerald-200" />
          </div>
        </div>
      </div>
      <div className="ml-9 flex w-fit gap-1 rounded-full bg-white px-2.5 py-2 ring-1 ring-steel-200">
        <span className="size-1.5 rounded-full bg-steel-400" />
        <span className="size-1.5 rounded-full bg-steel-300" />
        <span className="size-1.5 rounded-full bg-steel-200" />
      </div>
    </div>
  );
}

function BusinessScene() {
  const columns = [
    { head: "bg-steel-400", cards: 3 },
    { head: "bg-amber-400", cards: 2 },
    { head: "bg-emerald-500", cards: 2 },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-2">
      {columns.map((column, index) => (
        <div key={index} className="space-y-1.5 rounded-lg bg-white/70 p-1.5 ring-1 ring-inset ring-steel-200">
          <div className="flex items-center gap-1 px-0.5">
            <span className={`size-1.5 rounded-full ${column.head}`} />
            <Bar className="h-1.5 w-1/2 bg-steel-300" />
          </div>
          {Array.from({ length: column.cards }, (_, card) => (
            <div key={card} className="space-y-1 rounded-md bg-white p-1.5 shadow-[0_6px_14px_-10px_rgb(7_21_48/0.5)] ring-1 ring-steel-200">
              <Bar className="h-1.5 w-11/12 bg-steel-700" />
              <Bar className="h-1 w-2/3 bg-steel-200" />
              <div className="flex justify-end">
                <span className="size-2.5 rounded-full bg-signal-200" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function StoreScene() {
  const products = [
    "bg-[linear-gradient(140deg,var(--color-amber-100),var(--color-amber-300))]",
    "bg-[linear-gradient(140deg,var(--color-signal-100),var(--color-signal-300))]",
    "bg-[linear-gradient(140deg,var(--color-steel-100),var(--color-steel-300))]",
  ];
  return (
    <div className="relative h-full">
      <div className="grid h-full grid-cols-3 items-end gap-2 pt-6">
        {products.map((tone, index) => (
          <div key={index} className="space-y-1.5 rounded-lg bg-white p-1.5 shadow-[0_10px_22px_-16px_rgb(7_21_48/0.5)] ring-1 ring-steel-200">
            <span className={`block aspect-square rounded-md ${tone}`} />
            <Bar className="h-1.5 w-4/5 bg-steel-300" />
            <div className="flex items-center justify-between">
              <Bar className="h-2 w-1/3 bg-steel-800" />
              <span className="grid size-4 place-items-center rounded-full bg-signal-600 text-white">
                <Icon name="plus" className="size-2.5" strokeWidth={3} />
              </span>
            </div>
          </div>
        ))}
      </div>
      <span className="absolute right-0 top-0 grid size-8 place-items-center rounded-full bg-midnight-900 text-white shadow-md">
        <Icon name="cart" className="size-4" />
        <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-amber-400 ring-2 ring-white" />
      </span>
    </div>
  );
}

const SCENES: Record<SceneKey, () => ReactNode> = {
  website: WebsiteScene,
  mobile: MobileScene,
  saas: SaasScene,
  ai: AiScene,
  business: BusinessScene,
  store: StoreScene,
};

export function MiniScene({ name }: { name: SceneKey }) {
  return (
    <div aria-hidden="true" className="h-full w-full select-none">
      {SCENES[name]()}
    </div>
  );
}
