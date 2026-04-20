"use client"

import * as React from "react"
import { Search, Send, Settings, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const chats = [
  {
    id: "1",
    user: "Sarah Miller",
    avatar: "/avatars/sarah.jpg",
    lastMessage: "Is the 'Project Hail Mary' still available for purchase?",
    time: "2m ago",
    unread: 2,
    status: "online",
    context: "Book: Project Hail Mary",
  },
  {
    id: "2",
    user: "Professor David",
    avatar: "/avatars/david.jpg",
    lastMessage: "I've uploaded the new module for the Advanced Physics course. Please check.",
    time: "45m ago",
    unread: 0,
    status: "offline",
    context: "Course: Advanced Physics",
  },
  {
    id: "3",
    user: "Kevin Hart",
    avatar: "/avatars/kevin.jpg",
    lastMessage: "Can we negotiate on the price of the vintage comics?",
    time: "3h ago",
    unread: 0,
    status: "online",
    context: "Book: Spider-Man #121",
  },
]

export default function InboxPage() {
  const [selectedChat, setSelectedChat] = React.useState(chats[0])

  return (
    <Card className="flex flex-1 overflow-hidden border-none bg-background/50 backdrop-blur-xl shadow-2xl h-[calc(100vh-12rem)]">
      {/* Sidebar: Chat List */}
      <div className="w-[320px] border-r flex flex-col bg-muted/20">
        <div className="p-4 border-b space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-semibold">Messages</h2>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Settings className="size-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Search threads..." className="pl-9 bg-background/50 rounded-full border-none ring-1 ring-border" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="flex flex-col">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`flex items-start gap-3 p-4 text-left transition-colors hover:bg-muted/50 ${
                  selectedChat.id === chat.id ? "bg-muted shadow-inner border-l-4 border-primary" : ""
                }`}
              >
                <div className="relative shrink-0">
                  <Avatar>
                    <AvatarImage src={chat.avatar} />
                    <AvatarFallback>{chat.user[0]}</AvatarFallback>
                  </Avatar>
                  {chat.status === "online" && (
                    <span className="absolute bottom-0 right-0 size-3 rounded-full bg-emerald-500 border-2 border-background" />
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm truncate">{chat.user}</span>
                    <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate mb-1">{chat.lastMessage}</p>
                  <Badge variant="outline" className="text-[9px] h-4 bg-primary/5 border-primary/20 text-primary">
                    {chat.context}
                  </Badge>
                </div>
                {chat.unread > 0 && (
                  <Badge className="size-5 flex items-center justify-center rounded-full p-0 bg-primary text-[10px]">
                    {chat.unread}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Window: Thread */}
      <div className="flex-1 flex flex-col bg-background/30 backdrop-blur-sm">
        {/* Thread Header */}
        <div className="p-4 border-b flex items-center justify-between bg-background/50">
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={selectedChat.avatar} />
              <AvatarFallback>{selectedChat.user[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-sm leading-none mb-1">{selectedChat.user}</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {selectedChat.status === "online" ? (
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                ) : (
                  <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                )}
                {selectedChat.status === "online" ? "Active now" : "Offline"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full hidden sm:flex">
              View Profile
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="size-4" />
            </Button>
          </div>
        </div>

        {/* Message History */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6 max-w-3xl mx-auto">
            {/* Example Messages */}
            <div className="flex gap-3">
              <Avatar className="size-8">
                <AvatarImage src={selectedChat.avatar} />
              </Avatar>
              <div className="space-y-2">
                <div className="bg-muted p-3 rounded-2xl rounded-tl-none text-sm leading-relaxed max-w-[85%]">
                  Hello! I saw your listing for &quot;{selectedChat.context}&quot;. Is it still available? I&apos;m looking for a copy in good condition for my studies.
                </div>
                <span className="text-[10px] text-muted-foreground ml-1">Today at 10:45 AM</span>
              </div>
            </div>

            <div className="flex gap-3 flex-row-reverse">
              <Avatar className="size-8">
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <div className="space-y-2 items-end flex flex-col">
                <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-tr-none text-sm leading-relaxed max-w-[85%]">
                  Yes, it is still available! I just listed it yesterday. The condition is &quot;Like New&quot; as mentioned in the notes. I can ship it today if you order now.
                </div>
                <span className="text-[10px] text-muted-foreground mr-1">Today at 10:48 AM</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="size-8">
                <AvatarImage src={selectedChat.avatar} />
              </Avatar>
              <div className="space-y-2">
                <div className="bg-muted p-3 rounded-2xl rounded-tl-none text-sm leading-relaxed max-w-[85%]">
                  That sounds perfect. Does it include the digital access code?
                </div>
                <span className="text-[10px] text-muted-foreground ml-1">Today at 11:02 AM</span>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t bg-background/50">
          <div className="max-w-3xl mx-auto flex items-end gap-3">
            <div className="flex-1 relative group">
              <textarea
                placeholder="Type a message..."
                rows={1}
                className="w-full bg-muted/50 border-none rounded-2xl p-3 pr-12 text-sm focus:ring-2 focus:ring-primary/20 resize-none outline-none min-h-[44px] transition-all"
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  target.style.height = 'auto'
                  target.style.height = target.scrollHeight + 'px'
                }}
              />
              <Button size="icon" className="absolute right-2 bottom-1.5 size-8 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95">
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
