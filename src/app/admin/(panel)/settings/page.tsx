import { saveContactSettingsAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/action-form";
import { AdminHeader, Card } from "@/components/admin/ui";
import { getStaticContact } from "@/config/site";
import { requireUser } from "@/lib/auth";
import { getContact } from "@/lib/settings";

export const metadata = { title: "Contact settings" };

export default async function SettingsPage() {
  await requireUser("manageSettings");
  const contact = await getContact();
  const defaults = getStaticContact();

  return (
    <>
      <AdminHeader
        title="Contact settings"
        description="These details power the call buttons, WhatsApp buttons, footer, contact page and structured data. Values here override business.ts and environment variables. Empty fields are hidden on the website."
      />
      <Card className="max-w-3xl">
        <ActionForm
          action={saveContactSettingsAction}
          submitLabel="Save contact details"
          columns={2}
          fields={[
            { name: "phone", label: "Business phone", type: "tel", value: contact.phone, placeholder: defaults.phone || "+1 609 555 0100", help: "International format, starting with +." },
            { name: "whatsapp", label: "WhatsApp number", type: "tel", value: contact.whatsapp, placeholder: defaults.whatsapp || "+1 609 555 0100", help: "The number your team answers on WhatsApp." },
            { name: "email", label: "Business email", type: "email", value: contact.email, placeholder: defaults.email },
            { name: "hours", label: "Operating hours", value: contact.hours, placeholder: "Monday–Friday, 9:00 AM–6:00 PM ET" },
            { name: "bookingUrl", label: "Consultation booking link", type: "url", value: contact.bookingUrl, placeholder: "https://calendly.com/…", wide: true, help: "Calendly links are embedded and record a conversion when a meeting is booked." },
            { name: "responseTime", label: "Response-time promise", value: contact.responseTime, placeholder: "within one business day", wide: true, help: "Shown after form submissions. Only set a promise you can keep every time." },
          ]}
        />
      </Card>
    </>
  );
}
