"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getBookBySlug } from "@/lib/books-data";
import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, clear } = useCart();
  const [busy, setBusy] = React.useState(false);

  const rows = lines
    .map((l) => {
      const book = getBookBySlug(l.slug);
      if (!book) return null;
      return { ...l, book };
    })
    .filter(Boolean) as Array<{
      slug: string;
      quantity: number;
      book: NonNullable<ReturnType<typeof getBookBySlug>>;
    }>;

  const subtotal = rows.reduce((n, r) => n + r.book.price * r.quantity, 0);
  const shipping = rows.length > 0 ? 4.99 : 0;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (rows.length === 0) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    clear();
    toast.success("Order placed! (demo — no payment was processed.)");
    setBusy(false);
    router.push("/");
  }

  if (rows.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <h1 className="font-heading text-2xl font-semibold">Checkout</h1>
        <p className="mt-3 text-muted-foreground">
          Your cart is empty. Add books before checking out.
        </p>
        <Button className="mt-8" asChild>
          <Link href="/browse">Browse books</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Checkout
        </h1>
        <p className="mt-2 text-muted-foreground">
          Demo checkout — fill the form to simulate placing an order.
        </p>
      </Reveal>

      <form
        onSubmit={onSubmit}
        className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start"
      >
        <div className="space-y-8 rounded-xl border bg-card p-6 shadow-sm">
          <div>
            <h2 className="font-heading text-lg font-semibold">Contact</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="first">First name</Label>
                <Input id="first" name="first" required autoComplete="given-name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last">Last name</Label>
                <Input id="last" name="last" required autoComplete="family-name" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold">Shipping address</h2>
            <div className="mt-4 grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="line1">Address line 1</Label>
                <Input id="line1" name="line1" required autoComplete="address-line1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="line2">Address line 2 (optional)</Label>
                <Input id="line2" name="line2" autoComplete="address-line2" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" required autoComplete="address-level2" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postal">Postal code</Label>
                  <Input id="postal" name="postal" required autoComplete="postal-code" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select name="country" defaultValue="us" required>
                  <SelectTrigger id="country" className="w-full">
                    <SelectValue placeholder="Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold">Payment (demo)</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              No real card data is collected. This is a UI demonstration.
            </p>
            <div className="mt-4 grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="card">Card number</Label>
                <Input
                  id="card"
                  name="card"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  autoComplete="cc-number"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" name="exp" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" name="cvc" placeholder="123" />
                </div>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full rounded-full sm:w-auto"
            disabled={busy}
          >
            {busy ? "Placing order…" : `Pay TK. ${total.toFixed(2)}`}
          </Button>
        </div>

        <aside className="rounded-xl border bg-muted/30 p-6 lg:sticky lg:top-24">
          <h2 className="font-heading text-lg font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {rows.map((r) => (
              <li key={r.slug} className="flex justify-between gap-4">
                <span className="min-w-0 truncate">
                  {r.book.title}{" "}
                  <span className="text-muted-foreground">×{r.quantity}</span>
                </span>
                <span className="shrink-0 tabular-nums">
                  TK. {(r.book.price * r.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <Separator className="my-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">TK. {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="tabular-nums">TK. {shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (est.)</span>
              <span className="tabular-nums">TK. {tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold">
              <span>Total</span>
              <span className="tabular-nums">TK. {total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
