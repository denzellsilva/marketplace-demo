import { ArrowRight, Heart, Sparkles, Tag } from "lucide-react";
import { CategoryNavigation } from "@/components/marketplace/category-navigation";

type MarketplaceSidebarProps = {
  activeCategory: string;
  showSavedOnly: boolean;
  savedCount: number;
  onSelectCategory: (category: string) => void;
  onToggleSaved: () => void;
  onCreateListing: () => void;
};

export function MarketplaceSidebar({
  activeCategory,
  showSavedOnly,
  savedCount,
  onSelectCategory,
  onToggleSaved,
  onCreateListing,
}: MarketplaceSidebarProps) {
  return (
    <aside className="sticky top-[106px] hidden h-[calc(100vh-145px)] w-[210px] shrink-0 self-start overflow-y-auto pr-2 md:block">
      <div className="mb-5 px-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#89939c]">
          Discover
        </p>
      </div>
      <CategoryNavigation
        activeCategory={activeCategory}
        showSavedOnly={showSavedOnly}
        onSelect={onSelectCategory}
      />
      <div className="mt-8 border-t border-[#28343d]/10 pt-5">
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.13em] text-[#89939c]">
          Your Marketplace
        </p>
        <button
          onClick={onToggleSaved}
          className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition hover:bg-white/75 ${
            showSavedOnly ? "font-semibold text-[#d64e61]" : "text-[#53606a]"
          }`}
        >
          <Heart className={`size-4 ${showSavedOnly ? "fill-current" : ""}`} />
          Saved items
          {savedCount > 0 && (
            <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#65717b]">
              {savedCount}
            </span>
          )}
        </button>
        <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] text-[#53606a] transition hover:bg-white/75">
          <Tag className="size-4" />
          Your listings
        </button>
      </div>
      <div className="mt-8 rounded-2xl bg-[#e4e9ed] p-4">
        <div className="mb-2 grid size-8 place-items-center rounded-xl bg-white text-[#2586d9]">
          <Sparkles className="size-4" />
        </div>
        <p className="text-[13px] font-bold">Make room for good finds.</p>
        <p className="mt-1 text-[11px] leading-5 text-[#68747e]">
          List the things you no longer need and pass them on locally.
        </p>
        <button
          onClick={onCreateListing}
          className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#1779cc] hover:gap-1.5"
        >
          Start selling <ArrowRight className="size-3" />
        </button>
      </div>
    </aside>
  );
}
