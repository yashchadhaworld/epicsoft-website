import { redirect } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { LogoMark } from "@/components/ui/logo";
import { siteConfig } from "@/config/site";
import { getCurrentUser } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  if (await getCurrentUser()) redirect("/admin");
  const configured = isDatabaseConfigured();

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-semibold tracking-tight">{siteConfig.companyName} admin</span>
        </div>
        <div className="rounded-2xl bg-white p-7 shadow-card ring-1 ring-steel-200">
          <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
          {!configured ? (
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
              The database isn&apos;t configured. Set DATABASE_URL, run <code>npm run db:migrate</code>, then create an account
              with <code>npm run admin:create</code>.
            </p>
          ) : (
            <>
              {params.error ? (
                <p role="alert" className="mt-4 rounded-lg bg-[#FCEAEC] p-3 text-sm text-[#8F2632] ring-1 ring-[#F3C2C8]">
                  {params.error === "rate_limited"
                    ? "Too many attempts. Wait 15 minutes and try again."
                    : "That email and password don't match an active account."}
                </p>
              ) : null}
              <form action={loginAction} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    className="block h-11 w-full rounded-lg px-3 ring-1 ring-inset ring-steel-300 focus:outline-none focus:ring-2 focus:ring-signal-600"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="block h-11 w-full rounded-lg px-3 ring-1 ring-inset ring-steel-300 focus:outline-none focus:ring-2 focus:ring-signal-600"
                  />
                </div>
                <button type="submit" className="h-11 w-full rounded-lg bg-signal-600 text-sm font-semibold text-white hover:bg-signal-700">
                  Sign in
                </button>
              </form>
            </>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-steel-500">Authorised staff only. Sign-ins are rate limited.</p>
      </div>
    </main>
  );
}
