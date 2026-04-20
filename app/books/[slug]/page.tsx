import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, getBookBySlug } from "@/lib/books-data";
import { BookCover } from "@/components/book-cover";
import { BookDetailActions } from "./book-detail-actions";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Reveal } from "@/components/reveal";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return { title: "Book" };
  return {
    title: book.title,
    description: book.description.slice(0, 160),
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/browse">Browse</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="max-w-[12rem] truncate">
                {book.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Reveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-12">
        <Reveal delayMs={60}>
          <div className="mx-auto w-full max-w-[280px] lg:mx-0">
            <BookCover book={book} className="shadow-lg" />
          </div>
        </Reveal>

        <div className="min-w-0 space-y-6">
          <Reveal delayMs={100}>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{book.category}</Badge>
              <Badge variant="outline">{book.condition}</Badge>
              <Badge variant="outline">{book.language}</Badge>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {book.title}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              by{" "}
              <span className="text-foreground">{book.author}</span>
            </p>
            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-heading text-3xl font-semibold tabular-nums">
                TK. {book.price.toFixed(2)}
              </span>
              {book.originalPrice != null && (
                <span className="text-lg text-muted-foreground line-through tabular-nums">
                  TK. {book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <dl className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide">ISBN</dt>
                <dd className="font-mono text-foreground">{book.isbn}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide">Year</dt>
                <dd className="text-foreground">{book.year}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide">Pages</dt>
                <dd className="text-foreground">{book.pages}</dd>
              </div>
            </dl>
          </Reveal>

          <BookDetailActions book={book} />

          <p className="text-xs text-muted-foreground">
            Listed by an independent seller.{" "}
            <Link href="/faq" className="underline hover:text-foreground">
              Learn about returns
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
