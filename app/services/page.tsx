import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wedding planning support packages from By The Bride Co. — details, bridal support, final weeks, and custom options.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green/60">
          Packages
        </p>
        <h1 className="mt-3 font-serif text-5xl text-brand-green">Our services</h1>
        <p className="mt-5 text-base leading-relaxed text-brand-green/80 md:text-lg">
          Explore our planning packages below. Each one is designed to offer
          elevated, personalized support — click a package to learn more.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
