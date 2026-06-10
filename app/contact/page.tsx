import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with By The Bride Co. — inquire about wedding planning support packages.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green/60">
        Get in touch
      </p>
      <h1 className="mt-3 font-serif text-5xl text-brand-green">Contact</h1>
      <p className="mt-5 text-base leading-relaxed text-brand-green/80 md:text-lg">
        We&apos;d love to hear about your wedding and how we can support you.
        Fill out the form below, or reach out directly by email or Instagram.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-brand-green/10 bg-brand-white p-6">
          <h2 className="font-serif text-xl text-brand-green">Email</h2>
          <a
            href={`mailto:${site.email}`}
            className="mt-3 block text-brand-green/80 hover:text-brand-green"
          >
            {site.email}
          </a>
        </div>
        <div className="rounded-2xl border border-brand-green/10 bg-brand-white p-6">
          <h2 className="font-serif text-xl text-brand-green">Instagram</h2>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-brand-green/80 hover:text-brand-green"
          >
            @{site.instagram}
          </a>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-brand-green">Inquire</h2>
        <p className="mt-3 text-sm text-brand-green/75">
          Tell us about your wedding and the support you&apos;re looking for.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-brand-green/10 bg-brand-white">
          <iframe
            src={site.inquireEmbedUrl}
            width="100%"
            height={1200}
            title="By The Bride Co. inquiry form"
            className="block w-full border-0"
          >
            Loading form…
          </iframe>
        </div>
        <p className="mt-4 text-sm text-brand-green/60">
          Form not loading?{" "}
          <a
            href={site.inquireUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-green underline hover:no-underline"
          >
            Open it in a new tab
          </a>
          .
        </p>
      </section>
    </div>
  );
}
