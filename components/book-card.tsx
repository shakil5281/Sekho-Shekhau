"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Book } from "@/lib/books-data";
import { BookCover } from "@/components/book-cover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/components/cart/cart-context";
import { cn } from "@/lib/utils";

export function BookCard({
  book,
  className,
  style,
}: {
  book: Book;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { add } = useCart();

  return (
    <Card
      className={cn(
        "group overflow-hidden border-border/80 bg-card/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
      style={style}
    >
      <Link href={`/books/${book.slug}`} className="block outline-none">
        <CardContent className="p-0">
          <div className="relative p-4 pb-0">
            <BookCover book={book} />
            {book.originalPrice != null && (
              <Badge
                className="absolute left-6 top-6 bg-background/90 text-foreground backdrop-blur-sm"
                variant="secondary"
              >
                Save
              </Badge>
            )}
          </div>
          <div className="space-y-1 p-4 pt-3">
            <p className="line-clamp-1 font-heading text-base font-semibold tracking-tight">
              {book.title}
            </p>
            <p className="text-sm text-muted-foreground">{book.author}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Badge variant="outline" className="font-normal">
                {book.condition}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {book.category}
              </span>
            </div>
          </div>
        </CardContent>
      </Link>
      <CardFooter className="flex items-center justify-between gap-2 border-t bg-muted/30 px-4 py-3">
        <div>
          <p className="font-heading text-lg font-semibold tabular-nums">
            TK. {book.price.toFixed(2)}
          </p>
          {book.originalPrice != null && (
            <p className="text-xs text-muted-foreground line-through">
              TK. {book.originalPrice.toFixed(2)}
            </p>
          )}
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          onClick={(e) => {
            e.preventDefault();
            add(book.slug, 1);
          }}
        >
          <ShoppingBag className="size-3.5" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
