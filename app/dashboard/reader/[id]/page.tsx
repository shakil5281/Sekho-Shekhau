"use client"

import * as React from "react"
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Highlighter,
  MessageSquare,
  MoreVertical,
  Search,
  Settings,
  Type,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function ReaderPage() {
  const [isPanelOpen, setIsPanelOpen] = React.useState(true)
  const [progress, setProgress] = React.useState(34)

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-fade-in">
      {/* Headerbar */}
      <header className="h-14 border-b flex items-center justify-between px-4 bg-background/80 backdrop-blur sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full" asChild>
            <a href="/dashboard/books">
              <ChevronLeft className="size-5" />
            </a>
          </Button>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold truncate max-w-[200px] sm:max-w-md">Project Hail Mary</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Andy Weir · Chapter 4: The Atmosphere</p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Search className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Search in book</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Type className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Appearance settings</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={isPanelOpen ? "secondary" : "ghost"}
                  size="icon"
                  className="rounded-full"
                  onClick={() => setIsPanelOpen(!isPanelOpen)}
                >
                  <Bookmark className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Notes & Bookmarks</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Separator orientation="vertical" className="mx-2 h-6" />

          <Button variant="ghost" size="icon" className="rounded-full">
            <MoreVertical className="size-4" />
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Reading Area */}
        <ScrollArea className="flex-1 flex flex-col items-center">
          <article className="max-w-2xl mx-auto py-16 px-8 space-y-8 font-serif leading-relaxed text-lg">
            <h2 className="font-heading text-4xl font-bold mb-8 transition-all hover:text-primary cursor-default">Chapter 4: The Atmosphere</h2>
            <p className="indent-8 text-foreground/90">
              I wake up. This is a common theme in my life recently. But this time, it feels different. The air has a metallic tang to it. I sniff. It&apos;s not ozone, exactly. It&apos;s more like... <span className="bg-amber-200/50 dark:bg-amber-900/40 px-1 rounded-sm cursor-help relative group">old copper piping<span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-lg border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">2 notes on this</span></span>.
            </p>
            <p className="indent-8 text-foreground/90">
              My vision is blurry for a few seconds, then snaps into focus. I’m looking at the ceiling. The same white plastic panels. The same LED strips. But one of the strips is flickering. A slow, rhythmic blink. Short, short, short, long, long, long, short, short, short.
            </p>
            <p className="border-l-4 border-primary/20 pl-6 italic text-muted-foreground my-8 py-2">
              &quot;Wait. That&apos;s SOS. Someone programmed a light to blink SOS in my bedroom? That is either very helpful or very terrifying.&quot;
            </p>
            <p className="indent-8 text-foreground/90 relative group">
              I try to sit up, but my muscles feel like they&apos;ve been replaced with wet cardboard. I manage a pathetic groan. Everything hurts. Not the sharp pain of an injury, but the deep, soul-crushing ache of absolute exhaustion.
              {/* Floating Annotation Prompt (Visible on selection/hover mockup) */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-background border shadow-xl rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                <Button size="icon" variant="ghost" className="size-8 rounded-full hover:bg-amber-200/30">
                  <Highlighter className="size-3.5 text-amber-500" />
                </Button>
                <Button size="icon" variant="ghost" className="size-8 rounded-full hover:bg-sky-200/30">
                  <Highlighter className="size-3.5 text-sky-500" />
                </Button>
                <Separator orientation="vertical" className="h-4" />
                <Button size="icon" variant="ghost" className="size-8 rounded-full">
                  <MessageSquare className="size-3.5" />
                </Button>
              </div>
            </p>
            <p className="indent-8 text-foreground/90">
              The flickering light stops. Then it starts again. It&apos;s not a loop. It&apos;s someone responding. I realize I&apos;m breathing heavily. My heart is pounding against my ribs like a bird in a cage.
            </p>
            <div className="h-32" /> {/* Spacing for footer */}
          </article>
        </ScrollArea>

        {/* Side Panel: Annotations & Contents */}
        {isPanelOpen && (
          <aside className="w-[320px] border-l bg-muted/20 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b flex items-center justify-between bg-background/50">
              <h3 className="font-semibold text-sm">Notebook</h3>
              <Button variant="ghost" size="icon" className="size-8 rounded-full" onClick={() => setIsPanelOpen(false)}>
                <X className="size-4" />
              </Button>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-3">Recent Highlights</h4>
                  <div className="space-y-3">
                    {[
                      { color: "text-amber-500", bg: "bg-amber-100/50", text: "metallic tang to it", note: "Scientific observation of the environment." },
                      { color: "text-sky-500", bg: "bg-sky-100/50", text: "slow, rhythmic blink", note: "Introduction of the mystery element." },
                    ].map((h, i) => (
                      <div key={i} className={`p-3 rounded-xl border ${h.bg} transition-all hover:scale-[1.02] cursor-pointer`}>
                        <p className={`text-xs font-medium mb-1 ${h.color}`}>&ldquo;{h.text}&rdquo;</p>
                        <p className="text-[11px] text-muted-foreground leading-snug">{h.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-3">Table of Contents</h4>
                  <div className="space-y-1">
                    {[
                      { title: "Chapter 1: The Awakening", active: false },
                      { title: "Chapter 2: Robot Arms", active: false },
                      { title: "Chapter 3: Math and Misery", active: false },
                      { title: "Chapter 4: The Atmosphere", active: true },
                      { title: "Chapter 5: Memory Lab", active: false },
                    ].map((chap, i) => (
                      <button
                        key={chap.title}
                        className={`w-full text-left p-2 rounded-lg text-xs transition-colors ${
                          chap.active ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted"
                        }`}
                      >
                        {chap.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>
        )}
      </div>

      {/* Footer Navigation */}
      <footer className="h-14 border-t bg-background/80 backdrop-blur px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 max-w-xs">
          <span className="text-[10px] font-medium text-muted-foreground whitespace-nowrap">PG {progress}%</span>
          <Progress value={progress} className="h-1.5 flex-1" />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="rounded-full gap-2 px-4 shadow-sm">
            <ChevronLeft className="size-4" />
            Previous
          </Button>
          <Button size="sm" className="rounded-full gap-2 px-6 shadow-lg shadow-primary/20">
            Next Chapter
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-2 py-1 rounded-full bg-muted/50 border">
          <Badge variant="ghost" className="text-[9px] hover:bg-transparent">v1.2.0</Badge>
        </div>
      </footer>
    </div>
  )
}
