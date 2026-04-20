"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { getBookBySlug } from "@/lib/books-data";
import { BookCover } from "@/components/book-cover";
import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";

export default function CartPage() {
  const { lines, setQuantity, remove, clear } = useCart();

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

  const subtotal = rows.reduce(
    (n, r) => n + r.book.price * r.quantity,
    0
  );
  const shipping = rows.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Your cart
        </h1>
        <p className="mt-2 text-muted-foreground">
          Review items before checkout. Prices include seller listing; shipping
          added at checkout.
        </p>
      </Reveal>

      {rows.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed bg-muted/30 px-6 py-16 text-center animate-fade-in">
          <p className="font-medium">Your cart is empty.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Discover something you will love on the browse page.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/browse">Browse books</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          <ul className="space-y-4">
            {rows.map(({ book, quantity, slug }, i) => (
              <Reveal key={slug} delayMs={i * 50}>
                <li className="flex gap-4 rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md">
                  <div className="w-20 shrink-0">
                    <BookCover book={book} className="shadow-none ring-0" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/books/${book.slug}`}
                      className="font-heading font-semibold hover:underline"
                    >
                      {book.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                    <p className="mt-2 text-sm tabular-nums">
                      TK. {book.price.toFixed(2)} each
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() =>
                          setQuantity(slug, quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </Button>
                      <span className="w-8 text-center text-sm tabular-nums">
                        {quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() =>
                          setQuantity(slug, quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => remove(slug)}
                    >
                      <Trash2 className="size-4" />
                      Remove
                    </Button>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Separator />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">TK. {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping (est.)</span>
              <span className="tabular-nums">TK. {shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span className="tabular-nums">TK. {total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full px-8" asChild>
              <Link href="/checkout">Proceed to checkout</Link>
            </Button>
            <Button variant="outline" onClick={() => clear()}>
              Clear cart
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
