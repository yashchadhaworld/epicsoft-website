import { LegalPage, legalMetadata } from "@/components/sections/legal-page";

export const revalidate = 300;
export const metadata = legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalPage slug="terms-and-conditions" />;
}
