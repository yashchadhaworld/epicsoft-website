import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/ui/primitives";
import { absoluteUrl, formatAddressInline, joinAnd, legalEntityName, officeList, officePlace, siteConfig } from "@/config/site";
import { LEGAL_DOCS, LEGAL_EFFECTIVE_DATE, type LegalSlug } from "@/content/legal";
import { fillTemplate, renderMarkdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";
import { getContact } from "@/lib/settings";
import { formatDate } from "@/lib/utils";

export function legalMetadata(slug: LegalSlug) {
  const doc = LEGAL_DOCS[slug];
  return pageMetadata({
    title: doc.title,
    description: fillTemplate(doc.description, { companyName: siteConfig.companyName }),
    path: `/${slug}`,
  });
}

/**
 * Legal pages are drafts until LEGAL_REVIEW_COMPLETE=true is set after review
 * by the owner and a qualified lawyer. [[REVIEW]] notes are shown in
 * development so reviewers can see what needs attention; they are never shown
 * on the production site.
 */
export async function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = LEGAL_DOCS[slug];
  const contact = await getContact();
  const showReviewNotes = process.env.NODE_ENV !== "production";
  const values: Record<string, string> = {
    companyName: siteConfig.companyName,
    legalName: legalEntityName(),
    address: formatAddressInline(),
    // Each company and its registered address, one sentence each, for the Contact sections.
    offices: officeList()
      .map((office) => `${office.legalName}, ${formatAddressInline(office.address)}.`)
      .join(" "),
    // "" when there is only one office.
    otherOffices:
      officeList().length > 1
        ? ` ${siteConfig.companyName} also operates through ${joinAnd(
            officeList()
              .slice(1)
              .map((office) => `${office.legalName} in ${officePlace(office.address)} (${formatAddressInline(office.address)})`),
          )}. This policy covers personal information handled by ${officeList().length > 2 ? "all of these companies" : "both companies"}.`
        : "",
    email: contact.email || "the contact details on our Contact page",
    phone: contact.phone || "",
    website: siteConfig.url || absoluteUrl("/"),
    jurisdiction: siteConfig.jurisdiction || "the jurisdiction in which our business is registered",
    effectiveDate: formatDate(LEGAL_EFFECTIVE_DATE),
  };
  const { content } = renderMarkdown(fillTemplate(doc.body, values), { showReviewNotes });

  return (
    <>
      <section className="border-b border-steel-200 bg-steel-50" aria-labelledby="page-heading">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={[{ label: doc.title }]} />
          <h1 id="page-heading" className="text-h1 mt-6 text-steel-900">
            {doc.title}
          </h1>
          <p className="mt-4 text-steel-600">Last updated {values.effectiveDate}</p>
        </Container>
      </section>
      <Container className="py-14 sm:py-16">
        {showReviewNotes && !siteConfig.legalReviewComplete ? (
          <div className="review-note mb-10 max-w-3xl rounded-xl border border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Draft for review.</strong> This page was drafted from the business information supplied and needs review by
            the business owner and a qualified lawyer before launch. Set LEGAL_REVIEW_COMPLETE=true once approved. Notes like
            this one are only visible in development.
          </div>
        ) : null}
        <div className="prose-epic min-w-0">{content}</div>
        <p className="mt-12 max-w-3xl border-t border-steel-200 pt-6 text-sm text-steel-500">
          Questions about this page? <Link href="/contact" className="text-signal-700 underline">Contact us</Link>.
        </p>
      </Container>
    </>
  );
}
