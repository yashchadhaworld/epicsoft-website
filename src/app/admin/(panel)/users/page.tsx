import { createUserAction, resetUserPasswordAction, updateUserAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/action-form";
import { adminInput, AdminHeader, Card, Notice } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { query, toIso, toStr } from "@/lib/db";
import { ROLES } from "@/lib/permissions";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Users" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const me = await requireUser("manageUsers");
  const sp = await searchParams;
  const users = await query("select id, email, name, role, is_active, last_login_at from admin_users order by created_at");

  return (
    <>
      <AdminHeader title="Users" description="Who can sign in to this dashboard, and what each person can do." />
      {sp.saved ? <Notice tone="success">User updated.</Notice> : null}
      {sp.error === "self" ? <Notice tone="error">You can&apos;t remove your own admin access or deactivate yourself.</Notice> : null}

      <Card title="Roles" className="mb-6">
        <ul className="grid gap-3 text-sm sm:grid-cols-3">
          {ROLES.map((role) => (
            <li key={role.value}>
              <span className="font-semibold">{role.label}</span>
              <span className="block text-steel-600">{role.description}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="space-y-4">
        {users.map((u) => (
          <Card key={toStr(u.id)}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {toStr(u.name)} {toStr(u.id) === me.id ? <span className="text-xs font-normal text-steel-500">(you)</span> : null}
                </p>
                <p className="text-sm text-steel-600">{toStr(u.email)}</p>
                <p className="mt-1 text-xs text-steel-500">
                  Last sign-in: {u.last_login_at ? formatDateTime(toIso(u.last_login_at) ?? "") : "never"}
                </p>
              </div>
              <form action={updateUserAction} className="flex flex-wrap items-center gap-3">
                <input type="hidden" name="id" value={toStr(u.id)} />
                <select name="role" defaultValue={toStr(u.role)} aria-label="Role" className={`${adminInput} h-9 w-32`}>
                  {ROLES.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="active" defaultChecked={Boolean(u.is_active)} className="size-4 accent-signal-600" />
                  Active
                </label>
                <button type="submit" className="h-9 rounded-lg bg-steel-900 px-3 text-sm font-semibold text-white">
                  Save
                </button>
              </form>
            </div>
            {toStr(u.id) !== me.id ? (
              <details className="mt-4 border-t border-steel-100 pt-3">
                <summary className="cursor-pointer text-sm font-medium text-signal-700">Set a temporary password</summary>
                <div className="mt-3 max-w-sm">
                  <ActionForm
                    action={resetUserPasswordAction}
                    submitLabel="Set password"
                    fields={[
                      { name: "id", label: "", type: "hidden", value: toStr(u.id) },
                      { name: "password", label: "Temporary password", type: "password", required: true, help: "At least 12 characters. They'll be asked to change it." },
                    ]}
                  />
                </div>
              </details>
            ) : null}
          </Card>
        ))}
      </div>

      <Card title="Add a user" className="mt-8 max-w-3xl">
        <ActionForm
          action={createUserAction}
          submitLabel="Create account"
          columns={2}
          fields={[
            { name: "name", label: "Name", required: true, max: 100 },
            { name: "email", label: "Email", type: "email", required: true, max: 254 },
            { name: "role", label: "Role", type: "select", required: true, value: "sales", options: ROLES.map((r) => ({ value: r.value, label: r.label })) },
            { name: "password", label: "Temporary password", type: "password", required: true, help: "At least 12 characters. Share it securely; they must change it at first sign-in." },
          ]}
        />
      </Card>
    </>
  );
}
