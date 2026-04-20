import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";

const faqs = [
  {
    q: "How do you grade condition?",
    a: "Sellers choose from Like new, Very good, Good, or Acceptable and add notes (e.g. spine crease). We encourage photos on real listings.",
  },
  {
    q: "What is your return policy?",
    a: "Demo store: assume 14 days if the item does not match the description. Check Shipping for more detail.",
  },
  {
    q: "How long does shipping take?",
    a: "Typically 3–7 business days for standard shipping. Express options may appear at checkout.",
  },
  {
    q: "Can I sell textbooks?",
    a: "Yes—use Sell a book and pick the category that fits. ISBN helps buyers find the right edition.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          FAQ
        </h1>
        <p className="mt-2 text-muted-foreground">
          Quick answers about buying and selling on Shelfwise.
        </p>
      </Reveal>

      <Accordion type="single" collapsible className="mt-10 w-full">
        {faqs.map((item, i) => (
          <AccordionItem key={item.q} value={`item-${i}`} className="border-b">
            <AccordionTrigger className="text-left font-medium hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
