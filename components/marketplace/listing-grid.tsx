import {
  ArrowDownUp,
  ChevronDown,
  Heart,
  LayoutGrid,
  List,
  LoaderCircle,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { ListingCard } from "@/components/marketplace/listing-card";
import { Button } from "@/components/ui/button";
import type { Listing, SortOrder, ViewMode } from "@/lib/marketplace/types";

type ListingGridProps = {
  listings: Listing[];
  savedIds: string[];
  title: string;
  showSavedOnly: boolean;
  sortOrder: SortOrder;
  viewMode: ViewMode;
  isLoading: boolean;
  errorMessage: string;
  onSort: () => void;
  onViewMode: (viewMode: ViewMode) => void;
  onRetry: () => void;
  onSave: (id: string) => void;
  onResetFilters: () => void;
  children?: ReactNode;
};

export function ListingGrid({
  listings,
  savedIds,
  title,
  showSavedOnly,
  sortOrder,
  viewMode,
  isLoading,
  errorMessage,
  onSort,
  onViewMode,
  onRetry,
  onSave,
  onResetFilters,
  children,
}: ListingGridProps) {
  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[12px] font-medium text-[#7b8791]">
            <MapPin className="size-3.5" />
            <span>Palo Alto, California</span>
          </div>
          <h1 className="text-[28px] font-extrabold tracking-[-0.06em] text-[#202832] sm:text-[34px]">
            {title}
          </h1>
          <p className="mt-1 text-[13px] text-[#78838c]">
            Good finds, right around the corner.
          </p>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <Button
            variant="outline"
            className="h-9 gap-2 rounded-full border-[#d5dbe0] bg-white/75 px-3.5 text-[12px] font-semibold text-[#4c5963]"
            onClick={onSort}
          >
            <ArrowDownUp className="size-3.5" />
            Sort: {sortLabel(sortOrder)}
            <ChevronDown className="size-3.5" />
          </Button>
        </div>
      </div>

      {children}

      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[12px] text-[#7e8992]">
          <span className="grid size-6 place-items-center rounded-full bg-white/80 text-[#2384d3]">
            <Sparkles className="size-3.5" />
          </span>
          <span>{listings.length} listings picked for you</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-[12px] font-medium text-[#7e8992] sm:inline-flex">
            <SlidersHorizontal className="size-3.5" />
            Browse locally
          </span>
          <div className="flex rounded-lg border border-[#d6dde1] bg-white/75 p-0.5">
            <button
              className={`grid size-7 place-items-center rounded-md ${
                viewMode === "grid"
                  ? "bg-[#dceaf6] text-[#1679c9]"
                  : "text-[#7e8992]"
              }`}
              onClick={() => onViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              className={`grid size-7 place-items-center rounded-md ${
                viewMode === "list"
                  ? "bg-[#dceaf6] text-[#1679c9]"
                  : "text-[#7e8992]"
              }`}
              onClick={() => onViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {errorMessage ? (
        <div
          className="rounded-2xl border border-[#edc6c6] bg-[#fff6f5] p-5 text-[13px] text-[#a33c3c]"
          role="alert"
        >
          <p className="font-semibold">We couldn’t load Marketplace.</p>
          <p className="mt-1">{errorMessage}</p>
          <Button
            variant="outline"
            className="mt-3 h-9 rounded-full bg-white px-4 text-[12px]"
            onClick={onRetry}
          >
            Try again
          </Button>
        </div>
      ) : isLoading ? (
        <div className="flex min-h-[250px] items-center justify-center gap-2 text-[13px] text-[#78838c]">
          <LoaderCircle className="size-4 animate-spin" />
          Loading listings…
        </div>
      ) : listings.length > 0 ? (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-6"
              : "flex flex-col gap-3"
          }
        >
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              saved={savedIds.includes(listing.id)}
              viewMode={viewMode}
              onSave={onSave}
            />
          ))}
        </div>
      ) : (
        <EmptyListings
          showSavedOnly={showSavedOnly}
          onResetFilters={onResetFilters}
        />
      )}

      <div className="mt-12 flex items-center justify-center border-t border-[#28343d]/10 pt-7 text-[11px] font-medium text-[#8a949c]">
        You’re all caught up
      </div>
    </>
  );
}

function sortLabel(sortOrder: SortOrder) {
  if (sortOrder === "price-low") return "Price: low to high";
  if (sortOrder === "price-high") return "Price: high to low";
  return "Recommended";
}

function EmptyListings({
  showSavedOnly,
  onResetFilters,
}: {
  showSavedOnly: boolean;
  onResetFilters: () => void;
}) {
  return (
    <div className="flex min-h-[310px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#cbd3d9] bg-white/40 px-6 text-center">
      <div className="grid size-14 place-items-center rounded-2xl bg-white text-[#8a959e]">
        {showSavedOnly ? (
          <Heart className="size-6" />
        ) : (
          <Search className="size-6" />
        )}
      </div>
      <h2 className="mt-4 text-[17px] font-bold text-[#2c3740]">
        {showSavedOnly ? "Nothing saved just yet" : "No listings found"}
      </h2>
      <p className="mt-1 max-w-xs text-[13px] leading-5 text-[#79848d]">
        {showSavedOnly
          ? "Tap the heart on a listing to keep it close."
          : "Try another search or choose a different category."}
      </p>
      <Button
        variant="outline"
        className="mt-4 h-9 rounded-full bg-white px-4 text-[12px]"
        onClick={onResetFilters}
      >
        Browse all listings
      </Button>
    </div>
  );
}
