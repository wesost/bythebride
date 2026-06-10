import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with By The Bride Co. — inquire about wedding planning support packages.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green/60">
        Get in touch
      </p>
      <h1 className="mt-3 font-serif text-5xl text-brand-green">Contact</h1>
      <p className="mt-5 text-base leading-relaxed text-brand-green/80 md:text-lg">
        We&apos;d love to hear about your wedding and how we can support you.
        Reach out directly or submit an inquiry through our form.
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

      <a
        href={site.inquireUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex rounded-full bg-brand-green px-8 py-3 text-sm font-medium text-brand-cream transition-opacity hover:opacity-90"
      >
        Submit an inquiry
      </a>

      <section className="mt-16 space-y-8 border-t border-brand-green/10 pt-12">
        <div>
          <h2 className="font-serif text-3xl text-brand-green">Refund policy</h2>
          <p className="mt-4 leading-relaxed text-brand-green/80">
            At By The Bride Co., each service is thoughtfully customized to your
            unique wedding and planning needs. For this reason, all retainers are
            non-refundable. Any payments made beyond the retainer may be refunded
            if services have not yet begun. Once work has started, payments are
            non-refundable.
          </p>
          <p className="mt-4 leading-relaxed text-brand-green/80">
            We are committed to providing exceptional support and encourage clients
            to reach out with any questions or concerns throughout the planning
            process.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-3xl text-brand-green">
            Refund &amp; cancellation policy
          </h2>
          <div className="mt-6 space-y-6 text-brand-green/80">
            <div>
              <h3 className="font-medium text-brand-green">Booking retainer</h3>
              <p className="mt-2 leading-relaxed">
                A non-refundable retainer is required to secure your booking and
                reserve space on our calendar. The retainer compensates for
                consultation time, planning, scheduling, and preparation and is not
                refundable under any circumstances.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-brand-green">Project cancellations</h3>
              <p className="mt-2 leading-relaxed">
                If you choose to cancel your project before work has begun, any
                payments made beyond the non-refundable retainer may be refunded.
                If work has already started, payments are non-refundable and will
                be applied toward services completed up to the date of cancellation.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-brand-green">
                Bridal assistance services
              </h3>
              <p className="mt-2 leading-relaxed">
                For hourly or ongoing support services, clients are responsible for
                payment for all hours worked prior to cancellation. Unused prepaid
                hours may be refunded at the discretion of By The Bride Co.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-brand-green">Final weeks support</h3>
              <p className="mt-2 leading-relaxed">
                Due to the time reserved and preparation required, Final Weeks
                Support services are non-refundable once work has begun.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-brand-green">Client satisfaction</h3>
              <p className="mt-2 leading-relaxed">
                If concerns arise during your project, please contact us as soon as
                possible. We are committed to providing thoughtful, high-quality
                support and will make reasonable efforts to address any issues.
              </p>
              <p className="mt-2 leading-relaxed">
                By booking services with By The Bride Co., you acknowledge and agree
                to this refund and cancellation policy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
