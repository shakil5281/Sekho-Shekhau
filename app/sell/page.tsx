"use client"

import * as React from "react"
import { Archive, ArrowRight, Camera, Check, Info, Sparkles, Wand2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SmartPricing } from "@/components/marketplace/smart-pricing"
import { Reveal } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function SellPage() {
  const [step, setStep] = React.useState(1)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Listing Form */}
        <div className="space-y-12">
          <Reveal>
             <div className="space-y-4">
                <Badge variant="secondary" className="gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border-emerald-100">
                  <Check className="size-3.5" />
                  3,412 items sold this week
                </Badge>
                <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">List a book for sale</h1>
                <p className="text-xl text-muted-foreground">Turn your shelf space into student success. It takes less than 2 minutes.</p>
             </div>
          </Reveal>

          <form className="space-y-8">
            <Reveal delayMs={100}>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="isbn">Book ISBN or Title</Label>
                  <div className="relative">
                    <Input id="isbn" placeholder="e.g. 978-0123456789 or Project Hail Mary" className="h-12 rounded-xl pr-28" />
                    <Button variant="ghost" size="sm" className="absolute right-2 top-1.5 h-9 rounded-lg gap-2 text-primary hover:bg-primary/5">
                       <Wand2 className="size-3.5" />
                       Auto-fill
                    </Button>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Scan ISBN for instant details, price history, and market demand.</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Condition</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">Like New (Mint)</SelectItem>
                        <SelectItem value="vgood">Very Good</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="acceptable">Acceptable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fiction">Fiction</SelectItem>
                        <SelectItem value="sci-fi">Sci-Fi</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                        <SelectItem value="math">Mathematics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description & Seller Notes</Label>
                  <Textarea 
                    placeholder="Describe any wear, highlighting, or unique features..." 
                    className="min-h-[120px] rounded-2xl p-4 bg-muted/20 border-none ring-1 ring-border focus:ring-primary/40"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Upload Photos</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                     <button type="button" className="aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 transition-all">
                        <Camera className="size-6" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Main Cover</span>
                     </button>
                     {[1, 2, 3].map((i) => (
                       <button key={i} type="button" className="aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 text-muted-foreground/40 hover:border-primary/20 transition-all">
                          <Plus className="size-4" />
                       </button>
                     ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Separator />
            
            <Reveal delayMs={200}>
              <div className="flex items-center justify-between p-6 rounded-3xl bg-muted/40 border">
                 <div>
                    <h3 className="font-heading text-lg font-bold">List as E-book?</h3>
                    <p className="text-xs text-muted-foreground max-w-sm">Sell digital access directly to students. High royalties and instant delivery.</p>
                 </div>
                 <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">NEW</Badge>
                    <Button variant="outline" size="sm" className="rounded-full">Manage Digital</Button>
                 </div>
              </div>
            </Reveal>
          </form>
        </div>

        {/* Pricing Sidebar */}
        <aside className="relative">
          <div className="sticky top-24 space-y-6">
            <Reveal delayMs={150}>
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold flex items-center gap-2">
                  <Sparkles className="size-5 text-amber-500" />
                  Price Strategist
                </h2>
                <SmartPricing />
              </div>
            </Reveal>

            <Reveal delayMs={250}>
               <div className="p-6 rounded-3xl bg-sky-600 text-white shadow-xl shadow-sky-600/20">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                       <Archive className="size-8 text-sky-200" />
                       <div className="text-right">
                          <p className="text-[10px] text-sky-200 uppercase font-bold tracking-widest">Est. Payout</p>
                          <p className="text-3xl font-bold">TK. 18.90</p>
                       </div>
                    </div>
                    <p className="text-xs text-sky-100 leading-relaxed">
                      Shelfwise takes a standard 10% fee. Your book helps fund sustainable reading and educational resources.
                    </p>
                    <Button variant="secondary" className="w-full h-11 rounded-xl font-bold bg-white text-sky-700 hover:bg-sky-50">
                      Submit Listing
                    </Button>
                  </div>
               </div>
            </Reveal>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Plus({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
