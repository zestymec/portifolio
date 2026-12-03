import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "404 Page Not Found | Muhammad Umer Aziz",
  description: "The requested page could not be found on zestymec.netlify.app.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[75vh] items-center pt-28 md:pt-32">
      <div className="section-container max-w-2xl text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
            <Compass aria-hidden="true" size={26} />
          </div>
          <p className="eyebrow mt-6">Error 404</p>
          <h1 className="section-title">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            The URL you requested does not exist or may have moved during the
            multi-page portfolio upgrade. Use one of the pages below to continue.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="button-primary">
              <ArrowLeft aria-hidden="true" size={16} />
              Back to Home
            </Link>
            <Link href="/projects" className="button-secondary">
              View Projects
            </Link>
            <Link href="/experience" className="button-secondary">
              Experience
            </Link>
            <Link href="/contact" className="button-secondary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
