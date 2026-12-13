import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import {
  ActionButton,
  AppShell,
  AppWindow,
  AreaChart,
  Avatar,
  BarChart,
  CHART,
  DataTable,
  Donut,
  HBars,
  Kpi,
  Panel,
  PhoneFrame,
  Pill,
  Progress,
} from "./kit";

type PreviewProps = { className?: string };

function Legend({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="size-2 rounded-full" style={{ background: color }} />
      {children}
    </span>
  );
}

/* 1 ── AI-powered CRM ──────────────────────────────────────────────────── */
export function CrmPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="CRM"
        nav={[
          { label: "Dashboard", icon: "grid" },
          { label: "Pipeline", icon: "layers" },
          { label: "Leads", icon: "target", badge: "12" },
          { label: "Accounts", icon: "building" },
          { label: "Inbox", icon: "inbox", badge: "4" },
          { label: "Reports", icon: "bar-chart" },
          { label: "Automations", icon: "workflow" },
        ]}
        active="Dashboard"
        title="Pipeline overview"
        subtitle="Quarter to date, all teams"
        actions={
          <>
            <ActionButton icon="cpu" primary>
              Ask AI
            </ActionButton>
            <ActionButton icon="download">Export</ActionButton>
            <Avatar name="Maya Collins" size={26} />
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Pipeline value" value="$482.6k" delta="8.2%" bars={[4, 6, 5, 7, 6, 8, 9]} />
          <Kpi label="Deals won" value="37" delta="5 deals" bars={[3, 4, 4, 5, 4, 6, 7]} />
          <Kpi label="Win rate" value="31%" delta="2.1%" trend="down" good={false} bars={[7, 6, 7, 5, 6, 5, 4]} />
          <Kpi label="Avg. sales cycle" value="24 days" delta="3 days" trend="down" bars={[9, 8, 8, 7, 7, 6, 5]} />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
          <Panel
            title="Revenue vs target"
            aside={
              <span className="flex items-center gap-3">
                <Legend color={CHART.blue}>Actual</Legend>
                <Legend color={CHART.teal}>Target</Legend>
              </span>
            }
          >
            <AreaChart
              values={[18, 22, 21, 27, 25, 31, 29, 36, 41.2, 38, 44, 47]}
              compare={[20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42]}
              labels={["W1", "W3", "W5", "W7", "W9", "W11"]}
              yLabels={["$50k", "$35k", "$20k", "$5k"]}
              height={140}
              tooltip={{ index: 8, text: "Week 9: $41.2k" }}
            />
          </Panel>
          <Panel title="Deals by stage" aside="This quarter" className="hidden @xl:block">
            <BarChart values={[42, 28, 19, 11, 8]} labels={["Lead", "Qualified", "Proposal", "Negotiation", "Won"]} highlight={0} height={142} />
          </Panel>
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1fr_1.45fr]">
          <Panel title="AI suggestions" aside="Updated 5 min ago">
            <ul className="space-y-2">
              {[
                ["Follow up with Harbor Dental", "Proposal opened 3 times since Monday. Draft reply is ready."],
                ["Kite Freight has gone quiet", "No reply in 9 days. Suggest a short check-in call."],
                ["Expansion: Mesa Legal", "48 of 50 seats in use. Offer the next plan."],
              ].map(([title, detail]) => (
                <li key={title} className="flex gap-2.5 rounded-lg bg-signal-50/70 p-2">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-white text-signal-600 ring-1 ring-signal-100">
                    <Icon name="cpu" className="size-3" />
                  </span>
                  <div>
                    <p className="font-medium text-steel-900">{title}</p>
                    <p className="mt-0.5 text-[11px] text-steel-500">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Top open deals" aside="Sorted by value" className="hidden @2xl:block">
            <DataTable
              columns={[
                { label: "Account" },
                { label: "Stage" },
                { label: "Owner", hideBelow: "3xl" },
                { label: "Value", align: "right" },
                { label: "Close", hideBelow: "xl" },
              ]}
              rows={[
                ["Kite Freight", <Pill key="s" tone="amber">Negotiation</Pill>, "Arjun P.", "$72,500", "Dec 22"],
                ["Harbor Dental", <Pill key="s" tone="blue">Proposal</Pill>, "Maya C.", "$48,000", "Dec 18"],
                ["Orbit Foods", <Pill key="s" tone="green">Won</Pill>, "Sam K.", "$36,200", "Dec 2"],
                ["Mesa Legal", <Pill key="s" tone="violet">Qualified</Pill>, "Lena R.", "$18,900", "Jan 9"],
              ]}
            />
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* 2 ── Logistics management dashboard ─────────────────────────────────── */
function RouteMap() {
  const nodes = [
    { x: 318, y: 38, label: "Albany" },
    { x: 300, y: 92, label: "Newark" },
    { x: 268, y: 124, label: "Philadelphia" },
    { x: 226, y: 152, label: "Baltimore" },
    { x: 132, y: 110, label: "Pittsburgh" },
    { x: 48, y: 128, label: "Columbus" },
  ];
  return (
    <svg viewBox="0 0 380 180" className="h-auto w-full">
      <defs>
        <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#E3E9F2" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="380" height="180" rx="10" fill="#F7F9FC" />
      <rect width="380" height="180" rx="10" fill="url(#map-grid)" />
      <g fill="none" strokeLinecap="round">
        <path d="M318 38 C 312 60, 306 74, 300 92" stroke={CHART.sky} strokeWidth="3" />
        <path d="M300 92 C 290 104, 280 114, 268 124" stroke={CHART.blue} strokeWidth="3" />
        <path d="M268 124 C 252 136, 240 144, 226 152" stroke={CHART.blue} strokeWidth="3" />
        <path d="M132 110 C 180 96, 230 104, 268 124" stroke={CHART.amber} strokeWidth="3" strokeDasharray="6 5" />
        <path d="M48 128 C 80 116, 104 112, 132 110" stroke={CHART.sky} strokeWidth="3" />
      </g>
      {nodes.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="5" fill="#fff" stroke={CHART.blue} strokeWidth="2" />
          <text x={node.x + 9} y={node.y + 4} fontSize="10" fill="#4F5D75" fontFamily="inherit">
            {node.label}
          </text>
        </g>
      ))}
      <circle cx="284" cy="108" r="7" fill={CHART.blue} fillOpacity="0.18" />
      <circle cx="284" cy="108" r="3.5" fill={CHART.blue} />
      <circle cx="200" cy="104" r="7" fill={CHART.amber} fillOpacity="0.2" />
      <circle cx="200" cy="104" r="3.5" fill={CHART.amber} />
      <circle cx="90" cy="117" r="3.5" fill={CHART.blue} />
    </svg>
  );
}

export function LogisticsPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Logistics"
        brandColor="#0E7490"
        nav={[
          { label: "Overview", icon: "grid" },
          { label: "Shipments", icon: "truck" },
          { label: "Dispatch", icon: "map-pin" },
          { label: "Warehouses", icon: "boxes" },
          { label: "Carriers", icon: "users" },
          { label: "Exceptions", icon: "alert", badge: "23" },
        ]}
        active="Shipments"
        title="Shipments"
        subtitle="Live network view, Northeast region"
        actions={
          <>
            <ActionButton icon="download">Export</ActionButton>
            <ActionButton primary icon="plus">
              New shipment
            </ActionButton>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="In transit" value="1,284" delta="6.1%" bars={[5, 6, 6, 7, 7, 8, 9]} />
          <Kpi label="On-time delivery" value="94.6%" delta="1.2 pts" bars={[6, 7, 6, 7, 8, 8, 9]} />
          <Kpi label="Open exceptions" value="23" delta="4" trend="down" bars={[9, 8, 8, 6, 7, 5, 4]} />
          <Kpi label="Avg. transit time" value="2.8 days" delta="0.3 days" trend="down" bars={[8, 8, 7, 7, 6, 6, 5]} />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.2fr_1fr]">
          <Panel title="Network" aside={<span className="flex gap-3"><Legend color={CHART.blue}>On time</Legend><Legend color={CHART.amber}>Delayed</Legend></span>} className="hidden @xl:block">
            <RouteMap />
          </Panel>
          <Panel title="Carrier on-time rate" aside="Last 30 days">
            <HBars
              rows={[
                { label: "Linehaul East", value: 97 },
                { label: "Metro Courier", value: 95 },
                { label: "Keystone Freight", value: 91 },
                { label: "Lakeside Carriers", value: 88 },
              ]}
              color={CHART.teal}
              format={(v) => `${v}%`}
            />
          </Panel>
        </div>
        <Panel title="Active shipments" aside="Showing 4 of 1,284">
          <DataTable
            columns={[
              { label: "Shipment" },
              { label: "Route" },
              { label: "Carrier", hideBelow: "3xl" },
              { label: "ETA", hideBelow: "xl" },
              { label: "Status" },
            ]}
            rows={[
              ["SHP-20481", "Newark → Baltimore", "Linehaul East", "Today, 4:30 PM", <Pill key="s" tone="green">On time</Pill>],
              ["SHP-20477", "Pittsburgh → Philadelphia", "Keystone Freight", "Today, 6:10 PM", <Pill key="s" tone="amber">Delayed 45 min</Pill>],
              ["SHP-20469", "Albany → Newark", "Metro Courier", "Tomorrow, 9:00 AM", <Pill key="s" tone="blue">At hub</Pill>],
              ["SHP-20455", "Columbus → Pittsburgh", "Lakeside Carriers", "Delivered", <Pill key="s" tone="gray">Delivered</Pill>],
            ]}
          />
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 3 ── HR and payroll ─────────────────────────────────────────────────── */
export function HrPayrollPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="People"
        brandColor={CHART.violet}
        nav={[
          { label: "Home", icon: "grid" },
          { label: "Employees", icon: "users" },
          { label: "Payroll", icon: "credit-card" },
          { label: "Time off", icon: "calendar", badge: "5" },
          { label: "Hiring", icon: "target" },
          { label: "Documents", icon: "file-text" },
        ]}
        active="Payroll"
        title="Payroll"
        subtitle="December cycle"
        actions={<ActionButton primary icon="check">Review and approve</ActionButton>}
      >
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11.5px] text-steel-500">Next payroll run</p>
              <p className="mt-1 text-[19px] font-semibold tracking-tight text-steel-900">Pay date: Dec 29</p>
            </div>
            <Pill tone="amber">Awaiting approval</Pill>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 @2xl:grid-cols-4">
            {[
              ["Employees", "146"],
              ["Gross pay", "$284,120"],
              ["Taxes and deductions", "$61,870"],
              ["Net pay", "$222,250"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg bg-steel-50 p-2.5">
                <p className="text-[10.5px] text-steel-500">{label}</p>
                <p className="mt-1 text-[14px] font-semibold text-steel-900 tabular-nums">{value}</p>
              </div>
            ))}
          </div>
        </Panel>
        <div className="grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
          <Panel title="Employees" aside="146 active">
            <DataTable
              columns={[
                { label: "Name" },
                { label: "Department", hideBelow: "xl" },
                { label: "Location", hideBelow: "3xl" },
                { label: "Status" },
                { label: "Net pay", align: "right", hideBelow: "2xl" },
              ]}
              rows={[
                [<span key="n" className="flex items-center gap-2"><Avatar name="Priya Nair" />Priya Nair</span>, "Engineering", "Remote", <Pill key="s" tone="green">Active</Pill>, "$4,820"],
                [<span key="n" className="flex items-center gap-2"><Avatar name="Daniel Ortiz" />Daniel Ortiz</span>, "Operations", "Trenton", <Pill key="s" tone="blue">Onboarding</Pill>, "$3,410"],
                [<span key="n" className="flex items-center gap-2"><Avatar name="Grace Kim" />Grace Kim</span>, "Finance", "Newark", <Pill key="s" tone="amber">On leave</Pill>, "$4,150"],
                [<span key="n" className="flex items-center gap-2"><Avatar name="Omar Haddad" />Omar Haddad</span>, "Sales", "Remote", <Pill key="s" tone="green">Active</Pill>, "$3,980"],
              ]}
            />
          </Panel>
          <Panel title="Headcount by team" className="hidden @xl:block">
            <HBars
              rows={[
                { label: "Engineering", value: 48 },
                { label: "Operations", value: 31 },
                { label: "Sales", value: 24 },
                { label: "Support", value: 19 },
                { label: "Finance", value: 12 },
              ]}
              color={CHART.violet}
            />
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* 4 ── Real estate management ─────────────────────────────────────────── */
export function RealEstatePreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Properties"
        brandColor={CHART.teal}
        nav={[
          { label: "Portfolio", icon: "grid" },
          { label: "Buildings", icon: "building" },
          { label: "Tenants", icon: "users" },
          { label: "Leases", icon: "file-text" },
          { label: "Rent", icon: "credit-card" },
          { label: "Work orders", icon: "life-buoy", badge: "18" },
        ]}
        active="Portfolio"
        title="Portfolio"
        subtitle="All buildings, December"
        actions={<ActionButton primary icon="plus">Add listing</ActionButton>}
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Units" value="412" delta="12 new" bars={[5, 5, 6, 6, 6, 7, 7]} />
          <Kpi label="Occupancy" value="96.1%" delta="0.8 pts" bars={[7, 7, 8, 8, 8, 9, 9]} />
          <Kpi label="Rent collected" value="$568k" delta="of $618k due" trend="up" bars={[6, 7, 7, 8, 7, 8, 8]} />
          <Kpi label="Open work orders" value="18" delta="5" trend="down" bars={[9, 9, 8, 7, 7, 6, 5]} />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1fr_1.2fr]">
          <Panel title="Rent collected on time" aside="Last 6 months">
            <BarChart values={[94, 95, 93, 96, 97, 92]} labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]} highlight={4} height={118} color={CHART.teal} />
          </Panel>
          <Panel title="Buildings" aside="Occupancy" className="hidden @xl:block">
            <ul className="space-y-2.5">
              {[
                ["Riverside Lofts", "84 units", 98],
                ["Maple Court", "126 units", 97],
                ["Station Square", "112 units", 95],
                ["Hillview Terrace", "90 units", 93],
              ].map(([name, units, occupancy]) => (
                <li key={String(name)} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
                  <span className="font-medium text-steel-900">{name}</span>
                  <span className="text-[11px] text-steel-500 tabular-nums">
                    {units}, {occupancy}%
                  </span>
                  <div className="col-span-2">
                    <Progress value={Number(occupancy)} color={CHART.teal} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <Panel title="Work orders" aside="18 open">
          <DataTable
            columns={[
              { label: "Order" },
              { label: "Unit" },
              { label: "Issue", hideBelow: "xl" },
              { label: "Vendor", hideBelow: "3xl" },
              { label: "Priority" },
            ]}
            rows={[
              ["WO-1182", "4B, Riverside Lofts", "Heating not working", "Northside HVAC", <Pill key="p" tone="red">Urgent</Pill>],
              ["WO-1179", "12A, Maple Court", "Leaking kitchen tap", "In-house team", <Pill key="p" tone="amber">This week</Pill>],
              ["WO-1174", "Lobby, Station Square", "Door entry panel", "SecureEntry", <Pill key="p" tone="gray">Scheduled</Pill>],
            ]}
          />
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 5 ── eCommerce analytics ────────────────────────────────────────────── */
export function EcommercePreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Commerce"
        brandColor={CHART.amber}
        nav={[
          { label: "Analytics", icon: "bar-chart" },
          { label: "Orders", icon: "bag" },
          { label: "Products", icon: "boxes" },
          { label: "Customers", icon: "users" },
          { label: "Marketing", icon: "megaphone" },
          { label: "Settings", icon: "sliders" },
        ]}
        active="Analytics"
        title="Sales analytics"
        subtitle="Last 30 days"
        actions={<ActionButton icon="download">Export</ActionButton>}
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Revenue" value="$128.4k" delta="12.4%" bars={[5, 6, 5, 7, 7, 8, 9]} />
          <Kpi label="Orders" value="2,946" delta="8.1%" bars={[6, 6, 7, 6, 7, 8, 8]} />
          <Kpi label="Conversion rate" value="3.2%" delta="0.3 pts" bars={[5, 5, 6, 6, 6, 7, 7]} />
          <Kpi label="Avg. order value" value="$43.58" delta="3.9%" bars={[6, 7, 6, 7, 7, 7, 8]} />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
          <Panel
            title="Revenue by channel"
            aside={
              <span className="flex gap-3">
                <Legend color={CHART.blue}>Online store</Legend>
                <Legend color={CHART.amber}>Marketplaces</Legend>
              </span>
            }
          >
            <AreaChart
              values={[2.8, 3.1, 3.4, 3.2, 3.9, 4.4, 4.1, 4.8, 5.2, 4.9, 5.6, 6.1]}
              compare={[1.2, 1.4, 1.3, 1.7, 1.6, 1.9, 2.1, 2.0, 2.4, 2.6, 2.5, 2.9]}
              compareColor={CHART.amber}
              labels={["Nov 9", "Nov 14", "Nov 19", "Nov 24", "Nov 29", "Dec 4"]}
              yLabels={["$6k", "$4k", "$2k", "$0"]}
              height={136}
              tooltip={{ index: 11, text: "Dec 7: $6.1k" }}
            />
          </Panel>
          <Panel title="Checkout funnel" className="hidden @xl:block">
            <HBars
              rows={[
                { label: "Sessions", value: 92140 },
                { label: "Product views", value: 41380 },
                { label: "Added to cart", value: 8960 },
                { label: "Checkout started", value: 4210 },
                { label: "Purchased", value: 2946 },
              ]}
              format={(v) => v.toLocaleString("en-US")}
            />
          </Panel>
        </div>
        <Panel title="Top products">
          <DataTable
            columns={[{ label: "Product" }, { label: "Units", align: "right" }, { label: "Revenue", align: "right" }, { label: "Stock", hideBelow: "xl" }]}
            rows={[
              ["Ceramic pour-over set", "412", "$16,068", <Pill key="s" tone="green">In stock</Pill>],
              ["Linen apron, charcoal", "388", "$11,252", <Pill key="s" tone="amber">Low stock</Pill>],
              ["Cast-iron skillet 10\"", "263", "$13,150", <Pill key="s" tone="green">In stock</Pill>],
            ]}
          />
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 6 ── AI customer support ────────────────────────────────────────────── */
export function SupportPreview({ className }: PreviewProps) {
  const tickets = [
    { name: "Daniel Reyes", subject: "Order arrived damaged", time: "2m", tone: "red" as const, priority: "High", active: true },
    { name: "Aisha Khan", subject: "Change billing address", time: "14m", tone: "gray" as const, priority: "Normal" },
    { name: "Tom Becker", subject: "Bulk order discount?", time: "31m", tone: "blue" as const, priority: "Sales" },
    { name: "Mei Lin", subject: "Reset two-factor login", time: "1h", tone: "amber" as const, priority: "Medium" },
  ];
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Support"
        brandColor="#0E7490"
        nav={[
          { label: "Inbox", icon: "inbox", badge: "64" },
          { label: "Assigned to me", icon: "user" },
          { label: "Knowledge base", icon: "book-open" },
          { label: "AI settings", icon: "cpu" },
          { label: "Reports", icon: "bar-chart" },
        ]}
        active="Inbox"
        title="Inbox"
        subtitle="64 open conversations"
        actions={<Avatar name="Ruth Adams" size={26} />}
      >
        <div className="grid grid-cols-3 gap-2.5">
          <Kpi label="First response" value="6 min" delta="2 min" trend="down" />
          <Kpi label="Resolved by AI" value="41%" delta="5 pts" />
          <Kpi label="Reopened" value="2.1%" delta="0.4 pts" trend="down" />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[0.9fr_1.4fr]">
          <Panel title="Conversations" className="hidden @3xl:block">
            <ul className="-mx-1 space-y-1">
              {tickets.map((ticket) => (
                <li
                  key={ticket.name}
                  className={`flex items-start gap-2.5 rounded-lg p-2 ${ticket.active ? "bg-signal-50 ring-1 ring-signal-100" : ""}`}
                >
                  <Avatar name={ticket.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate font-medium text-steel-900">{ticket.name}</p>
                      <span className="text-[10.5px] text-steel-400">{ticket.time}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-steel-500">{ticket.subject}</p>
                    <div className="mt-1.5">
                      <Pill tone={ticket.tone}>{ticket.priority}</Pill>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Daniel Reyes" aside="Order #48213">
            <div className="space-y-3">
              <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-steel-100 px-3 py-2 text-steel-800">
                Hi, my order #48213 arrived with a cracked lid. Can I get a replacement before Friday?
              </div>
              <div className="rounded-xl bg-signal-50/80 p-3 ring-1 ring-signal-100">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-signal-700">
                    <Icon name="cpu" className="size-3.5" /> Suggested reply
                  </p>
                  <Pill tone="green">High confidence</Pill>
                </div>
                <p className="mt-2 text-steel-800">
                  Sorry about that, Daniel. I&apos;ve sent a free replacement for order #48213 by express shipping. It
                  should arrive on Thursday, and you don&apos;t need to return the damaged item.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10.5px] text-steel-500">
                  <span className="rounded-md bg-white px-1.5 py-0.5 ring-1 ring-steel-200">Returns policy, section 2</span>
                  <span className="rounded-md bg-white px-1.5 py-0.5 ring-1 ring-steel-200">Order #48213</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-lg bg-signal-600 px-3 py-1.5 text-[11px] font-medium text-white">Send</span>
                  <span className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-medium text-steel-700 ring-1 ring-steel-200">Edit</span>
                  <span className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-medium text-steel-700 ring-1 ring-steel-200">Hand to a person</span>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* 7 ── Healthcare appointment management ──────────────────────────────── */
export function HealthcarePreview({ className }: PreviewProps) {
  const days = ["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12"];
  const times = ["8:00", "9:00", "10:00", "11:00", "12:00"];
  const appointments = [
    { day: 0, start: 1, span: 2, label: "Dr. Shah", type: "Follow-up", color: "#2A5BFF" },
    { day: 0, start: 4, span: 3, label: "Hygiene", type: "Cleaning", color: "#13A586" },
    { day: 1, start: 2, span: 2, label: "Dr. Ruiz", type: "New patient", color: "#7568EE" },
    { day: 1, start: 6, span: 2, label: "Dr. Shah", type: "Consult", color: "#2A5BFF" },
    { day: 2, start: 1, span: 3, label: "Dr. Ruiz", type: "Procedure", color: "#7568EE" },
    { day: 2, start: 7, span: 2, label: "Hygiene", type: "Cleaning", color: "#13A586" },
    { day: 3, start: 3, span: 2, label: "Dr. Shah", type: "Follow-up", color: "#2A5BFF" },
    { day: 3, start: 6, span: 3, label: "Telehealth", type: "Video visit", color: "#E39A2D" },
    { day: 4, start: 2, span: 2, label: "Hygiene", type: "Cleaning", color: "#13A586" },
    { day: 4, start: 5, span: 2, label: "Dr. Ruiz", type: "Review", color: "#7568EE" },
  ];
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Clinic"
        brandColor={CHART.teal}
        nav={[
          { label: "Schedule", icon: "calendar" },
          { label: "Patients", icon: "users" },
          { label: "Check-in", icon: "check-circle", badge: "6" },
          { label: "Reminders", icon: "mail" },
          { label: "Billing", icon: "credit-card" },
        ]}
        active="Schedule"
        title="Appointments"
        subtitle="Week of December 8"
        actions={<ActionButton primary icon="plus">Book appointment</ActionButton>}
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Today's appointments" value="42" delta="6" />
          <Kpi label="Checked in" value="18" delta="on schedule" />
          <Kpi label="Reminders sent" value="128" delta="SMS and email" />
          <Kpi label="No-show rate" value="4.2%" delta="1.6 pts" trend="down" />
        </div>
        <Panel title="This week" aside={<span className="flex gap-3"><Legend color="#2A5BFF">Dr. Shah</Legend><Legend color="#7568EE">Dr. Ruiz</Legend><Legend color="#13A586">Hygiene</Legend></span>}>
          <div className="grid grid-cols-[2.25rem_repeat(5,minmax(0,1fr))] gap-x-1.5">
            <span />
            {days.map((day) => (
              <span key={day} className="pb-1.5 text-center text-[10.5px] font-medium text-steel-500">
                {day}
              </span>
            ))}
            <div className="grid grid-rows-[repeat(10,1.35rem)] text-[10px] text-steel-400">
              {times.map((time) => (
                <span key={time} className="row-span-2">
                  {time}
                </span>
              ))}
            </div>
            {days.map((day, d) => (
              <div key={day} className="grid grid-rows-[repeat(10,1.35rem)] gap-y-0.5 rounded-md bg-steel-50/80 p-0.5">
                {appointments
                  .filter((a) => a.day === d)
                  .map((a) => (
                    <div
                      key={`${a.day}-${a.start}`}
                      className="overflow-hidden rounded-[5px] border-l-[3px] bg-white px-1.5 py-1 shadow-[0_1px_2px_rgb(11_26_51/0.08)]"
                      style={{ gridRow: `${a.start} / span ${a.span}`, borderColor: a.color }}
                    >
                      <p className="truncate text-[10px] font-semibold text-steel-900">{a.label}</p>
                      <p className="truncate text-[9.5px] text-steel-500">{a.type}</p>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 8 ── Enterprise inventory management ────────────────────────────────── */
export function InventoryPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Inventory"
        brandColor="#334155"
        nav={[
          { label: "Stock", icon: "boxes" },
          { label: "Purchase orders", icon: "file-text", badge: "14" },
          { label: "Transfers", icon: "truck" },
          { label: "Locations", icon: "map-pin" },
          { label: "Suppliers", icon: "handshake" },
          { label: "Reports", icon: "bar-chart" },
        ]}
        active="Stock"
        title="Stock levels"
        subtitle="All warehouses"
        actions={
          <>
            <ActionButton icon="download">Export</ActionButton>
            <ActionButton primary icon="plus">
              Create PO
            </ActionButton>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Active SKUs" value="8,420" delta="96 added" />
          <Kpi label="Stock value" value="$1.92M" delta="2.4%" />
          <Kpi label="Below reorder point" value="37" delta="9" trend="up" good={false} />
          <Kpi label="Inbound POs" value="14" delta="$212k" />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
          <Panel title="Reorder alerts" aside="Suggested quantities">
            <DataTable
              columns={[
                { label: "SKU" },
                { label: "Item", hideBelow: "xl" },
                { label: "On hand", align: "right" },
                { label: "Reorder at", align: "right", hideBelow: "2xl" },
                { label: "Status" },
              ]}
              rows={[
                ["PK-2210", "Corrugated box, 12×10", "140", "400", <Pill key="s" tone="red">Reorder now</Pill>],
                ["FX-0418", "Steel bracket, M8", "620", "800", <Pill key="s" tone="amber">Low</Pill>],
                ["LB-7731", "Thermal labels, 4×6", "2,900", "1,500", <Pill key="s" tone="green">OK</Pill>],
                ["CN-1092", "Cable ties, 300 mm", "88", "250", <Pill key="s" tone="red">Reorder now</Pill>],
              ]}
            />
          </Panel>
          <Panel title="Units by warehouse" className="hidden @xl:block">
            <HBars
              rows={[
                { label: "Edison, NJ", value: 3420 },
                { label: "Allentown, PA", value: 2180 },
                { label: "Columbus, OH", value: 1640 },
                { label: "Reno, NV", value: 1180 },
              ]}
              color="#334155"
              format={(v) => v.toLocaleString("en-US")}
            />
          </Panel>
        </div>
        <Panel title="Stock movement" aside={<span className="flex gap-3"><Legend color={CHART.teal}>Inbound</Legend><Legend color={CHART.blue}>Outbound</Legend></span>}>
          <AreaChart
            values={[620, 680, 640, 720, 760, 740, 810, 790, 860, 840]}
            compare={[540, 600, 660, 610, 700, 690, 720, 760, 740, 800]}
            labels={["Oct 1", "Oct 15", "Nov 1", "Nov 15", "Dec 1"]}
            height={96}
          />
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 9 ── Subscription SaaS platform ─────────────────────────────────────── */
export function SubscriptionPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Billing"
        nav={[
          { label: "Revenue", icon: "bar-chart" },
          { label: "Subscriptions", icon: "layers" },
          { label: "Customers", icon: "users" },
          { label: "Invoices", icon: "file-text" },
          { label: "Plans", icon: "boxes" },
          { label: "Settings", icon: "sliders" },
        ]}
        active="Revenue"
        title="Revenue"
        subtitle="Subscriptions, all plans"
        actions={<ActionButton icon="download">Export</ActionButton>}
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="MRR" value="$86,240" delta="4.1%" bars={[5, 5, 6, 6, 7, 7, 8]} />
          <Kpi label="Active subscriptions" value="1,912" delta="64" bars={[6, 6, 6, 7, 7, 8, 8]} />
          <Kpi label="Net revenue churn" value="1.8%" delta="0.3 pts" trend="down" bars={[8, 7, 7, 6, 6, 5, 5]} />
          <Kpi label="Trial conversion" value="27%" delta="3 pts" bars={[5, 6, 5, 6, 7, 7, 8]} />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
          <Panel title="Monthly recurring revenue" aside="Last 12 months">
            <AreaChart
              values={[52, 55, 58, 61, 63, 66, 69, 72, 75, 79, 83, 86.2]}
              labels={["Jan", "Mar", "May", "Jul", "Sep", "Nov"]}
              yLabels={["$90k", "$70k", "$50k", "$30k"]}
              height={128}
              tooltip={{ index: 11, text: "Dec: $86.2k" }}
            />
          </Panel>
          <Panel title="Plans" className="hidden @xl:block">
            <ul className="space-y-3">
              {[
                ["Starter", "$29 per month", 1104, 100],
                ["Growth", "$99 per month", 642, 58],
                ["Scale", "$249 per month", 166, 15],
              ].map(([name, price, count, width]) => (
                <li key={String(name)}>
                  <div className="mb-1 flex justify-between text-[11.5px]">
                    <span className="font-medium text-steel-900">
                      {name} <span className="font-normal text-steel-500">{price}</span>
                    </span>
                    <span className="tabular-nums text-steel-600">{Number(count).toLocaleString("en-US")}</span>
                  </div>
                  <Progress value={Number(width)} />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <Panel title="Recent invoices">
          <DataTable
            columns={[{ label: "Invoice" }, { label: "Customer" }, { label: "Plan", hideBelow: "2xl" }, { label: "Amount", align: "right" }, { label: "Status" }]}
            rows={[
              ["INV-30418", "Lumen Analytics", "Scale", "$249.00", <Pill key="s" tone="green">Paid</Pill>],
              ["INV-30417", "Brightpath Tutors", "Growth", "$99.00", <Pill key="s" tone="amber">Retrying</Pill>],
              ["INV-30416", "Cedar & Co.", "Starter", "$29.00", <Pill key="s" tone="red">Payment failed</Pill>],
            ]}
          />
        </Panel>
      </AppShell>
    </AppWindow>
  );
}

/* 10 ── Travel booking management ─────────────────────────────────────── */
export function TravelPreview({ className }: PreviewProps) {
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Trips"
        brandColor="#0E7490"
        nav={[
          { label: "Bookings", icon: "calendar" },
          { label: "Packages", icon: "plane" },
          { label: "Inventory", icon: "building" },
          { label: "Travelers", icon: "users" },
          { label: "Payments", icon: "credit-card" },
        ]}
        active="Bookings"
        title="Bookings"
        subtitle="This week"
        actions={<ActionButton primary icon="plus">New booking</ActionButton>}
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="New bookings" value="642" delta="9.3%" />
          <Kpi label="Gross bookings" value="$214.8k" delta="11.0%" />
          <Kpi label="Room occupancy" value="81%" delta="4 pts" />
          <Kpi label="Cancellations" value="3.4%" delta="0.6 pts" trend="down" />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.55fr_1fr]">
          <Panel title="Latest bookings">
            <DataTable
              columns={[{ label: "Ref" }, { label: "Traveler", hideBelow: "xl" }, { label: "Package" }, { label: "Dates", hideBelow: "3xl" }, { label: "Status" }]}
              rows={[
                ["TRP-7731", "Anita Rao", "Kerala backwaters, 5 nights", "Jan 14–19", <Pill key="s" tone="green">Confirmed</Pill>],
                ["TRP-7729", "Lucas Martin", "Lisbon city break, 3 nights", "Feb 2–5", <Pill key="s" tone="amber">Deposit due</Pill>],
                ["TRP-7724", "Hannah Weiss", "Swiss rail pass, 7 days", "Mar 9–16", <Pill key="s" tone="blue">Waitlisted</Pill>],
                ["TRP-7718", "Kofi Mensah", "Cape Town, 6 nights", "Jan 20–26", <Pill key="s" tone="green">Confirmed</Pill>],
              ]}
            />
          </Panel>
          <Panel title="Itinerary, TRP-7731" className="hidden @xl:block">
            <ol className="relative space-y-3 border-l border-steel-200 pl-4">
              {[
                ["Day 1", "Arrive Kochi, private transfer to hotel"],
                ["Day 2", "Fort Kochi walking tour, evening Kathakali show"],
                ["Day 3", "Houseboat check-in at Alleppey, overnight cruise"],
                ["Day 5", "Return transfer, flight home"],
              ].map(([day, text]) => (
                <li key={day} className="relative">
                  <span className="absolute -left-[21px] top-0.5 size-2.5 rounded-full border-2 border-white bg-[#0E7490]" />
                  <p className="text-[11px] font-semibold text-steel-900">{day}</p>
                  <p className="mt-0.5 text-[11px] text-steel-500">{text}</p>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* 11 ── Business workflow automation ──────────────────────────────────── */
function FlowNode({ icon, title, detail, tone = "white" }: { icon: Parameters<typeof Icon>[0]["name"]; title: string; detail: string; tone?: "white" | "blue" | "amber" }) {
  const tones = {
    white: "bg-white ring-steel-200",
    blue: "bg-signal-600 text-white ring-signal-600",
    amber: "bg-[#FFF7EA] ring-[#F3D9A6]",
  };
  return (
    <div className={`relative z-10 flex items-center gap-2 rounded-lg p-2 shadow-[0_1px_2px_rgb(11_26_51/0.08)] ring-1 ${tones[tone]}`}>
      <span className={`grid size-6 shrink-0 place-items-center rounded-md ${tone === "blue" ? "bg-white/20" : "bg-steel-100 text-steel-700"}`}>
        <Icon name={icon} className="size-3.5" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold">{title}</p>
        <p className={`truncate text-[10px] ${tone === "blue" ? "text-white/75" : "text-steel-500"}`}>{detail}</p>
      </div>
    </div>
  );
}

export function WorkflowPreview({ className }: PreviewProps) {
  const connector = <span className="mx-auto block h-4 w-px bg-steel-300" />;
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Flows"
        brandColor={CHART.violet}
        nav={[
          { label: "Workflows", icon: "workflow" },
          { label: "Runs", icon: "refresh" },
          { label: "Approvals", icon: "check-circle", badge: "3" },
          { label: "Connections", icon: "blocks" },
          { label: "Logs", icon: "file-text" },
        ]}
        active="Workflows"
        title="Order to invoice"
        subtitle="Active, version 7"
        actions={
          <>
            <Pill tone="green">Live</Pill>
            <ActionButton icon="pen">Edit</ActionButton>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2.5 @3xl:grid-cols-4">
          <Kpi label="Runs today" value="1,248" delta="7%" />
          <Kpi label="Success rate" value="99.2%" delta="0.4 pts" />
          <Kpi label="Avg. run time" value="2.1 s" delta="0.3 s" trend="down" />
          <Kpi label="Waiting for approval" value="3" delta="over $10k" />
        </div>
        <div className="grid gap-3 @3xl:grid-cols-[1.4fr_1fr]">
          <Panel title="Flow" className="bg-blueprint">
            <div className="mx-auto max-w-[22rem]">
              <FlowNode icon="bag" title="New order received" detail="Trigger: online store" tone="blue" />
              {connector}
              <FlowNode icon="boxes" title="Check stock" detail="Inventory system" />
              {connector}
              <FlowNode icon="git" title="All items in stock?" detail="Condition" tone="amber" />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mx-auto block h-4 w-px bg-steel-300" />
                  <p className="-mt-1 mb-1 text-center text-[9.5px] font-medium text-[#0B7A5F]">Yes</p>
                  <FlowNode icon="file-text" title="Create invoice" detail="Accounting" />
                  {connector}
                  <FlowNode icon="mail" title="Email customer" detail="Order confirmed" />
                </div>
                <div>
                  <span className="mx-auto block h-4 w-px bg-steel-300" />
                  <p className="-mt-1 mb-1 text-center text-[9.5px] font-medium text-[#B4313E]">No</p>
                  <FlowNode icon="users" title="Alert purchasing" detail="Team chat" />
                  {connector}
                  <FlowNode icon="file-text" title="Draft purchase order" detail="Needs approval" />
                </div>
              </div>
            </div>
          </Panel>
          <Panel title="Recent runs" className="hidden @xl:block">
            <ul className="divide-y divide-steel-100">
              {[
                ["#58213", "Succeeded", "green", "2.4 s"],
                ["#58212", "Waiting for approval", "amber", "PO $12,800"],
                ["#58211", "Succeeded", "green", "1.9 s"],
                ["#58210", "Failed, retried", "red", "Timeout"],
                ["#58209", "Succeeded", "green", "2.2 s"],
              ].map(([id, status, tone, detail]) => (
                <li key={id} className="flex items-center justify-between gap-2 py-2">
                  <span className="font-medium tabular-nums text-steel-900">{id}</span>
                  <Pill tone={tone as "green" | "amber" | "red"}>{status}</Pill>
                  <span className="text-[10.5px] text-steel-500">{detail}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* 12 ── AI-powered document management ────────────────────────────────── */
export function DocumentAiPreview({ className }: PreviewProps) {
  const fields: [string, string, number][] = [
    ["Vendor", "Atlas Packaging Co.", 99],
    ["Invoice number", "AP-20931", 98],
    ["Invoice date", "Nov 28, 2026", 97],
    ["Due date", "Dec 28, 2026", 96],
    ["PO number", "PO-7710", 72],
    ["Total", "$13,353.60", 99],
  ];
  return (
    <AppWindow className={className}>
      <AppShell
        brand="Documents"
        brandColor="#0E7490"
        nav={[
          { label: "Review queue", icon: "inbox", badge: "12" },
          { label: "All documents", icon: "file-text" },
          { label: "Rules", icon: "sliders" },
          { label: "Exports", icon: "download" },
        ]}
        active="Review queue"
        title="Invoice review"
        subtitle="12 documents waiting"
        actions={<ActionButton primary icon="check">Approve</ActionButton>}
      >
        <div className="grid gap-3 @2xl:grid-cols-[1fr_1.05fr]">
          <Panel title="AP-20931.pdf" aside="Page 1 of 1">
            <div className="rounded-lg bg-white p-3 ring-1 ring-steel-200">
              <div className="flex items-start justify-between">
                <div className="rounded-md px-1 ring-2 ring-signal-400">
                  <p className="text-[12px] font-bold text-steel-900">Atlas Packaging Co.</p>
                  <p className="text-[9.5px] text-steel-500">Industrial Park, Unit 7</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold text-steel-900">INVOICE</p>
                  <p className="rounded px-1 text-[9.5px] text-steel-600 ring-2 ring-signal-400">AP-20931</p>
                </div>
              </div>
              <div className="mt-3 space-y-1.5">
                {[
                  ["Corrugated boxes, 12×10×8", "$8,640.00"],
                  ["Pallet wrap, 18 in", "$2,310.00"],
                  ["Custom print setup", "$1,530.00"],
                ].map(([item, amount]) => (
                  <div key={item} className="flex justify-between border-b border-dashed border-steel-200 pb-1 text-[10px]">
                    <span className="text-steel-600">{item}</span>
                    <span className="tabular-nums text-steel-800">{amount}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="rounded px-1 text-[9.5px] text-steel-500 ring-2 ring-[#F0B860]">PO-7710 (handwritten)</span>
                <span className="rounded px-1 text-[11px] font-semibold text-steel-900 ring-2 ring-signal-400">$13,353.60</span>
              </div>
            </div>
          </Panel>
          <Panel title="Extracted fields" aside="Model confidence">
            <ul className="divide-y divide-steel-100">
              {fields.map(([label, value, confidence]) => (
                <li key={label} className="flex items-center justify-between gap-2 py-[7px]">
                  <div className="min-w-0">
                    <p className="text-[10.5px] text-steel-500">{label}</p>
                    <p className="truncate font-medium text-steel-900">{value}</p>
                  </div>
                  {confidence >= 90 ? <Pill tone="green">{confidence}%</Pill> : <Pill tone="amber">Check {confidence}%</Pill>}
                </li>
              ))}
            </ul>
            <div className="mt-2.5 flex gap-2">
              <span className="flex-1 rounded-lg bg-signal-600 py-1.5 text-center text-[11px] font-medium text-white">Approve and send</span>
              <span className="rounded-lg px-3 py-1.5 text-[11px] font-medium text-steel-700 ring-1 ring-steel-200">Flag</span>
            </div>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* Mobile companion app (used in the hero and mobile service pages) */
export function MobileAppPreview({ className }: PreviewProps) {
  return (
    <PhoneFrame className={className}>
      <div className="px-3.5 pb-3 pt-9">
        <div className="flex items-center justify-between text-[10px] font-semibold text-steel-900">
          <span>9:41</span>
          <span className="flex gap-1">
            <span className="h-2 w-3 rounded-sm bg-steel-900" />
            <span className="h-2 w-4 rounded-sm border border-steel-900" />
          </span>
        </div>
        <p className="mt-4 text-[10.5px] text-steel-500">Tuesday, Dec 8</p>
        <p className="text-[15px] font-semibold tracking-tight text-steel-900">Good morning, Maya</p>
        <div className="mt-3 rounded-xl bg-signal-600 p-3 text-white">
          <p className="text-[10px] text-white/75">Next visit, 10:30 AM</p>
          <p className="mt-0.5 text-[13px] font-semibold">Harbor Dental</p>
          <p className="text-[10px] text-white/75">Renewal and seat expansion</p>
          <div className="mt-2.5 flex gap-1.5">
            <span className="rounded-md bg-white/20 px-2 py-1 text-[10px] font-medium">Directions</span>
            <span className="rounded-md bg-white px-2 py-1 text-[10px] font-medium text-signal-700">Brief me</span>
          </div>
        </div>
        <p className="mb-1.5 mt-3.5 text-[11px] font-semibold text-steel-900">Open deals</p>
        <div className="space-y-1.5">
          {[
            ["Kite Freight", "$72.5k", "amber", "Negotiation"],
            ["Mesa Legal", "$18.9k", "violet", "Qualified"],
            ["Orbit Foods", "$36.2k", "green", "Won"],
          ].map(([name, value, tone, stage]) => (
            <div key={name} className="flex items-center justify-between rounded-lg bg-white p-2 ring-1 ring-steel-200">
              <div>
                <p className="text-[11px] font-medium text-steel-900">{name}</p>
                <Pill tone={tone as "amber" | "violet" | "green"}>{stage}</Pill>
              </div>
              <span className="text-[11.5px] font-semibold tabular-nums text-steel-900">{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3.5 flex justify-around border-t border-steel-200 pt-2.5 text-steel-400">
          <Icon name="home" className="size-4 text-signal-600" />
          <Icon name="calendar" className="size-4" />
          <Icon name="users" className="size-4" />
          <Icon name="user" className="size-4" />
        </div>
      </div>
    </PhoneFrame>
  );
}

/* Donut is exported for pages that need a single metric visual. */
export { Donut };

export const PREVIEWS = {
  crm: CrmPreview,
  logistics: LogisticsPreview,
  hr: HrPayrollPreview,
  "real-estate": RealEstatePreview,
  ecommerce: EcommercePreview,
  support: SupportPreview,
  healthcare: HealthcarePreview,
  inventory: InventoryPreview,
  subscription: SubscriptionPreview,
  travel: TravelPreview,
  workflow: WorkflowPreview,
  documents: DocumentAiPreview,
} as const;

export type PreviewKey = keyof typeof PREVIEWS;

export function ProductPreview({ name, className }: { name: PreviewKey; className?: string }) {
  const Preview = PREVIEWS[name];
  return <Preview className={className} />;
}
