import { EnquiryLayout } from "@/components/sections/enquiry-layout";
import { JsonLd } from "@/components/ui/primitives";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { getContact } from "@/lib/settings";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Contact Us: Discuss Your Software Project",
  description:
    "Tell us about the software, SaaS platform, AI agent or app you want to build. Send an enquiry, book a consultation or contact our team directly.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const service = typeof params.service === "string" ? params.service : "";
  const contact = await getContact();
  return (
    <>
      <JsonLd data={organizationJsonLd(contact)} />
      <EnquiryLayout
        crumb="Contact"
        title="Contact us"
        intro="Leave your name and number. We'll call you back."
        formTitle="Your details"
        formType="enquiry"
        defaultService={service}
        location="contact_page"
      />
    </>
  );
}
