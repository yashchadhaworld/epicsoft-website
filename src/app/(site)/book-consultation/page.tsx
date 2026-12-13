import { BookingEmbed } from "@/components/forms/booking-embed";
import { EnquiryLayout } from "@/components/sections/enquiry-layout";
import { PageHero } from "@/components/sections/page-hero";
import { Container, Section } from "@/components/ui/primitives";
import { ctaLinks, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { getContact } from "@/lib/settings";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Book a Consultation With a Software Expert",
  description:
    "Book a free consultation to discuss your software, SaaS, AI or app project with our team. Choose a time that suits you, or send your details and we'll arrange it.",
  path: "/book-consultation",
});

export default async function BookConsultationPage() {
  const contact = await getContact();

  if (!contact.bookingUrl) {
    // No scheduling tool configured yet: collect a consultation request instead.
    return (
      <EnquiryLayout
        crumb="Book a call"
        title={ctaLinks().call.label}
        intro="Leave your name and number. We'll call to find a time that suits you."
        formTitle="Your details"
        formType="consultation"
        location="booking_page"
      />
    );
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Book a call" }]}
        title={ctaLinks().call.label}
        intro="Pick a time for a video call. We'll talk about your idea and the next steps."
      />
      <Section tone="white" className="py-12 sm:py-16 lg:py-16">
        <Container>
          <BookingEmbed url={contact.bookingUrl} embedDomain={siteConfig.url ? new URL(siteConfig.url).hostname : "localhost"} />
        </Container>
      </Section>
    </>
  );
}
