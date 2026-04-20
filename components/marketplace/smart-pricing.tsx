"use client"

import * as React from "react"
import { AlertCircle, ArrowUpRight, Info, Sparkles, TrendingDown, TrendingUp } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function SmartPricing({ initialPrice = 15 }: { initialPrice?: number }) {
  const [price, setPrice] = React.useState([initialPrice])
  
  const marketAvg = 24.50
  const suggestedRange = [18, 22]
  
  const getValueStatus = () => {
    if (price[0] < suggestedRange[0]) return "Competitive"
    if (price[0] > suggestedRange[1]) return "High"
    return "Optimal"
  }

  const status = getValueStatus()

  return (
    <div className="space-y-6 animate-fade-in p-1">
      <Card className="overflow-hidden border-none bg-gradient-to-br from-amber-50 to-orange-50/50 dark:from-amber-950/10 dark:to-orange-900/5 shadow-2xl">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Sparkles className="size-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-heading">Smart Pricing Assistant</CardTitle>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Real-time Market Insights</p>
              </div>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-8 rounded-full">
                    <Info className="size-4 text-muted-foreground" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Based on 50+ recent sales of this title in similar condition.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent className="space-y-8 p-6">
          {/* Price Display */}
          <div className="text-center space-y-2">
            <div className="text-5xl font-bold tracking-tighter">
              TK. {price[0]}<span className="text-xl text-muted-foreground">.00</span>
            </div>
            <Badge 
              variant="secondary" 
              className={`rounded-full px-4 py-1 text-xs font-bold ring-2 ring-white dark:ring-background ${
                status === "Optimal" ? "bg-emerald-500 text-white" : 
                status === "Competitive" ? "bg-sky-500 text-white" : "bg-amber-500 text-white"
              }`}
            >
              {status} Price Point
            </Badge>
          </div>

          {/* Pricing Slider / Gauge */}
          <div className="space-y-6">
            <div className="relative pt-6">
              {/* Range Markers */}
              <div className="absolute top-0 left-0 w-full flex justify-between px-2 text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                <span>Value</span>
                <span className="text-emerald-500">Market Sweet Spot</span>
                <span>Premium</span>
              </div>
              <Slider
                value={price}
                max={50}
                step={1}
                onValueChange={setPrice}
                className="[&_.relative]:h-3 [&_.relative]:bg-muted [&_[role=slider]]:size-6 [&_[role=slider]]:border-4 [&_[role=slider]]:border-white [&_[role=slider]]:bg-primary [&_[role=slider]]:shadow-xl [&_.bg-primary]:bg-gradient-to-r [&_.bg-primary]:from-sky-400 [&_.bg-primary]:to-primary"
              />
              <div className="mt-4 flex justify-between items-center text-[10px] font-medium">
                <span className="flex items-center gap-1 text-muted-foreground">
                   <TrendingDown className="size-3" />
                   Quick Sell
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                   High Retention
                   <TrendingUp className="size-3" />
                </span>
              </div>
            </div>
          </div>

          {/* Insights Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-white/50 dark:bg-background/20 backdrop-blur-md p-4 rounded-2xl border flex flex-col gap-1 items-center text-center">
               <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Market Avg</span>
               <span className="text-xl font-bold font-serif">TK. {marketAvg}</span>
               <Badge className="bg-emerald-500/10 text-emerald-600 border-none text-[9px]">-15% Below</Badge>
            </div>
            <div className="bg-white/50 dark:bg-background/20 backdrop-blur-md p-4 rounded-2xl border flex flex-col gap-1 items-center text-center">
               <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Est. Sell Time</span>
               <span className="text-xl font-bold font-serif">2 Days</span>
               <Badge className="bg-sky-500/10 text-sky-600 border-none text-[9px]">High Demand</Badge>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex gap-3 items-start">
             <AlertCircle className="size-4 text-primary shrink-0 mt-0.5" />
             <p className="text-xs text-muted-foreground leading-relaxed">
               <span className="font-bold text-foreground">Pro Tip:</span> Books with &quot;Like New&quot; condition currently sell 45% faster when priced between <span className="font-bold text-primary">TK. 18 and TK. 22</span>.
             </p>
          </div>
        </CardContent>
      </Card>
      
      <Button className="w-full h-12 rounded-2xl text-base font-bold shadow-xl shadow-primary/20">
        Apply Suggested Pricing
      </Button>
    </div>
  )
}
