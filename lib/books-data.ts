export type BookCondition = "Like new" | "Very good" | "Good" | "Acceptable";

export type Book = {
  slug: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  condition: BookCondition;
  category: string;
  isbn: string;
  description: string;
  pages: number;
  year: number;
  language: string;
  sellerNote: string;
  coverGradient: string;
};

export const categories = [
  "Fiction",
  "Sci-Fi",
  "Mystery",
  "Academic",
  "Engineering",
  "Medical",
  "Programming",
  "Self-Help",
  "Business",
  "Biography",
  "History",
] as const;

export const books: Book[] = [
  {
    slug: "the-night-circus",
    title: "The Night Circus",
    author: "Erin Morgenstern",
    price: 12.99,
    originalPrice: 24.0,
    condition: "Very good",
    category: "Fiction",
    isbn: "978-0307744432",
    description:
      "A spellbinding duel between two young magicians unfolds within a mysterious circus that appears at night. Atmospheric prose and lush imagery make this a modern fantasy favorite.",
    pages: 400,
    year: 2012,
    language: "English",
    sellerNote: "Spine lightly creased; pages clean with no markings.",
    coverGradient:
      "from-violet-600/90 to-fuchsia-700/80 dark:from-violet-500/80 dark:to-fuchsia-600/70",
  },
  {
    slug: "project-hail-mary",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 14.5,
    condition: "Like new",
    category: "Sci‑Fi",
    isbn: "978-0593135204",
    description:
      "A lone astronaut wakes with no memory and must save humanity. Clever science, humor, and heart—perfect for readers who loved The Martian.",
    pages: 496,
    year: 2021,
    language: "English",
    sellerNote: "Read once; dust jacket included and pristine.",
    coverGradient:
      "from-sky-600/90 to-indigo-800/80 dark:from-sky-500/80 dark:to-indigo-700/70",
  },
  {
    slug: "murder-on-the-orient-express",
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    price: 8.99,
    originalPrice: 15.99,
    condition: "Good",
    category: "Mystery",
    isbn: "978-0062693662",
    description:
      "Poirot solves a locked-room mystery aboard a snowbound train. A compact classic that defined the cozy detective genre.",
    pages: 288,
    year: 1934,
    language: "English",
    sellerNote: "Vintage paperback; yellowed edges, fully readable.",
    coverGradient:
      "from-amber-700/90 to-stone-800/80 dark:from-amber-600/70 dark:to-stone-700/70",
  },
  {
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    price: 11.0,
    condition: "Very good",
    category: "Non‑fiction",
    isbn: "978-0735211292",
    description:
      "Tiny changes, remarkable results. A practical framework for building good habits and breaking bad ones—backed by research and stories.",
    pages: 320,
    year: 2018,
    language: "English",
    sellerNote: "Highlighting on a few early pages only.",
    coverGradient:
      "from-emerald-600/90 to-teal-800/80 dark:from-emerald-500/70 dark:to-teal-700/70",
  },
  {
    slug: "the-lean-startup",
    title: "The Lean Startup",
    author: "Eric Ries",
    price: 9.5,
    condition: "Good",
    category: "Business",
    isbn: "978-0307887894",
    description:
      "How constant innovation creates radically successful businesses. Essential reading for founders and product teams.",
    pages: 336,
    year: 2011,
    language: "English",
    sellerNote: "Corners bumped; no missing pages.",
    coverGradient:
      "from-orange-600/90 to-rose-800/80 dark:from-orange-500/70 dark:to-rose-700/70",
  },
  {
    slug: "educated",
    title: "Educated",
    author: "Tara Westover",
    price: 10.99,
    condition: "Like new",
    category: "Biography",
    isbn: "978-0399590504",
    description:
      "A memoir of growing up in a survivalist family and the pursuit of education against impossible odds.",
    pages: 352,
    year: 2018,
    language: "English",
    sellerNote: "Gift-quality copy.",
    coverGradient:
      "from-rose-600/90 to-neutral-800/80 dark:from-rose-500/70 dark:to-neutral-700/70",
  },
  {
    slug: "charlottes-web",
    title: "Charlotte's Web",
    author: "E. B. White",
    price: 6.5,
    condition: "Good",
    category: "Kids",
    isbn: "978-0064400556",
    description:
      "A tender story of friendship between a pig named Wilbur and a spider named Charlotte. Beloved by generations.",
    pages: 192,
    year: 1952,
    language: "English",
    sellerNote: "Illustrated edition; minor wear on cover.",
    coverGradient:
      "from-lime-600/85 to-emerald-800/75 dark:from-lime-500/70 dark:to-emerald-700/65",
  },
  {
    slug: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 7.25,
    originalPrice: 12.0,
    condition: "Very good",
    category: "Classics",
    isbn: "978-0141439518",
    description:
      "Elizabeth Bennet and Mr. Darcy navigate pride, prejudice, and society in one of literature's most celebrated romances.",
    pages: 432,
    year: 1813,
    language: "English",
    sellerNote: "Penguin Classics; light pencil notes in margins.",
    coverGradient:
      "from-fuchsia-700/85 to-purple-900/80 dark:from-fuchsia-600/70 dark:to-purple-800/70",
  },
  {
    slug: "dune",
    title: "Dune",
    author: "Frank Herbert",
    price: 13.0,
    condition: "Good",
    category: "Sci‑Fi",
    isbn: "978-0441172719",
    description:
      "Epic science fiction on the desert planet Arrakis—politics, ecology, and destiny at galactic scale.",
    pages: 688,
    year: 1965,
    language: "English",
    sellerNote: "Mass market paperback; some spine roll.",
    coverGradient:
      "from-amber-600/90 to-orange-950/85 dark:from-amber-500/75 dark:to-orange-900/75",
  },
  {
    slug: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 12.0,
    condition: "Very good",
    category: "Non‑fiction",
    isbn: "978-0062316110",
    description:
      "A brief history of humankind—from foragers to empires—big ideas told with clarity and wit.",
    pages: 464,
    year: 2015,
    language: "English",
    sellerNote: "Hardcover; jacket has small shelf wear.",
    coverGradient:
      "from-cyan-700/85 to-blue-950/80 dark:from-cyan-600/70 dark:to-blue-900/75",
  },
  {
    slug: "the-hobbit",
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    price: 9.99,
    condition: "Good",
    category: "Classics",
    isbn: "978-0547928227",
    description:
      "Bilbo Baggins joins Gandalf and thirteen dwarves on a quest to reclaim treasure guarded by the dragon Smaug.",
    pages: 300,
    year: 1937,
    language: "English",
    sellerNote: "Map intact; cover art slightly faded.",
    coverGradient:
      "from-emerald-800/90 to-amber-900/75 dark:from-emerald-700/75 dark:to-amber-800/70",
  },
  {
    slug: "gone-girl",
    title: "Gone Girl",
    author: "Gillian Flynn",
    price: 8.0,
    condition: "Like new",
    category: "Mystery",
    isbn: "978-0307588371",
    description: "A marriage gone wrong becomes a media sensation. Twisty, dark, and impossible to put down.",
    pages: 432,
    year: 2012,
    language: "English",
    sellerNote: "Unread remainder mark on bottom edge.",
    coverGradient: "from-neutral-700/90 to-red-950/80 dark:from-neutral-600/75 dark:to-red-900/70",
  },
  {
    slug: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 25.50,
    condition: "Like new",
    category: "Programming",
    isbn: "978-0132350884",
    description: "A handbook of agile software craftsmanship. Learn to write code that is easy to read and maintain.",
    pages: 464,
    year: 2008,
    language: "English",
    sellerNote: "Minimal wear, perfect for students.",
    coverGradient: "from-blue-600 to-indigo-900",
  },
  {
    slug: "fundamentals-of-physics",
    title: "Fundamentals of Physics",
    author: "Halliday & Resnick",
    price: 45.00,
    condition: "Very good",
    category: "Academic",
    isbn: "978-1118230718",
    description: "The gold standard in introductory physics. Comprehensive coverage of all major topics.",
    pages: 1200,
    year: 2013,
    language: "English",
    sellerNote: "Some highlighting on chapter 3, otherwise perfect.",
    coverGradient: "from-emerald-700 to-teal-950",
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBooksByCategory(category: string): Book[] {
  if (!category || category === "All") return books;
  return books.filter((b) => b.category === category);
}
