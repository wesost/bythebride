import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTextWithLinks } from "@/lib/format-text-with-links";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.name,
    description: service.tagline,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <Link
        href="/services"
        className="text-sm font-medium text-brand-green/70 hover:text-brand-green"
      >
        ← Back to all services
      </Link>

      <div className="mt-8 flex items-start justify-between gap-4">
        <div>
          <span className="text-3xl" aria-hidden>
            {service.emoji}
          </span>
          <h1 className="mt-4 font-serif text-4xl text-brand-green md:text-5xl">
            {service.name}
          </h1>
        </div>
        <span className="shrink-0 rounded-full bg-brand-pink/50 px-4 py-2 text-sm font-medium text-brand-green">
          {service.price}
        </span>
      </div>

      <div className="mt-10 space-y-6">
        <p className="text-lg leading-relaxed text-brand-green/85">
          {formatTextWithLinks(service.description, service.links).map(
            (part, index) =>
              typeof part === "string" ? (
                <span key={index}>{part}</span>
              ) : (
                <a
                  key={part.href}
                  href={part.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green"
                >
                  {part.text}
                </a>
              ),
          )}
        </p>
        {service.additionalDescription ? (
          <p className="text-lg leading-relaxed text-brand-green/85">
            {service.additionalDescription}
          </p>
        ) : null}

        <div>
          <h2 className="font-serif text-2xl text-brand-green">
            What&apos;s included
          </h2>
          {service.sections ? (
            <div className="mt-6 space-y-8">
              {service.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-serif text-xl text-brand-green">
                    {section.title}
                  </h3>
                  {section.subtitle ? (
                    <p className="mt-2 text-brand-green/75">
                      {section.subtitle}
                    </p>
                  ) : null}
                  {section.groups ? (
                    <div className="mt-5 space-y-6">
                      {section.groups.map((group) => (
                        <div key={`${section.title}-${group.title}`}>
                          <h4 className="font-medium text-brand-green">
                            {group.href ? (
                              <a
                                href={group.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green"
                              >
                                {group.title}
                              </a>
                            ) : (
                              group.title
                            )}
                          </h4>
                          <ul className="mt-3 space-y-3">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-3 text-brand-green/80 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-brand-green/40"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {section.items?.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-brand-green/80 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-brand-green/40"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-brand-green/80 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-brand-green/40"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {service.note ? (
          <p className="rounded-2xl border border-brand-green/10 bg-brand-white px-5 py-4 text-sm text-brand-green/75">
            {service.note}
          </p>
        ) : null}
      </div>

      <div className="mt-12 overflow-hidden rounded-3xl border border-brand-green/10 bg-brand-white p-8">
        <Image
          src={
            service.slug === "better-together"
              ? "/better-together.PNG"
              : "/logo.png"
          }
          alt={
            service.slug === "better-together"
              ? "Better Together Package"
              : "By The Bride Co."
          }
          width={480}
          height={480}
          className="mx-auto h-auto w-full max-w-xs"
        />
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href={site.inquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand-green px-6 py-3 text-sm font-medium text-brand-cream transition-opacity hover:opacity-90"
        >
          Inquire about this package
        </a>
        <Link
          href="/contact"
          className="rounded-full border border-brand-green/20 bg-brand-pink/40 px-6 py-3 text-sm font-medium text-brand-green transition-colors hover:bg-brand-pink/70"
        >
          Contact us
        </Link>
      </div>
    </article>
  );
}
