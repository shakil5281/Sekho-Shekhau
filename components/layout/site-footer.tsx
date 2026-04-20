import Link from "next/link";
import { BookMarked, MessageCircle, Send, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { categories } from "@/lib/books-data";

const shop = [
  { href: "/browse", label: "All books" },
  {
    href: `/browse?category=${encodeURIComponent("Fiction")}`,
    label: "Fiction",
  },
  {
    href: `/browse?category=${encodeURIComponent(categories[1])}`,
    label: "Sci‑Fi",
  },
  { href: "/sell", label: "Sell a book" },
];

const support = [
  { href: "/shipping", label: "Shipping" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const company = [
  { href: "/about", label: "About us" },
  { href: "/account", label: "Account" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-heading text-lg font-semibold">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <BookMarked className="size-4" />
              </span>
              Shelfwise
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Curated second-hand books, fairly priced. Browse thousands of
              titles from trusted sellers—ship nationwide.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon-sm" className="rounded-full" asChild>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Social">
                  <Share2 className="size-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon-sm" className="rounded-full" asChild>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Social">
                  <MessageCircle className="size-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon-sm" className="rounded-full" asChild>
                <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Social">
                  <Send className="size-4" />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <p className="font-heading font-semibold">Shop</p>
            <ul className="mt-4 space-y-2 text-sm">
              {shop.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-semibold">Support</p>
            <ul className="mt-4 space-y-2 text-sm">
              {support.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-heading font-semibold">Company</p>
            <ul className="space-y-2 text-sm">
              {company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <p className="text-xs font-medium text-muted-foreground">
                Newsletter
              </p>
              <form className="mt-2 flex gap-2" action="#" method="post">
                <Input
                  type="email"
                  placeholder="you@email.com"
                  className="h-9 flex-1"
                  aria-label="Email for newsletter"
                />
                <Button type="submit" size="sm">
                  Join
                </Button>
              </form>
            </div>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Shelfwise. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link href="/shipping" className="hover:text-foreground">
              Shipping policy
            </Link>
            <Link href="/faq" className="hover:text-foreground">
              Returns
            </Link>
            <span>Payments: Visa · Mastercard · PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
