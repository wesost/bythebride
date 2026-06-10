import Image from "next/image";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-green/10 bg-brand-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green/60">
              Wedding planning support
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-tight text-brand-green md:text-6xl">
              Elevated support for couples planning their way.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-green/80 md:text-lg">
              By The Bride Co. offers thoughtful assistance for couples planning
              their wedding independently — from wedding websites and invitation
              help to seating charts, timelines, and organization support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="rounded-full bg-brand-green px-6 py-3 text-sm font-medium text-brand-cream transition-opacity hover:opacity-90"
              >
                View services
              </Link>
              <a
                href={site.inquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-green/20 bg-brand-pink/40 px-6 py-3 text-sm font-medium text-brand-green transition-colors hover:bg-brand-pink/70"
              >
                Inquire here
              </a>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="rounded-3xl bg-brand-cream p-8 shadow-sm">
              <Image
                src="/logo.png"
                alt="By The Bride Co."
                width={360}
                height={360}
                className="h-auto w-full max-w-sm"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="max-w-3xl">
          <h2 className="font-serif text-4xl text-brand-green">What we do</h2>
          <p className="mt-5 text-base leading-relaxed text-brand-green/80 md:text-lg">
            We help simplify the planning process and ease the stress that comes
            with managing countless small details. Our goal is to serve as a
            trusted extra set of hands throughout your planning journey — helping
            you stay organized, confident, and focused on enjoying this exciting
            season of life.
          </p>
          <p className="mt-4 text-base leading-relaxed text-brand-green/80 md:text-lg">
            Whether you need help tackling time-consuming tasks, refining wedding
            details, or simply staying on track, By The Bride Co. offers elevated,
            personalized support tailored to modern weddings and modern brides.
          </p>
        </div>
      </section>

      <section className="border-y border-brand-green/10 bg-brand-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-4xl text-brand-green">
                Service packages
              </h2>
              <p className="mt-3 max-w-2xl text-brand-green/75">
                Choose the level of support that fits your planning season.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-brand-green hover:underline"
            >
              See all services →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center md:py-20">
        <h2 className="font-serif text-4xl text-brand-green">
          Ready to get started?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-brand-green/75">
          Every wedding is different, and services can be personalized based on
          your planning needs.
        </p>
        <a
          href={site.inquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-brand-green px-8 py-3 text-sm font-medium text-brand-cream transition-opacity hover:opacity-90"
        >
          Inquire here
        </a>
      </section>
    </>
  );
}
