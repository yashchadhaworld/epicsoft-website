import { LegalPage, legalMetadata } from "@/components/sections/legal-page";

export const revalidate = 300;
export const metadata = legalMetadata("cancellation-refund-policy");

export default function Page() {
  return <LegalPage slug="cancellation-refund-policy" />;
}
