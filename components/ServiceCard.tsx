import Link from "next/link";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-2xl border border-brand-green/10 bg-brand-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-green/20 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-3xl" aria-hidden>
          {service.emoji}
        </span>
        <span className="rounded-full bg-brand-pink/50 px-3 py-1 text-sm font-medium text-brand-green">
          {service.price}
        </span>
      </div>
      <h2 className="mt-4 font-serif text-2xl text-brand-green group-hover:underline">
        {service.name}
      </h2>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-green/75">
        {service.tagline}
      </p>
      <span className="mt-5 text-sm font-medium text-brand-green/90">
        View details →
      </span>
    </Link>
  );
}
