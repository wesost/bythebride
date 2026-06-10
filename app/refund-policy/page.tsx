import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation policy for By The Bride Co. wedding planning support services.",
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-green/60">
        Policies
      </p>
      <h1 className="mt-3 font-serif text-5xl text-brand-green">
        Refund &amp; cancellation policy
      </h1>

      <div className="mt-10 space-y-8 text-brand-green/80">
        <div>
          <h2 className="font-serif text-2xl text-brand-green">Refund policy</h2>
          <p className="mt-4 leading-relaxed">
            At By The Bride Co., each service is thoughtfully customized to your
            unique wedding and planning needs. For this reason, all retainers are
            non-refundable. Any payments made beyond the retainer may be refunded
            if services have not yet begun. Once work has started, payments are
            non-refundable.
          </p>
          <p className="mt-4 leading-relaxed">
            We are committed to providing exceptional support and encourage clients
            to reach out with any questions or concerns throughout the planning
            process.
          </p>
        </div>

        <div>
          <p className="leading-relaxed">
            At By The Bride Co., we reserve time specifically for each client and
            begin preparing for your project upon booking. Because our services are
            customized and time-based, the following policy applies:
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-brand-green">Booking retainer</h2>
          <p className="mt-4 leading-relaxed">
            A non-refundable retainer is required to secure your booking and reserve
            space on our calendar. The retainer compensates for consultation time,
            planning, scheduling, and preparation and is not refundable under any
            circumstances.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-brand-green">
            Project cancellations
          </h2>
          <p className="mt-4 leading-relaxed">
            If you choose to cancel your project before work has begun, any payments
            made beyond the non-refundable retainer may be refunded. If work has
            already started, payments are non-refundable and will be applied toward
            services completed up to the date of cancellation.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-brand-green">
            Bridal assistance services
          </h2>
          <p className="mt-4 leading-relaxed">
            For hourly or ongoing support services, clients are responsible for
            payment for all hours worked prior to cancellation. Unused prepaid hours
            may be refunded at the discretion of By The Bride Co.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-brand-green">
            Final weeks support
          </h2>
          <p className="mt-4 leading-relaxed">
            Due to the time reserved and preparation required, Final Weeks Support
            services are non-refundable once work has begun.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-brand-green">Client satisfaction</h2>
          <p className="mt-4 leading-relaxed">
            If concerns arise during your project, please contact us as soon as
            possible. We are committed to providing thoughtful, high-quality support
            and will make reasonable efforts to address any issues.
          </p>
          <p className="mt-4 leading-relaxed">
            By booking services with By The Bride Co., you acknowledge and agree to
            this refund and cancellation policy.
          </p>
        </div>
      </div>
    </div>
  );
}
