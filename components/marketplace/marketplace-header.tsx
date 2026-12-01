import {
  Bell,
  Heart,
  Menu,
  Plus,
  Search,
  UserRound,
} from "lucide-react";
import { Brand } from "@/components/marketplace/brand";
import { Button } from "@/components/ui/button";

type MarketplaceHeaderProps = {
  search: string;
  showSavedOnly: boolean;
  onSearch: (value: string) => void;
  onCreateListing: () => void;
  onToggleSaved: () => void;
  onToggleMobileMenu: () => void;
};

export function MarketplaceHeader({
  search,
  showSavedOnly,
  onSearch,
  onCreateListing,
  onToggleSaved,
  onToggleMobileMenu,
}: MarketplaceHeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-30 -mx-4 flex min-h-[82px] items-center justify-between gap-4 border-b border-[#28343d]/10 bg-[#eff1f2]/95 px-4 backdrop-blur-xl sm:-mx-7 sm:px-7">
        <div className="flex min-w-0 items-center gap-2 sm:min-w-[195px] sm:gap-3">
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Open categories"
            onClick={onToggleMobileMenu}
          >
            <Menu className="size-[18px]" />
          </Button>
          <Brand />
        </div>

        <SearchField
          search={search}
          onSearch={onSearch}
          className="hidden h-11 w-full max-w-[510px] md:flex"
          showShortcut
        />

        <div className="flex min-w-fit items-center justify-end gap-2 sm:min-w-[195px] sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="Notifications"
          >
            <Bell className="size-[18px]" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`hidden sm:inline-flex ${showSavedOnly ? "text-[#e85b68]" : ""}`}
            aria-label="Show saved listings"
            aria-pressed={showSavedOnly}
            onClick={onToggleSaved}
          >
            <Heart
              className={`size-[18px] ${showSavedOnly ? "fill-current" : ""}`}
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label="Your profile"
          >
            <UserRound className="size-[18px]" />
          </Button>
          <Button
            onClick={onCreateListing}
            className="h-10 gap-2 rounded-full px-4 text-[13px] font-bold shadow-[0_3px_8px_rgba(35,140,230,0.18)] sm:px-5"
          >
            <Plus className="size-4" strokeWidth={2.5} />
            <span className="hidden sm:inline">Create listing</span>
            <span className="sm:hidden">Sell</span>
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-[1650px] pt-4 md:hidden">
        <SearchField search={search} onSearch={onSearch} />
      </div>
    </>
  );
}

function SearchField({
  search,
  onSearch,
  className = "",
  showShortcut = false,
}: {
  search: string;
  onSearch: (value: string) => void;
  className?: string;
  showShortcut?: boolean;
}) {
  return (
    <label
      className={`flex items-center gap-3 rounded-full border border-[#d6dce0] bg-white/80 px-4 shadow-[0_1px_2px_rgba(28,38,47,0.04)] transition focus-within:border-[#8dbfe9] focus-within:ring-4 focus-within:ring-[#238ce6]/10 ${className || "h-11"}`}
    >
      <Search className="size-[18px] shrink-0 text-[#73808a]" />
      <input
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#25313b] outline-none placeholder:text-[#89939c]"
        placeholder="Search Marketplace"
        aria-label="Search Marketplace"
      />
      {showShortcut && (
        <span className="rounded-md border border-[#e1e5e8] bg-[#f7f8f9] px-1.5 py-0.5 text-[10px] font-medium text-[#8b949c]">
          ⌘ K
        </span>
      )}
    </label>
  );
}
