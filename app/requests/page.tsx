"use client"

import * as React from "react"
import { 
  ArrowRight, 
  BookOpen, 
  Calendar, 
  MapPin, 
  Plus, 
  Search, 
  Sparkles 
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Reveal } from "@/components/reveal"

const requests = [
  {
    id: "1",
    user: "Marcus V.",
    avatar: "/avatars/marcus.jpg",
    book: "Principles of Mathematical Analysis",
    author: "Walter Rudin",
    urgency: "High",
    condition: "Any",
    budget: "TK. 30-40",
    date: "Posted 2h ago",
    location: "Portland, OR",
    description: "Looking for 'Baby Rudin' for my Real Analysis class. Highlighted copies are fine!",
  },
  {
    id: "2",
    user: "Lila K.",
    avatar: "/avatars/lila.jpg",
    book: "The Great Gatsby (F. Scott Fitzgerald)",
    author: "F. Scott Fitzgerald",
    urgency: "Medium",
    condition: "Very Good",
    budget: "TK. 8-12",
    date: "Posted 5h ago",
    location: "Austin, TX",
    description: "Need the Penguin Classics edition if possible. Clean pages preferred.",
  },
  {
    id: "3",
    user: "Jason P.",
    avatar: "/avatars/jason.jpg",
    book: "Foundations of Game Design",
    author: "Ernest Adams",
    urgency: "Normal",
    condition: "Good",
    budget: "TK. 25",
    date: "Posted 1d ago",
    location: "Remote",
    description: "Building my gamedev library. Open to offers for older editions too.",
  },
]

export default function RequestCenterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-12">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <Reveal>
          <div className="space-y-4">
            <Badge variant="outline" className="gap-1.5 border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400">
              <Sparkles className="size-3.5" />
              Community Support
            </Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Book Request Center</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Can&apos;t find what you&apos;re looking for? Post a request and let our community of sellers find it for you.
            </p>
          </div>
        </Reveal>
        <Reveal delayMs={100}>
          <Button size="lg" className="rounded-full px-8 gap-2 shadow-xl shadow-primary/20">
            <Plus className="size-5" />
            Post a Request
          </Button>
        </Reveal>
      </section>

      {/* Filters */}
      <section className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search requests by title, author, or student..." className="pl-10 h-12 rounded-2xl bg-muted/30 border-none ring-1 ring-border" />
        </div>
        <Button variant="outline" className="h-12 px-6 rounded-2xl">Filter by Urgency</Button>
      </section>

      {/* Request Grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map((req, i) => (
          <Reveal key={req.id} delayMs={i * 100}>
            <div className="group relative flex flex-col h-full rounded-3xl border bg-card/40 backdrop-blur-sm p-6 transition-all hover:bg-card hover:shadow-2xl hover:border-primary/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10 border-2 border-background">
                    <AvatarImage src={req.avatar} />
                    <AvatarFallback>{req.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{req.user}</span>
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{req.date}</span>
                  </div>
                </div>
                <Badge 
                  variant={req.urgency === "High" ? "default" : "secondary"}
                  className={`text-[10px] px-2 h-5 rounded-full ${
                    req.urgency === "High" ? "bg-rose-500 hover:bg-rose-600" : ""
                  }`}
                >
                  {req.urgency} Priority
                </Badge>
              </div>

              <div className="flex-1 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-heading text-lg font-bold leading-tight group-hover:text-primary transition-colors">
                    {req.book}
                  </h3>
                  <p className="text-xs text-muted-foreground italic">by {req.author}</p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {req.description}
                </p>

                <div className="flex flex-wrap gap-2 py-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/50 text-[10px] font-medium">
                    <BookOpen className="size-3" />
                    Condition: {req.condition}
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/50 text-[10px] font-medium">
                    <Sparkles className="size-3" />
                    Budget: {req.budget}
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/50 text-[10px] font-medium">
                    <MapPin className="size-3" />
                    {req.location}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex items-center justify-between">
                <Button variant="outline" size="sm" className="rounded-full px-5 text-xs font-bold ring-offset-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                  Send Offer
                </Button>
                <Link href="#" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-tighter text-muted-foreground hover:text-primary transition-colors">
                  Details
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Call to Action */}
      <Reveal delayMs={300}>
        <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 p-12 text-center border relative overflow-hidden">
           <div className="absolute top-0 right-0 size-64 bg-primary/10 blur-[100px] pointer-events-none" />
           <h2 className="font-heading text-2xl font-bold mb-3">Don&apos;t see what you need?</h2>
           <p className="text-muted-foreground mb-8 max-w-md mx-auto">It only takes 30 seconds to post a request. Join 3,000+ students getting better book prices.</p>
           <Button variant="default" size="lg" className="rounded-full px-10 shadow-xl shadow-primary/20">
              Post Request Now
           </Button>
        </div>
      </Reveal>
    </div>
  )
}
