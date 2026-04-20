import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Book } from "@/lib/books-data";

export function BookCover({
  book,
  className,
}: {
  book: Pick<Book, "title" | "coverGradient">;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[2/3] w-full items-end justify-start overflow-hidden rounded-lg bg-gradient-to-br p-4 text-white shadow-inner ring-1 ring-black/10 dark:ring-white/10",
        book.coverGradient,
        className
      )}
    >
      <BookOpen
        className="absolute right-3 top-3 size-8 opacity-30"
        aria-hidden
      />
      <p className="line-clamp-4 font-heading text-sm font-semibold leading-snug tracking-tight drop-shadow-sm">
        {book.title}
      </p>
    </div>
  );
}
