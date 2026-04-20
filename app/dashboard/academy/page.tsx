"use client"

import * as React from "react"
import { BookOpen, GraduationCap, Plus, Users, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const courses = [
  {
    id: "1",
    title: "Modern Web Development",
    students: 1240,
    rating: 4.8,
    completion: 65,
    status: "Published",
    lastUpdated: "2 days ago",
  },
  {
    id: "2",
    title: "Advanced Mathematics for Engineers",
    students: 850,
    rating: 4.9,
    completion: 42,
    status: "Published",
    lastUpdated: "1 week ago",
  },
  {
    id: "3",
    title: "Creative Writing: Story Architecture",
    students: 320,
    rating: 4.5,
    completion: 15,
    status: "Draft",
    lastUpdated: "Just now",
  },
]

export default function AcademyPage() {
  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Academy Manager</h1>
          <p className="text-muted-foreground">Monitor student progress and manage your academic courses.</p>
        </div>
        <Button className="gap-2">
          <Plus className="size-4" />
          Create New Course
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="overflow-hidden border-none bg-card/60 backdrop-blur-sm group hover:shadow-xl transition-all">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant={course.status === "Published" ? "default" : "secondary"}>
                  {course.status}
                </Badge>
                <span className="text-[10px] text-muted-foreground">{course.lastUpdated}</span>
              </div>
              <CardTitle className="leading-tight group-hover:text-primary transition-colors">
                {course.title}
              </CardTitle>
              <CardDescription className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-1">
                  <Users className="size-3" />
                  <span className="text-xs">{course.students} Students</span>
                </div>
                <div className="flex items-center gap-1">
                  <GraduationCap className="size-3" />
                  <span className="text-xs">{course.rating} Rating</span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Class Average Progress</span>
                  <span className="font-medium">{course.completion}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${course.completion}%` }}
                  />
                </div>
              </div>
              <div className="pt-2 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2 rounded-full">
                  <Video className="size-3" />
                  Editor
                </Button>
                <Button variant="secondary" size="sm" className="flex-1 gap-2 rounded-full">
                  <BookOpen className="size-3" />
                  Roster
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Global Academy Stats */}
      <Card className="border-none bg-muted/20">
        <CardHeader>
          <CardTitle className="text-lg font-heading">Teaching Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { label: "Hours Taught", value: "156h", icon: Video },
              { label: "Questions Answered", value: "42", icon: GraduationCap },
              { label: "Resources Shared", value: "89", icon: BookOpen },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <stat.icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
