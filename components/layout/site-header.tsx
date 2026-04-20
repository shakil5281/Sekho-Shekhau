"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookMarked,
  Menu,
  Search,
  ShoppingCart,
  Store,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useCart } from "@/components/cart/cart-context";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/browse", label: "মার্কেটপ্লেস" },
  { href: "/categories", label: "ক্যাটাগরি" },
  { href: "/courses", label: "কোর্স" },
  { href: "/requests", label: "রিকোয়েস্ট" },
  { href: "/sell", label: "বিক্রি করুন" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent bg-background/80 backdrop-blur-md transition-[box-shadow,border-color] duration-300",
        scrolled && "border-border shadow-sm"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(100%,20rem)]">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 font-heading">
                <BookMarked className="size-5 text-primary" />
                Shelfwise
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 py-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                    pathname === item.href && "bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Separator className="my-2" />
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Dashboard
              </Link>
              <Link
                href="/account"
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Account
              </Link>
              <Link
                href="/faq"
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                FAQ
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight transition-opacity hover:opacity-90"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Store className="size-4" />
          </span>
          <span className="hidden sm:inline">Shelfwise</span>
        </Link>

        <div className="hidden min-w-0 flex-1 px-4 md:block md:max-w-md lg:max-w-lg">
          <label className="relative block">
            <span className="sr-only">Search books</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              readOnly
              placeholder="Search title, author, ISBN…"
              className="h-9 cursor-pointer bg-muted/50 pl-9 transition-shadow hover:bg-muted"
              onFocus={() => {
                window.location.href = "/browse";
              }}
            />
          </label>
        </div>

        <nav className="ml-auto hidden items-center gap-0.5 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "text-muted-foreground",
                  pathname === item.href && "bg-muted text-foreground"
                )}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <ThemeToggle />
          <Button variant="ghost" size="icon-sm" className="hidden sm:inline-flex" asChild title="Dashboard">
            <Link href="/dashboard" aria-label="Dashboard">
              <BookMarked className="size-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon-sm" className="hidden sm:inline-flex" asChild>
            <Link href="/account" aria-label="Account">
              <UserRound className="size-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon-sm" className="relative" asChild>
            <Link href="/cart" aria-label="Shopping cart">
              <ShoppingCart className="size-4" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>

      <div className="border-t border-border/60 px-4 pb-3 md:hidden">
        <label className="relative block">
          <span className="sr-only">Search books</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            readOnly
            placeholder="Search…"
            className="h-9 cursor-pointer bg-muted/50 pl-9"
            onFocus={() => {
              window.location.href = "/browse";
            }}
          />
        </label>
      </div>
    </header>
  );
}
