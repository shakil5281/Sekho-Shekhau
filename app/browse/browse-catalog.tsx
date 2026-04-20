"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { books, categories, type Book } from "@/lib/books-data";
import { BookCard } from "@/components/book-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const maxPriceDefault = Math.ceil(Math.max(...books.map((b) => b.price)));

const ITEMS_PER_PAGE = 6;

function filterBooks(
  q: string,
  category: string,
  maxPrice: number,
  conditions: Set<string>
): Book[] {
  const term = q.trim().toLowerCase();
  return books.filter((b) => {
    if (category && category !== "all" && b.category.toLowerCase() !== category.toLowerCase()) return false;
    if (b.price > maxPrice) return false;
    if (conditions.size > 0 && !conditions.has(b.condition)) return false;
    if (!term) return true;
    return (
      b.title.toLowerCase().includes(term) ||
      b.author.toLowerCase().includes(term) ||
      b.isbn.includes(term)
    );
  });
}

export function BrowseCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [category, setCategory] = React.useState(
    searchParams.get("category") ?? "all"
  );
  const [maxPrice, setMaxPrice] = React.useState(maxPriceDefault);
  const [conds, setConds] = React.useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = React.useState(1);

  React.useEffect(() => {
    setQ(searchParams.get("q") ?? "");
    setCategory(searchParams.get("category") ?? "all");
    setCurrentPage(1);
  }, [searchParams]);

  const syncUrl = React.useCallback(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (category && category !== "all") p.set("category", category);
    const qs = p.toString();
    router.replace(qs ? `/browse?${qs}` : "/browse", { scroll: false });
  }, [q, category, router]);

  const filtered = React.useMemo(
    () => filterBooks(q, category, maxPrice, conds),
    [q, category, maxPrice, conds]
  );

  const paginated = React.useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const toggleCond = (c: string) => {
    setConds((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
    setCurrentPage(1);
  };

  const conditionOptions = ["Like new", "Very good", "Good", "Acceptable"];

  const filtersPanel = (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-4">
        <Label htmlFor="browse-q" className="text-sm font-bold uppercase tracking-widest text-muted-foreground/80">Search Directory</Label>
        <div className="relative group">
           <Input
            id="browse-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Title, author, ISBN..."
            className="h-12 bg-muted/30 border-none ring-1 ring-border focus:ring-2 focus:ring-primary/20 transition-all rounded-xl pl-4"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground/80">Quick Categories</Label>
        <div className="grid grid-cols-1 gap-2">
            {["all", ...categories].slice(0, 8).map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCategory(c);
                  setCurrentPage(1);
                }}
                className={cn(
                  "flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-all",
                  category === c 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 font-bold" 
                    : "hover:bg-muted/80 text-muted-foreground"
                )}
              >
                <span className="capitalize">{c}</span>
                {category === c && <div className="size-1.5 rounded-full bg-white animate-pulse" />}
              </button>
            ))}
        </div>
      </div>

      <div className="space-y-6 bg-muted/30 p-6 rounded-2xl border border-border/50 shadow-inner">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground/80">Max Budget</Label>
            <span className="px-3 py-1 bg-white dark:bg-background rounded-full text-xs font-bold shadow-sm border">
               TK. {maxPrice.toFixed(0)}
            </span>
          </div>
          <Slider
            value={[maxPrice]}
            min={0}
            max={maxPriceDefault}
            step={5}
            onValueChange={(v) => {
              setMaxPrice(v[0] ?? maxPriceDefault);
              setCurrentPage(1);
            }}
            className="py-2"
          />
        </div>

        <div className="space-y-4">
          <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground/80">Quality Control</Label>
          <div className="space-y-3">
            {conditionOptions.map((c) => (
              <div key={c} className="flex items-center space-x-3 group cursor-pointer" onClick={() => toggleCond(c)}>
                <Checkbox
                  checked={conds.has(c)}
                  className="rounded-md border-muted-foreground/30 data-[state=checked]:bg-sky-600"
                />
                <span className={cn(
                  "text-sm transition-colors",
                  conds.has(c) ? "font-bold text-foreground" : "text-muted-foreground group-hover:text-foreground"
                )}>
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button 
          type="button" 
          onClick={syncUrl}
          className="w-full h-12 rounded-xl bg-sky-900 dark:bg-sky-800 hover:bg-sky-950 font-bold shadow-lg shadow-sky-900/10"
        >
          Update Search
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full h-12 rounded-xl border-dashed hover:bg-muted font-bold"
          onClick={() => {
            setQ("");
            setCategory("all");
            setMaxPrice(maxPriceDefault);
            setConds(new Set());
            setCurrentPage(1);
            router.replace("/browse", { scroll: false });
          }}
        >
          Reset All
        </Button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="outline" className="mb-2 bg-sky-500/5 text-sky-600 border-sky-500/20 px-4 py-1">মার্কেটপ্লেস</Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              বই কালেকশন ব্রাউজ করুন
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {filtered.length} টি বই পাওয়া গেছে — আপনার পছন্দের ক্যাটাগরি এবং বাজেট অনুযায়ী খুঁজুন।
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-muted/40 p-2 rounded-2xl border">
             <div className="p-2 px-4 rounded-xl bg-background text-xs font-bold text-muted-foreground shadow-sm">
                পেজ {currentPage} / {totalPages || 1}
             </div>
             <div className="flex gap-1">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  className="rounded-lg"
                >
                  <ArrowRight className="size-4 rotate-180" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                  className="rounded-lg"
                >
                  <ArrowRight className="size-4" />
                </Button>
             </div>
          </div>
        </div>
      </Reveal>

      <div className="flex flex-col gap-10 lg:flex-row">
        <aside className="hidden w-80 shrink-0 lg:block">
           <div className="sticky top-24">
              {filtersPanel}
           </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2 lg:hidden h-12 rounded-xl px-6 border-2 font-bold">
                  <SlidersHorizontal className="size-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100%,24rem)] px-6">
                <SheetHeader className="mb-8">
                  <SheetTitle className="font-heading text-2xl text-left">বই ফিল্টার করুন</SheetTitle>
                </SheetHeader>
                <div className="pb-10">{filtersPanel}</div>
              </SheetContent>
            </Sheet>
            
            <div className="flex-1 max-w-lg lg:hidden">
                <div className="relative">
                  <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/50" />
                  <Input
                    className="h-12 pl-12 rounded-xl bg-muted/40 border-none ring-1 ring-border"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search titles..."
                  />
                </div>
            </div>
          </div>

          <div
            className={cn(
              "grid gap-8 sm:grid-cols-2",
              filtered.length === 0 ? "lg:grid-cols-1" : "xl:grid-cols-3"
            )}
          >
            {filtered.length === 0 ? (
              <Reveal>
                <div className="rounded-[2.5rem] border-2 border-dashed bg-muted/20 px-6 py-24 text-center lg:col-span-full">
                  <div className="mx-auto size-20 rounded-full bg-muted flex items-center justify-center mb-6">
                     <SlidersHorizontal className="size-8 text-muted-foreground/30" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">কোনো বই পাওয়া যায়নি</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto mb-8">
                    আপনার ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন অথবা ব্রাউজ ক্যাটাগরি রিসেট করুন।
                  </p>
                  <Button
                    className="rounded-full px-10 h-12 font-bold"
                    variant="secondary"
                    type="button"
                    onClick={() => {
                      setQ("");
                      setCategory("all");
                      setMaxPrice(maxPriceDefault);
                      setConds(new Set());
                      setCurrentPage(1);
                      router.replace("/browse", { scroll: false });
                    }}
                  >
                    সব ফিল্টার রিসেট করুন
                  </Button>
                </div>
              </Reveal>
            ) : (
              paginated.map((book, i) => (
                <Reveal key={book.slug} delayMs={Math.min(i * 50, 400)}>
                  <BookCard book={book} />
                </Reveal>
              ))
            )}
          </div>

          {/* Pagination UI Bottom */}
          {totalPages > 1 && (
            <div className="mt-16 flex justify-center gap-2">
               <Button 
                variant="outline" 
                size="sm" 
                className="rounded-xl px-4 h-10 font-bold"
                disabled={currentPage === 1}
                onClick={() => {
                  setCurrentPage(p => Math.max(1, p - 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
               >
                 Previous
               </Button>
               {Array.from({ length: totalPages }).map((_, i) => (
                 <Button
                    key={i}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "size-10 rounded-xl font-bold border-none ring-1 ring-border shadow-sm transition-all",
                      currentPage === i + 1 ? "bg-sky-600 shadow-sky-600/20 scale-110" : "hover:bg-muted"
                    )}
                    onClick={() => {
                      setCurrentPage(i + 1)
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                 >
                   {i + 1}
                 </Button>
               ))}
               <Button 
                variant="outline" 
                size="sm" 
                className="rounded-xl px-4 h-10 font-bold"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setCurrentPage(p => p + 1)
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
               >
                 Next
               </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

