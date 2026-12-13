import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/ui/primitives";

/** Standard hero for inner pages: breadcrumbs, H1 and an introduction. */
export function PageHero({
  crumbs,
  title,
  intro,
  children,
  eyebrow,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  eyebrow?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-steel-200 bg-steel-50" aria-labelledby="page-heading">
      <div aria-hidden="true" className="bg-tiles absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <div className="mt-6">{eyebrow}</div> : null}
        <h1 id="page-heading" className="text-h1 mt-6 max-w-4xl text-steel-900">
          {title}
        </h1>
        {intro ? <div className="text-lead mt-5 max-w-3xl text-steel-600">{intro}</div> : null}
        {children}
      </Container>
    </section>
  );
}
