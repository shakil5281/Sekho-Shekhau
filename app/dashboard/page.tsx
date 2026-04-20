"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BookOpen,
  DollarSign,
  GraduationCap,
  Package,
  TrendingUp,
} from "lucide-react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const salesData = [
  { name: "Mon", total: 400 },
  { name: "Tue", total: 300 },
  { name: "Wed", total: 600 },
  { name: "Thu", total: 800 },
  { name: "Fri", total: 500 },
  { name: "Sat", total: 900 },
  { name: "Sun", total: 1100 },
]

const studentEngagement = [
  { name: "Week 1", active: 120 },
  { name: "Week 2", active: 250 },
  { name: "Week 3", active: 180 },
  { name: "Week 4", active: 400 },
]

export default function DashboardOverview() {
  return (
    <div className="space-y-8 animate-fade-up">
      {/* Welcome Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight">System Overview</h1>
          <p className="text-muted-foreground">Manage your books, courses, and student interactions across the platform.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Generate Report</Button>
          <Button>Quick List Book</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Revenue", value: "TK. 45,231.89", icon: DollarSign, trend: "+20.1%", positive: true },
          { title: "Course Enrollees", value: "2,350", icon: GraduationCap, trend: "+180.1%", positive: true },
          { title: "Books in Circulation", value: "12,234", icon: Package, trend: "-4.5%", positive: false },
          { title: "Study Minutes", value: "45.2k", icon: BookOpen, trend: "+12.2%", positive: true },
        ].map((kpi, i) => (
          <Card key={i} className="border-none bg-muted/40 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 mt-1">
                {kpi.positive ? (
                  <ArrowUpIcon className="size-3 text-emerald-500" />
                ) : (
                  <ArrowDownIcon className="size-3 text-rose-500" />
                )}
                <span className={`text-xs ${kpi.positive ? "text-emerald-500" : "text-rose-500"}`}>
                  {kpi.trend} from last month
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Sales Chart */}
        <Card className="col-span-4 border-none bg-card/60">
          <CardHeader>
            <CardTitle>Marketplace Performance</CardTitle>
            <CardDescription>Daily revenue from book sales and e-book downloads.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] pl-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `TK. ${value}`} />
                <Tooltip 
                  contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Student Engagement */}
        <Card className="col-span-3 border-none bg-card/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-4 text-primary" />
              Active Learners
            </CardTitle>
            <CardDescription>Platform activity over the last 4 weeks.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={studentEngagement}>
                <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="active" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-none bg-muted/20">
          <CardHeader>
            <CardTitle className="text-lg">Recent Marketplace Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { user: "Sarah M.", book: "Dune (Deluxe Ed.)", price: "TK. 12.00", status: "New Offer" },
                { user: "James L.", book: "Atomic Habits", price: "TK. 9.50", status: "Shipped" },
                { user: "Kevin H.", book: "Project Hail Mary", price: "TK. 14.00", status: "Pending" },
              ].map((activity, i) => (
                <div key={activity.book} className="flex items-center justify-between p-2 rounded-lg hover:bg-background/50 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{activity.book}</span>
                    <span className="text-xs text-muted-foreground">{activity.user}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold">{activity.price}</span>
                    <Badge variant={activity.status === "New Offer" ? "default" : "secondary"} className="text-[10px] h-4">
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-muted/20">
          <CardHeader>
            <CardTitle className="text-lg">Course Progress Highlights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { user: "Maria R.", course: "Advanced Calculus", progress: 85, date: "1h ago" },
                { user: "Tom W.", course: "Python for Data Science", progress: 45, date: "3h ago" },
                { user: "Elena P.", course: "Modern Literature", progress: 100, date: "5h ago" },
              ].map((student, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{student.user}</span>
                      <span className="text-xs text-muted-foreground">{student.date}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{student.course}</span>
                      <span>{student.progress}%</span>
                    </div>
                    <Progress value={student.progress} className="h-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-secondary ${className}`}>
      <div
        className="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </div>
  )
}
