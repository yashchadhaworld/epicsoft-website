import { LegalPage, legalMetadata } from "@/components/sections/legal-page";

export const revalidate = 300;
export const metadata = legalMetadata("service-payment-terms");

export default function Page() {
  return <LegalPage slug="service-payment-terms" />;
}
