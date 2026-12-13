"use client";

import Link from "next/link";
import { useEffect } from "react";
import { buttonClasses, Container } from "@/components/ui/primitives";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24 sm:py-32">
      <h1 className="text-h1 max-w-2xl text-steel-900">Something went wrong loading this page.</h1>
      <p className="text-lead mt-5 max-w-2xl text-steel-600">
        Please try again. If it keeps happening, use the contact page and we&apos;ll help directly.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className={buttonClasses({ size: "lg" })}>
          Try again
        </button>
        <Link href="/contact" className={buttonClasses({ variant: "secondary", size: "lg" })}>
          Contact us
        </Link>
      </div>
    </Container>
  );
}
