import { createManualLeadAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/action-form";
import { AdminHeader, Card } from "@/components/admin/ui";
import { SERVICES } from "@/content/catalog";
import { requireUser } from "@/lib/auth";
import { BUDGETS, LEAD_CHANNELS } from "@/lib/lead-options";

export const metadata = { title: "Add a lead" };

export default async function NewLeadPage() {
  await requireUser("createLeads");
  return (
    <>
      <AdminHeader
        title="Add a lead"
        description="Record enquiries that arrived by phone, WhatsApp, email or referral, so every opportunity is tracked and reported in one place."
      />
      <Card className="max-w-3xl">
        <ActionForm
          action={createManualLeadAction}
          submitLabel="Add lead"
          columns={2}
          fields={[
            { name: "fullName", label: "Name", required: true, max: 100 },
            { name: "company", label: "Company", max: 120 },
            { name: "email", label: "Email", type: "email", max: 254 },
            { name: "phone", label: "Phone (with country code)", type: "tel", placeholder: "+1 609 555 0100", max: 40 },
            {
              name: "channel",
              label: "How did they contact you?",
              type: "select",
              required: true,
              options: LEAD_CHANNELS.filter((c) => c.value !== "web_form"),
              value: "phone",
            },
            {
              name: "service",
              label: "Service",
              type: "select",
              options: [{ value: "not-sure", label: "Not sure yet" }, ...SERVICES.map((s) => ({ value: s.slug, label: s.title }))],
              value: "not-sure",
            },
            { name: "budget", label: "Budget", type: "select", options: [{ value: "", label: "Not discussed" }, ...BUDGETS] },
            {
              name: "gclid",
              label: "Google click ID (gclid)",
              help: "Only if you know the call came from a Google Ads click, for example from a call-tracking report.",
              max: 200,
            },
            { name: "description", label: "Notes from the conversation", type: "textarea", wide: true },
          ]}
        />
      </Card>
    </>
  );
}
