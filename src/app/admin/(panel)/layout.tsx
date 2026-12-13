import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import { Icon, type IconName } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { siteConfig } from "@/config/site";
import { requireUser } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/cms-collections";
import { isDatabaseConfigured } from "@/lib/db";
import { can, type Permission } from "@/lib/permissions";

export const dynamic = "force-dynamic";

const NAV: { href: string; label: string; icon: IconName; permission?: Permission }[] = [
  { href: "/admin", label: "Dashboard", icon: "grid" },
  { href: "/admin/leads", label: "Leads", icon: "inbox", permission: "viewLeads" },
  { href: "/admin/leads/new", label: "Add a lead", icon: "plus", permission: "createLeads" },
  { href: "/admin/pages", label: "Pages", icon: "file-text", permission: "managePages" },
  { href: "/admin/settings", label: "Contact settings", icon: "phone", permission: "manageSettings" },
  { href: "/admin/users", label: "Users", icon: "users", permission: "manageUsers" },
  { href: "/admin/launch", label: "Launch checklist", icon: "check-circle", permission: "viewLaunch" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!isDatabaseConfigured()) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24">
        <h1 className="text-2xl font-semibold">Admin needs a database</h1>
        <p className="mt-3 text-steel-600">
          Set DATABASE_URL, run <code>npm run db:migrate</code> and create an account with <code>npm run admin:create</code>. See README.md.
        </p>
      </main>
    );
  }
  const user = await requireUser();
  const items = NAV.filter((item) => !item.permission || can(user.role, item.permission));

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-steel-200 bg-white lg:border-b-0 lg:border-r">
        <div className="flex h-14 items-center gap-2 px-5">
          <LogoMark className="size-7" />
          <span className="font-semibold tracking-tight">{siteConfig.companyName}</span>
        </div>
        <nav aria-label="Admin" className="px-3 pb-4">
          <ul className="flex gap-1 overflow-x-auto lg:block lg:space-y-0.5">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm text-steel-700 hover:bg-steel-50 hover:text-steel-900">
                  <Icon name={item.icon} className="size-4 text-steel-500" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {can(user.role, "manageContent") ? (
            <>
              <p className="mb-1 mt-5 hidden px-3 text-xs font-semibold text-steel-500 lg:block">Content</p>
              <ul className="hidden lg:block lg:space-y-0.5">
                {COLLECTIONS.map((collection) => (
                  <li key={collection.key}>
                    <Link href={`/admin/content/${collection.key}`} className="block rounded-lg px-3 py-1.5 text-sm text-steel-700 hover:bg-steel-50 hover:text-steel-900">
                      {collection.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex h-14 items-center justify-between gap-4 border-b border-steel-200 bg-white px-5 lg:px-8">
          <Link href="/" className="text-sm text-steel-500 hover:text-steel-900" target="_blank" rel="noopener">
            View website
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/admin/account" className="text-steel-700 hover:text-steel-900">
              {user.name} <span className="text-steel-400">({user.role})</span>
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-steel-600 hover:bg-steel-100">
                <Icon name="log-out" className="size-4" />
                Sign out
              </button>
            </form>
          </div>
        </header>
        <main className="px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
