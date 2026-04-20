"use client"

import * as React from "react"
import { useParams } from "next/navigation"
import { 
  ArrowLeft, 
  CheckCircle2, 
  ChevronDown, 
  Clock, 
  PlayCircle, 
  Share2, 
  Star, 
  Users,
  Video
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { courses } from "@/lib/courses-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/reveal"

export default function CourseDetailPage() {
  const params = useParams()
  const course = courses.find((c) => c.slug === params.slug)

  if (!course) return <div className="p-20 text-center">Course not found.</div>

  return (
    <div className="relative min-h-screen pb-20">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-sky-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl px-4 py-12">
        <Reveal>
          <Link 
            href="/courses" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 group"
          >
            <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
            Back to Hub
          </Link>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Main Content */}
          <div className="space-y-10">
            <Reveal>
              <div className="space-y-4">
                <Badge className="bg-sky-600 text-white hover:bg-sky-700">{course.category}</Badge>
                <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {course.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Star className="size-5 fill-amber-500 text-amber-500" />
                    <span>{course.rating}</span>
                    <span className="text-sm font-normal text-muted-foreground">(2.1k reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="size-5" />
                    <span className="text-sm">{course.students.toLocaleString()} students enrolled</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-5" />
                    <span className="text-sm">12.5 total hours</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Separator />

            <Reveal delayMs={100}>
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-bold">Course Curriculum</h2>
                <Accordion type="single" collapsible className="w-full space-y-4">
                  {course.curriculum.map((section, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-2xl px-6 bg-card/50">
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex flex-col items-start text-left">
                          <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Section {idx + 1}</span>
                          <span className="font-bold">{section.section}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-6 space-y-3">
                        {section.lessons.map((lesson, lIdx) => (
                          <div key={lIdx} className="flex items-center justify-between group cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                              <PlayCircle className="size-4 text-muted-foreground group-hover:text-sky-600 transition-colors" />
                              <span className="text-sm">{lesson}</span>
                            </div>
                            <span className="text-[10px] text-muted-foreground">12:30</span>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="space-y-6 bg-muted/30 rounded-3xl p-8 border">
                <h2 className="font-heading text-2xl font-bold">Instructor</h2>
                <div className="flex items-center gap-6">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-2xl text-white font-bold">
                    {course.instructor[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{course.instructor}</h3>
                    <p className="text-sm text-sky-600 font-medium">Lead Academy Instructor</p>
                    <div className="flex gap-4 mt-2">
                       <span className="text-xs text-muted-foreground font-medium">★ 4.9 Instructor Rating</span>
                       <span className="text-xs text-muted-foreground font-medium">▣ 15 Courses</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Sarah has over 10 years of experience in the field, helping thousands of students transition into high-paying roles. Her teaching style is focused on practical, hands-on learning with real-world projects.
                </p>
                <Button variant="outline" size="sm">View All Courses</Button>
              </div>
            </Reveal>
          </div>

          {/* Sidebar Card */}
          <div className="relative">
            <Reveal delayMs={150}>
              <div className="sticky top-24 space-y-6">
                <div className="overflow-hidden rounded-3xl border bg-card/80 backdrop-blur-md shadow-2xl">
                  <div className={`aspect-video bg-gradient-to-br ${course.thumbnailGradient} flex items-center justify-center relative group`}>
                    <div className="size-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                      <Video className="size-8 text-white" />
                    </div>
                    <span className="absolute bottom-4 text-white text-[10px] font-bold uppercase tracking-widest">Preview this course</span>
                  </div>
                  <div className="p-8">
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-bold">TK. {course.price}</span>
                      <span className="text-sm text-muted-foreground line-through">TK. 89.99</span>
                      <Badge className="ml-auto bg-emerald-500/10 text-emerald-600 border-none">45% OFF</Badge>
                    </div>
                    <div className="space-y-3">
                      <Button className="w-full h-12 rounded-xl text-base font-bold bg-sky-600 hover:bg-sky-700 shadow-lg shadow-sky-600/20">
                        Enroll Now
                      </Button>
                      <Button variant="outline" className="w-full h-12 rounded-xl text-base font-bold">
                        Add to Wishlist
                      </Button>
                    </div>
                    <p className="mt-4 text-[10px] text-center text-muted-foreground">30-Day Money-Back Guarantee</p>
                    
                    <div className="mt-8 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-tighter text-muted-foreground">This course includes:</h4>
                      {[
                        "12.5 hours on-demand video",
                        "15 downloadable resources",
                        "Full lifetime access",
                        "Access on mobile and TV",
                        "Certificate of completion"
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="size-3 text-emerald-500" />
                          {item}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-4">
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Share2 className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Star className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
