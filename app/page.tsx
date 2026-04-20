import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Library,
  MessageSquare,
  Sparkles,
  Store,
  TrendingUp,
} from "lucide-react";
import { books } from "@/lib/books-data";
import { courses } from "@/lib/courses-data";
import { BookCard } from "@/components/book-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const featuredPicks = books.slice(0, 4);
const featuredCourses = courses.slice(0, 3);

const pillars = [
  {
    title: "মার্কেটপ্লেস",
    description: "ব্যবহৃত এবং নতুন বই কিনুন বা বিক্রি করুন। আমাদের স্মার্ট প্রাইসিং সিস্টেম এবং ক্রেতা সুরক্ষা পাবেন নিশ্চিন্তে।",
    icon: Store,
    color: "bg-amber-500",
    href: "/browse",
    tag: "বিনিময়"
  },
  {
    title: "একাডেমি",
    description: "বিশেষজ্ঞদের কাছ থেকে নানা বিষয়ে কোর্স করুন। নিজের কোর্স তৈরি করে অন্যদের শেখানোর সুযোগ পান।",
    icon: GraduationCap,
    color: "bg-sky-600",
    href: "/courses",
    tag: "শিখুন"
  },
  {
    title: "ডিজিটাল লাইব্রেরি",
    description: "ই-বুক পড়ার দারুণ অভিজ্ঞতা। সাথে আছে নোট নেওয়া এবং হাইলাইট করার মতো আধুনিক টুলস।",
    icon: Library,
    color: "bg-emerald-600",
    href: "/dashboard/books",
    tag: "পড়ুন"
  },
];

export default function Home() {
  return (
    <div className="flex flex-col overflow-hidden font-sans">
      {/* Hero Section: The All-in-One Vision */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center border-b overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center bg-no-repeat transition-transform duration-[3000ms] hover:scale-110" 
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/95 dark:from-black/90 dark:via-black/70 dark:to-black/90 lg:bg-gradient-to-r lg:from-white/95 lg:via-white/60 lg:to-transparent lg:dark:from-black/95 lg:dark:via-black/50 lg:dark:to-transparent backdrop-blur-[1px]" />
        
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left animate-fade-up max-w-4xl">
            <Reveal>
              <Badge variant="secondary" className="mb-8 gap-2 px-6 py-2.5 rounded-full bg-sky-100 text-sky-700 border border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800 shadow-xl transition-all hover:scale-105 hover:bg-sky-200 dark:hover:bg-sky-900">
                <Sparkles className="size-4 animate-spin-slow" />
                <span className="font-bold text-xs uppercase tracking-widest">সব এক জায়গায় - শিক্ষার্থীদের সেরা প্লাটফর্ম</span>
              </Badge>
            </Reveal>
            <Reveal delayMs={100}>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-8">
                শিখুন। <span className="text-amber-500 drop-shadow-sm">বিনিময় করুন।</span> <br className="hidden sm:block" />
                <span className="text-sky-600 dark:text-sky-400 italic font-light relative inline-block mt-2">
                  এগিয়ে যান।
                  <span className="absolute -bottom-3 left-0 w-full h-3 bg-sky-200 dark:bg-sky-900/60 rounded-full blur-[4px] -z-10 animate-pulse" />
                </span>
              </h1>
            </Reveal>
            <Reveal delayMs={200}>
              <p className="max-w-xl text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-12">
                শেলফওয়াইজ এমন একটি প্লাটফর্ম যেখানে বেচাকেনার পাশাপাশি শেখার দারুণ সুযোগ রয়েছে।
                বই কেনাবেচা করুন, সেরা কোর্সগুলোতে যুক্ত হোন এবং আপনার পুরো শিক্ষা জীবনকে সাজিয়ে তুলুন।
              </p>
            </Reveal>
            <Reveal delayMs={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
                <Button size="lg" className="rounded-full px-12 text-lg h-16 w-full sm:w-auto bg-sky-600 hover:bg-sky-700 shadow-2xl shadow-sky-600/40 transition-all hover:-translate-y-1 hover:shadow-sky-600/60 font-bold" asChild>
                  <Link href="/courses">
                    শেখা শুরু করুন
                    <ArrowRight className="ml-2 size-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-12 text-lg h-16 w-full sm:text-foreground/80 sm:w-auto border-2 hover:bg-muted/50 transition-all hover:-translate-y-1 font-bold" asChild>
                  <Link href="/browse">মার্কেটপ্লেস দেখুন</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
        
        {/* Decorative elements for Desktop/XL */}
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-96 h-96 opacity-20 pointer-events-none">
           <div className="absolute inset-0 bg-sky-500 rounded-full blur-[120px] animate-pulse" />
           <div className="absolute top-1/4 right-1/4 size-32 bg-amber-500 rounded-full blur-[80px] animate-pulse delay-700" />
        </div>
      </section>

      {/* The Three Pillars Section */}
      <section className="relative mx-auto -mt-16 w-full max-w-6xl px-4 pb-24 z-10">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delayMs={100 + i * 100}>
              <Card className="h-full overflow-hidden border border-border/50 shadow-2xl shadow-black/5 backdrop-blur-2xl bg-background/80 hover:-translate-y-3 hover:shadow-sky-500/10 transition-all duration-500 group">
                <CardContent className="p-8">
                  <div className={`mb-6 flex size-14 items-center justify-center rounded-2xl ${pillar.color} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    <pillar.icon className="size-7" />
                  </div>
                  <Badge variant="outline" className="mb-4 uppercase text-[11px] tracking-wider py-1 px-3 border-muted-foreground/30">{pillar.tag}</Badge>
                  <h3 className="font-heading text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{pillar.title}</h3>
                  <p className="text-muted-foreground text-[15px] leading-relaxed mb-8">
                    {pillar.description}
                  </p>
                  <Link href={pillar.href} className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full">
                    বিস্তারিত জানুন <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Academy Feature: Trending Courses */}
      <section className="bg-muted/20 py-24 border-y relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 blur-[100px] rounded-full" />
        
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl text-sky-900 dark:text-sky-100 flex items-center gap-3">
                   একাডেমি: নতুন দক্ষতা শিখুন
                   <Sparkles className="size-6 text-sky-500 animate-pulse" />
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl">
                  অভিজ্ঞ শিক্ষকদের তৈরি করা দারুণ সব কোর্সে যুক্ত হয়ে আপনার ক্যারিয়ার গড়ুন।
                </p>
              </div>
              <Button variant="ghost" className="gap-2 font-bold group bg-background/50 backdrop-blur-sm border shadow-sm hover:shadow-md transition-all rounded-full px-6" asChild>
                <Link href="/courses">
                  সব কোর্স দেখুন <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
             {featuredCourses.map((course, i) => (
               <Reveal key={course.slug} delayMs={i * 100}>
                 <Link href={`/courses/${course.slug}`}>
                   <div className="overflow-hidden rounded-[2rem] border bg-background/60 backdrop-blur-md hover:bg-card hover:shadow-2xl hover:border-sky-500/30 transition-all duration-300 h-full flex flex-col group">
                      <div className={`aspect-video bg-gradient-to-br ${course.thumbnailGradient} p-6 flex flex-col justify-end relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                        <div className="relative flex items-center justify-center size-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white group-hover:scale-110 transition-transform duration-500">
                           <Video className="size-6" />
                        </div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col justify-between">
                        <div>
                          <Badge variant="secondary" className="mb-4 text-[11px] px-3 font-medium bg-secondary/60 text-secondary-foreground">{course.category}</Badge>
                          <h4 className="font-heading text-xl font-bold leading-relaxed line-clamp-2 group-hover:text-sky-600 transition-colors">{course.title}</h4>
                        </div>
                        <div className="mt-8 flex items-center justify-between border-t border-border/50 pt-4">
                          <span className="text-sm font-semibold text-muted-foreground">{course.instructor}</span>
                          <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">TK. {course.price}</span>
                        </div>
                      </div>
                   </div>
                 </Link>
               </Reveal>
             ))}
          </div>
        </div>
      </section>

      {/* Marketplace Picks */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between text-center sm:text-left">
            <div className="space-y-3">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                 মার্কেটপ্লেসের সেরা সংগ্রহ
              </h2>
              <p className="text-lg text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
                <TrendingUp className="size-5 text-amber-500" />
                খুব সহজে খুঁজে নিন প্রয়োজনীয় পাঠ্যবই ও অন্যান্য সংগ্রহ
              </p>
            </div>
            <Button variant="outline" className="rounded-full px-8 border-2 shadow-sm hover:shadow-md transition-shadow" asChild>
              <Link href="/browse">সব বই দেখুন</Link>
            </Button>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPicks.map((book, i) => (
            <Reveal key={book.slug} delayMs={i * 80}>
              <BookCard book={book} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* All-in-One Dashboard Showcase */}
      <section className="border-t bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-muted via-background to-sky-50/20 dark:from-muted/30 dark:via-background dark:to-sky-950/20 py-28 relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
             <Reveal>
               <div className="space-y-8">
                  <Badge className="bg-emerald-600/10 text-emerald-600 hover:bg-emerald-600/20 border-emerald-600/20 px-4 py-1.5 text-sm">আপনার নিজস্ব কন্ট্রোল সেন্টার</Badge>
                  <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl leading-snug">
                    একটি পোর্টাল। <br />
                    সবকিছুর সম্পূর্ণ নিয়ন্ত্রণ।
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                    আপনার কোর্স, বই বিক্রি এবং ক্রেতাদের সাথে মেসেজিং— সবকিছু একসাথে একটি শক্তিশালী ড্যাশবোর্ডে পরিচালনা করুন খুব সহজেই।
                  </p>
                  
                  <div className="space-y-8 pt-4">
                    {[
                      { title: "পার্সোনাল ই-লাইব্রেরি", icon: BookOpen, info: "আমাদের ফুল-স্ক্রিন রিডারের সাহায্যে বই পড়ুন এবং প্রয়োজনীয় অংশ নোট করুন।" },
                      { title: "সমন্বিত ইনবক্স", icon: MessageSquare, info: "বিক্রয় এবং সাপোর্ট নিয়ে ক্রেতাদের সাথে সরাসরি ইনবক্সে কথা বলুন।" },
                      { title: "স্মার্ট অ্যানালিটিক্স", icon: LayoutDashboard, info: "আপনার আয় এবং শেখার অগ্রগতি সরাসরি ট্র্যাক করুন।" },
                    ].map((feat, i) => (
                      <div key={i} className="flex gap-4 group">
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-lg border border-border/50 dark:bg-muted/40 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                          <feat.icon className="size-6 text-sky-600 group-hover:text-white transition-colors" />
                        </div>
                        <div className="pt-1">
                          <p className="font-bold text-xl mb-1">{feat.title}</p>
                          <p className="text-[15px] text-muted-foreground leading-relaxed">{feat.info}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Button size="lg" className="rounded-full px-10 h-14 bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-600/20 transition-transform hover:-translate-y-1 font-bold text-lg" asChild>
                      <Link href="/dashboard">ড্যাশবোর্ডে প্রবেশ করুন</Link>
                    </Button>
                  </div>
               </div>
             </Reveal>

             <Reveal delayMs={200}>
               <div className="relative group perspective-1000">
                 <div className="absolute -inset-8 bg-gradient-to-br from-sky-400/30 to-emerald-400/30 blur-[80px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                 <div className="relative rounded-[2.5rem] border border-white/20 bg-background/80 backdrop-blur-3xl p-10 shadow-2xl overflow-hidden aspect-square sm:aspect-[4/3] flex flex-col items-center justify-center text-center transform-gpu transition-all duration-700 hover:rotate-2 hover:scale-[1.02]">
                    <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent -z-10" />
                    
                    <div className="size-28 rounded-[2rem] bg-gradient-to-br from-sky-500 to-blue-700 text-white flex items-center justify-center mb-8 shadow-2xl shadow-sky-600/40 relative">
                       <LayoutDashboard className="size-14 animate-pulse duration-2000" />
                       <Sparkles className="absolute -top-3 -right-3 size-8 text-amber-300 animate-spin-slow" />
                    </div>
                    <h3 className="font-heading text-3xl font-bold mb-6">একীভূত অ্যাডমিন ভিউ</h3>
                    <div className="w-full max-w-xs space-y-4 opacity-70">
                       <div className="h-3 bg-muted-foreground/20 rounded-full w-full mx-auto" />
                       <div className="h-3 bg-muted-foreground/20 rounded-full w-3/4 mx-auto" />
                       <div className="h-3 bg-primary/20 rounded-full w-5/6 mx-auto" />
                    </div>
                    <Badge variant="outline" className="mt-10 px-4 py-1.5 backdrop-blur-md bg-background/50 border-white/20 text-xs">অ্যাডভান্সড ইন্টারফেস ইঞ্জিন</Badge>
                 </div>
               </div>
             </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[3.5rem] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-800 to-sky-950 p-12 md:p-20 text-center text-white shadow-2xl relative border border-sky-700/50">
             <div className="absolute top-0 right-0 size-96 bg-sky-400/20 blur-[120px]" />
             <div className="absolute bottom-0 left-0 size-96 bg-emerald-400/10 blur-[120px]" />
             
             <h2 className="relative text-white font-heading text-4xl font-bold tracking-tight sm:text-6xl mb-8 leading-tight">
                শিক্ষার্থীদের এই নতুন <br />
                বিপ্লবে যোগ দিন
             </h2>
             <p className="relative mx-auto text-sky-100/80 max-w-2xl text-xl mb-12 font-light leading-relaxed">
                পড়াশোনার ধরন বদলাতে এবং নতুন কিছু শিখতে প্রস্তুত? আজই আপনার শেলফওয়াইজ যাত্রা শুরু করুন এবং ভবিষ্যতের জন্য নিজেকে প্রস্তুত করুন।
             </p>
             <div className="relative flex flex-col sm:flex-row justify-center gap-5">
                <Button size="lg" className="rounded-full px-12 h-[60px] bg-white text-sky-950 hover:bg-sky-50 transition-transform hover:scale-105 shadow-xl font-bold text-lg" asChild>
                  <Link href="/courses">অ্যাকাউন্ট তৈরি করুন</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-12 h-[60px] border-white/30 hover:bg-white/10 text-white transition-all font-bold text-lg backdrop-blur-sm" asChild>
                  <Link href="/contact">সাপোর্টে কথা বলুন</Link>
                </Button>
             </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function Video({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
    </svg>
  )
}
