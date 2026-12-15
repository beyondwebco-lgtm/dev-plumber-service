import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export function FaqAccordion({ items, idPrefix = "faq" }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={`${idPrefix}-${item.question}`}
          open={idx === 0}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300"
        >
          <summary className="flex w-full list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#071C35] cursor-pointer [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-[#145DE0] transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
