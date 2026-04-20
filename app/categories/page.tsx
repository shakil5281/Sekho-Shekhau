import Link from "next/link";
import { 
  Book, 
  Code, 
  FlaskConical, 
  Glasses, 
  GraduationCap,
  HeartPulse, 
  History, 
  Lightbulb, 
  Music, 
  PenTool, 
  Rocket, 
  Search, 
  Stethoscope, 
  Trophy 
} from "lucide-react";
import { categories } from "@/lib/books-data";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const categoryIcons: Record<string, any> = {
  "Fiction": Book,
  "Sci-Fi": Rocket,
  "Mystery": Search,
  "Academic": GraduationCap,
  "Engineering": PenTool,
  "Medical": Stethoscope,
  "Programming": Code,
  "Self-Help": Lightbulb,
  "Business": Trophy,
  "Biography": Glasses,
  "History": History,
};



export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4 bg-sky-500/5 text-sky-600 border-sky-500/20 px-6 py-1.5 rounded-full uppercase tracking-widest text-[10px] font-bold">Explore Genres</Badge>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            বইয়ের ক্যাটাগরি তালিকা
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            আপনার পছন্দের বিষয় অনুযায়ী সব ধরণের বই খুঁজে নিন। আমরা সব একাডেমিক এবং নন-একাডেমিক ক্যাটাগরি কভার করি।
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((cat, i) => {
          const Icon = categoryIcons[cat] || Book;
          return (
            <Reveal key={cat} delayMs={i * 50}>
              <Link href={`/browse?category=${cat.toLowerCase()}`}>
                <Card className="group h-full hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-2 transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className="size-16 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      <Icon className="size-8" />
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-sky-600 transition-colors">{cat}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cat} বিষয়ের সেরা সব বই এবং রিসোর্স ব্রাউজ করুন।
                    </p>
                  </CardContent>
                  <div className="h-1 w-0 bg-sky-500 transition-all duration-500 group-hover:w-full" />
                </Card>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
