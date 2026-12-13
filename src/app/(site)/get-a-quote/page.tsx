import { EnquiryLayout } from "@/components/sections/enquiry-layout";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Get a Quote for Your Software Project",
  description:
    "Request a customised estimate for custom software, SaaS, AI or app development. Leave your contact details, then share your requirements and budget. No obligation.",
  path: "/get-a-quote",
});

export default async function QuotePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const service = typeof params.service === "string" ? params.service : "";
  return (
    <EnquiryLayout
      crumb="Get a quote"
      title="Get a free quote"
      intro="Tell us what you need. A quote is free, with no obligation."
      formTitle="Your details"
      formType="quote"
      defaultService={service}
      location="quote_page"
      aside={
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-steel-400">
          The budget ranges in step 2 help us suggest the right approach. They aren&apos;t our prices or packages.
        </p>
      }
    />
  );
}
