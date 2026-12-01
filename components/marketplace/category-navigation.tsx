import { ChevronDown, SlidersHorizontal, Sparkles } from "lucide-react";
import { categories } from "@/lib/marketplace/data";

type CategoryNavigationProps = {
  activeCategory: string;
  showSavedOnly: boolean;
  onSelect: (category: string) => void;
  onNavigate?: () => void;
  variant?: "sidebar" | "chips";
};

export function CategoryNavigation({
  activeCategory,
  showSavedOnly,
  onSelect,
  onNavigate,
  variant = "sidebar",
}: CategoryNavigationProps) {
  const visibleCategories =
    variant === "chips" ? categories.slice(0, 9) : categories;

  if (variant === "chips") {
    return (
      <nav
        aria-label="Marketplace categories"
        className="mb-6 flex gap-2 overflow-x-auto pb-1 md:hidden"
      >
        {visibleCategories.map((category) => (
          <button
            key={category}
            onClick={() => {
              onSelect(category);
              onNavigate?.();
            }}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-semibold ${
              activeCategory === category && !showSavedOnly
                ? "border-[#238ce6] bg-[#238ce6] text-white"
                : "border-[#d8dfe3] bg-white/75 text-[#59656f]"
            }`}
          >
            {category}
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav aria-label="Marketplace categories" className="space-y-0.5">
      {visibleCategories.map((category, index) => {
        const isActive = activeCategory === category && !showSavedOnly;

        return (
          <button
            key={category}
            onClick={() => {
              onSelect(category);
              onNavigate?.();
            }}
            className={`group flex w-full items-center gap-2.5 rounded-lg px-3 py-[8px] text-left text-[13px] transition ${
              isActive
                ? "bg-[#dceaf6] font-semibold text-[#1269b5]"
                : "text-[#53606a] hover:bg-white/75 hover:text-[#202832]"
            }`}
          >
            <span
              className={`grid size-[19px] place-items-center rounded-[6px] ${
                isActive
                  ? "text-[#1678cc]"
                  : "text-[#87919a] group-hover:text-[#435260]"
              }`}
            >
              {index === 0 ? (
                <Sparkles className="size-4" />
              ) : index === 5 ? (
                <SlidersHorizontal className="size-4" />
              ) : (
                <span className="size-1.5 rounded-full bg-current" />
              )}
            </span>
            <span className="truncate">{category}</span>
            {category === "All categories" && (
              <ChevronDown className="ml-auto size-3.5 opacity-50" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
