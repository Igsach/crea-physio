"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/community";

interface FaqAccordionProps {
  items: FaqItem[];
  showCategoryFilter?: boolean;
}

export function FaqAccordion({ items, showCategoryFilter = false }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(items.map((item) => item.category)))];

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {showCategoryFilter && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#19354D] text-white"
                    : "bg-[#F3F8F5] text-[#263746] hover:bg-[#B5D9C2]/45"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white transition-shadow hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                    {item.category}
                  </span>
                  <span className="text-base font-semibold text-[#19354D] sm:text-lg">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F8F5] text-[#178C83] transition-transform duration-200 ${
                    isOpen ? "rotate-180 bg-[#178C83] text-white" : ""
                  }`}
                >
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="border-t border-[#EDF4F0] bg-[#F3F8F5]/55 px-6 py-4 text-sm leading-relaxed text-[#263746] sm:text-base"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
