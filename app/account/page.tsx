"use client";

import { Package, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/reveal";

const demoOrders = [
  { id: "#SW-1042", title: "Project Hail Mary", status: "Delivered", date: "Mar 2, 2026" },
  { id: "#SW-0988", title: "Atomic Habits", status: "In transit", date: "Feb 18, 2026" },
];

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Manage your profile and orders. Demo data only.
        </p>
      </Reveal>

      <Tabs defaultValue="orders" className="mt-10 w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
          <TabsTrigger value="orders" className="gap-1.5">
            <Package className="size-4" />
            Orders
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-1.5">
            <User className="size-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-1.5">
            <Settings className="size-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="mt-6 space-y-4 animate-fade-in">
          {demoOrders.map((o) => (
            <div
              key={o.id}
              className="flex flex-col gap-2 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{o.title}</p>
                <p className="text-sm text-muted-foreground">{o.id}</p>
              </div>
              <div className="text-right text-sm">
                <p className="font-medium text-foreground">{o.status}</p>
                <p className="text-muted-foreground">{o.date}</p>
              </div>
            </div>
          ))}
          <p className="text-center text-sm text-muted-foreground">
            Track shipments from your email in production.
          </p>
        </TabsContent>

        <TabsContent value="profile" className="mt-6 space-y-4 animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="display">Display name</Label>
              <Input id="display" defaultValue="Reader" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-a">Email</Label>
              <Input id="email-a" type="email" defaultValue="you@example.com" />
            </div>
          </div>
          <Button type="button">Save profile (demo)</Button>
        </TabsContent>

        <TabsContent value="settings" className="mt-6 space-y-6 animate-fade-in">
          <div>
            <h3 className="font-medium">Notifications</h3>
            <p className="text-sm text-muted-foreground">
              Order updates, price drops, and newsletter (UI only).
            </p>
            <Separator className="my-4" />
            <Button variant="outline" type="button" size="sm">
              Configure (demo)
            </Button>
          </div>
          <div>
            <h3 className="font-medium text-destructive">Danger zone</h3>
            <p className="text-sm text-muted-foreground">
              Delete account would go here in a real app.
            </p>
            <Button variant="destructive" className="mt-3" type="button" size="sm">
              Delete account
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
