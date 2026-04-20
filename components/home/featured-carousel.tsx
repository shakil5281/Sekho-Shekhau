"use client";

import Link from "next/link";
import { books } from "@/lib/books-data";
import { BookCover } from "@/components/book-cover";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const featured = books.slice(0, 6);

export function FeaturedCarousel({ className }: { className?: string }) {
  return (
    <div className={cn("relative px-2 md:px-8", className)}>
      <Carousel
        opts={{ align: "start", loop: true }}
        className="w-full"
      >
        <CarouselContent className="-ml-3">
          {featured.map((book) => (
            <CarouselItem
              key={book.slug}
              className="pl-3 md:basis-1/2 lg:basis-1/3"
            >
              <Link
                href={`/books/${book.slug}`}
                className="group block overflow-hidden rounded-xl border bg-card/90 p-4 shadow-sm ring-1 ring-border/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
                  <BookCover book={book} className="max-w-[140px]" />
                  <div className="flex min-w-0 flex-col justify-center gap-2">
                    <p className="font-heading text-lg font-semibold leading-tight group-hover:underline">
                      {book.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                    <p className="text-xl font-semibold tabular-nums">
                      TK. {book.price.toFixed(2)}
                    </p>
                    <span className="mt-2 inline-flex text-sm font-medium text-primary group-hover:underline">
                      View details
                    </span>
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 hidden sm:flex" />
        <CarouselNext className="right-0 hidden sm:flex" />
      </Carousel>
    </div>
  );
}
