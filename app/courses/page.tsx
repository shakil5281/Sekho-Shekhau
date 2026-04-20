import Link from "next/link"
import { ArrowRight, BookOpen, GraduationCap, Search, Star, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { courses } from "@/lib/courses-data"
import { Reveal } from "@/components/reveal"

export default function CoursesPage() {
  return (
    <div className="flex flex-col gap-16 py-12">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 text-center">
        <Reveal>
          <Badge variant="secondary" className="mb-4 gap-1 rounded-full px-3 py-1 bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400 border-sky-200/50">
            <GraduationCap className="size-3.5" />
            Academy Level Learning
          </Badge>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl text-balance">
            Expand your horizon with <span className="text-sky-600 dark:text-sky-400">Expert-led</span> courses.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            From coding to creative writing, join a community of lifelong learners. 
            Practical skills, academic depth, and student-first pricing.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input 
                placeholder="Search subjects, teachers, or keywords..." 
                className="pl-10 h-12 rounded-full border-muted-foreground/20 bg-background/50 backdrop-blur-sm"
              />
            </div>
            <Button size="lg" className="rounded-full px-8 bg-sky-600 hover:bg-sky-700">Explore All</Button>
          </div>
        </Reveal>
      </section>

      {/* Categories */}
      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {["All Subjects", "Programming", "Science", "Business", "Humanities", "Design", "Music"].map((cat, i) => (
            <Reveal key={cat} delayMs={i * 40}>
              <Button 
                variant={i === 0 ? "default" : "outline"} 
                className={`rounded-full ${i === 0 ? "bg-sky-600 hover:bg-sky-700" : "border-dashed"}`}
              >
                {cat}
              </Button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Course Grid */}
      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal key={course.slug} delayMs={i * 80}>
              <Link href={`/courses/${course.slug}`} className="group relative block">
                <div className="overflow-hidden rounded-3xl border bg-card shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
                  {/* Thumbnail Area */}
                  <div className={`aspect-[16/9] bg-gradient-to-br ${course.thumbnailGradient} relative p-6 flex flex-col justify-end`}>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    <Badge className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white border-white/30 rounded-full">
                      {course.category}
                    </Badge>
                    <div className="relative flex items-center justify-center size-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 text-white mb-2 group-hover:scale-110 transition-transform">
                      <BookOpen className="size-6" />
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6">
                    <div className="flex items-center gap-1 text-amber-500 mb-2">
                      <Star className="size-3.5 fill-current" />
                      <span className="text-xs font-bold">{course.rating}</span>
                      <span className="text-[10px] text-muted-foreground">({course.students} students)</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold leading-tight group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="size-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                          {course.instructor[0]}
                        </div>
                        <span className="text-xs font-medium">{course.instructor}</span>
                      </div>
                      <span className="text-lg font-bold">TK. {course.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Teacher Section */}
      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="overflow-hidden rounded-3xl bg-muted/40 p-8 md:p-12 border relative">
          <div className="absolute top-0 right-0 size-64 bg-sky-500/10 blur-[100px] -z-10" />
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="size-32 rounded-3xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-4xl text-white font-bold shadow-xl">
              SM
            </div>
            <div className="flex-1 text-center md:text-left">
              <Badge className="bg-sky-600 text-white mb-3">Featured Instructor</Badge>
              <h2 className="font-heading text-3xl font-bold mb-3 tracking-tight">Sarah Miller</h2>
              <p className="text-muted-foreground max-w-xl text-lg mb-6">
                &quot;Teaching isn&apos;t just about explaining; it&apos;s about inspiring. My goal is to make complex topics feel like a walk in the park.&quot;
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">15,000+</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">Total Students</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">4.9/5</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">Average Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
