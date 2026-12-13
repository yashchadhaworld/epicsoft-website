import { changePasswordAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/action-form";
import { AdminHeader, Card, Notice } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Your account" };

export default async function AccountPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser();
  const sp = await searchParams;
  return (
    <>
      <AdminHeader title="Your account" description={`${user.name}, ${user.email}`} />
      {sp.first || user.mustChangePassword ? <Notice tone="warning">Please replace your temporary password before continuing.</Notice> : null}
      <Card title="Change password" className="max-w-md">
        <ActionForm
          action={changePasswordAction}
          submitLabel="Change password"
          fields={[
            { name: "currentPassword", label: "Current password", type: "password", required: true, autoComplete: "current-password" },
            { name: "newPassword", label: "New password", type: "password", required: true, help: "At least 12 characters. A short sentence works well." },
            { name: "confirmPassword", label: "Confirm new password", type: "password", required: true },
          ]}
        />
      </Card>
    </>
  );
}
