import Link from "next/link";
import { Heart, Recycle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          About Shelfwise
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          We believe books should be read, shared, and passed on—not stuck on a
          shelf. Shelfwise is a demo storefront showcasing a warm, modern
          experience for buying and selling second-hand books online.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {[
          { icon: Recycle, title: "Circular", body: "Keep stories in circulation." },
          { icon: Users, title: "Community", body: "Readers supporting readers." },
          { icon: Heart, title: "Curated", body: "Clear condition, fair pricing." },
        ].map((item, i) => (
          <Reveal key={item.title} delayMs={i * 60}>
            <div className="rounded-2xl border bg-card p-6 text-center shadow-sm">
              <item.icon className="mx-auto size-8 text-primary" />
              <h2 className="mt-4 font-heading font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delayMs={200}>
        <div className="mt-14 rounded-2xl border bg-muted/40 p-8 text-center">
          <p className="text-muted-foreground">
            Ready to browse?
          </p>
          <Button className="mt-4" asChild>
            <Link href="/browse">Explore the catalog</Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
