import Link from "next/link";
import { Reveal } from "@/components/reveal";

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Shipping & returns
        </h1>
        <p className="mt-2 text-muted-foreground">
          Policies for the Shelfwise demo storefront.
        </p>
      </Reveal>

      <div className="mt-10 space-y-2 text-base leading-relaxed">
        <Reveal delayMs={60}>
          <h2 className="font-heading text-xl font-semibold">Shipping</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            <li>
              Orders ship within 2 business days from when payment clears.
            </li>
            <li>
              Standard delivery is typically 3–7 days; tracking is provided when
              available.
            </li>
            <li>
              Shipping costs are estimated at checkout based on weight and
              destination.
            </li>
          </ul>
        </Reveal>

        <Reveal delayMs={120}>
          <h2 className="mt-10 font-heading text-xl font-semibold">Returns</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            <li>
              If an item is not as described, contact support within 14 days of
              delivery.
            </li>
            <li>
              We may offer a return label or partial refund depending on the
              situation.
            </li>
            <li>
              Change-of-mind returns may not apply to second-hand goods—see FAQ.
            </li>
          </ul>
        </Reveal>

        <Reveal delayMs={180}>
          <p className="mt-10 text-sm text-muted-foreground">
            Questions?{" "}
            <Link href="/contact" className="text-foreground underline">
              Contact us
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </div>
  );
}
