import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-green/10 bg-brand-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-lg text-brand-green">{site.name}</p>
          <p className="mt-1 text-sm text-brand-green/70">
            Elevated wedding support for modern couples.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-brand-green/80 sm:items-end">
          <a href={`mailto:${site.email}`} className="hover:text-brand-green">
            {site.email}
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-green"
          >
            @{site.instagram}
          </a>
          <Link href="/refund-policy" className="hover:text-brand-green">
            Refund & cancellation policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
