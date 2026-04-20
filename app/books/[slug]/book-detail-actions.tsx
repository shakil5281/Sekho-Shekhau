"use client";

import * as React from "react";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { Book } from "@/lib/books-data";
import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export function BookDetailActions({ book }: { book: Book }) {
  const { add } = useCart();
  const [qty, setQty] = React.useState(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-2">
          <Label htmlFor="qty">Quantity</Label>
          <Input
            id="qty"
            type="number"
            min={1}
            max={99}
            className="w-20"
            value={qty}
            onChange={(e) =>
              setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))
            }
          />
        </div>
        <Button
          size="lg"
          className="gap-2 rounded-full px-8"
          onClick={() => add(book.slug, qty)}
        >
          <ShoppingBag className="size-4" />
          Add to cart
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="rounded-full"
          onClick={() => {
            navigator.clipboard.writeText(book.isbn);
            toast.success("ISBN copied");
          }}
        >
          Copy ISBN
        </Button>
      </div>

      <Tabs defaultValue="description" className="w-full">
        <TabsList variant="line" className="w-full justify-start">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="condition">Condition</TabsTrigger>
          <TabsTrigger value="shipping">Shipping</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {book.description}
        </TabsContent>
        <TabsContent value="condition" className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Rated:</span>{" "}
            {book.condition}
          </p>
          <p className="mt-3">{book.sellerNote}</p>
        </TabsContent>
        <TabsContent value="shipping" className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Ships within 2 business days. Standard delivery 3–7 days; express
          available at checkout. Free returns within 14 days if the item does not
          match the listing.
        </TabsContent>
      </Tabs>
    </div>
  );
}
