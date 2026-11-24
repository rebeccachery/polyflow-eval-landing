import { ContactForm } from "@/components/forms/ContactForm";
import { Placeholder } from "@/components/ui/Placeholder";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { bookingUrl } from "@/lib/env";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22 lg:flex-row lg:gap-14"
    >
      <div className="flex w-full min-w-0 flex-1 lg:basis-[380px] flex-col gap-4">
        <h2 className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
          Find out where your model stands.
        </h2>
        <p className="text-lg leading-[1.6] text-body-muted">
          Tell us what you&rsquo;re evaluating. We&rsquo;ll reply within{" "}
          <Placeholder note="Reply time; Rebecca to confirm">two business days</Placeholder>{" "}
          with what we can test and how long it takes.
        </p>
        <TrackedLink href={bookingUrl} className="text-base font-semibold">
          Or book a 20-minute call →
        </TrackedLink>
      </div>
      <ContactForm />
    </section>
  );
}
