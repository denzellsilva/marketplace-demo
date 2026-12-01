"use client";

import { useState } from "react";
import { CategoryNavigation } from "@/components/marketplace/category-navigation";
import { CreateListingDialog } from "@/components/marketplace/create-listing-dialog";
import { ListingDetailDialog } from "@/components/marketplace/listing-detail-dialog";
import { ListingGrid } from "@/components/marketplace/listing-grid";
import { MarketplaceHeader } from "@/components/marketplace/marketplace-header";
import { MarketplaceSidebar } from "@/components/marketplace/marketplace-sidebar";
import { useMarketplace } from "@/hooks/use-marketplace";
import type { Listing } from "@/lib/marketplace/types";

export function MarketplacePage() {
  const marketplace = useMarketplace();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heading = marketplace.showSavedOnly
    ? "Saved items"
    : marketplace.activeCategory === "All categories"
      ? "Today’s picks"
      : marketplace.activeCategory;

  function openListing(listing: Listing) {
    setSelectedListing(listing);
  }

  return (
    <main className="min-h-screen bg-[#e8ebee] p-2.5 text-[#222832] sm:p-4">
      <div className="mx-auto min-h-[calc(100vh-20px)] max-w-[1740px] rounded-[26px] border border-[#28343d]/25 bg-[#eff1f2] px-4 pb-8 shadow-[0_2px_8px_rgba(36,48,57,0.04)] sm:min-h-[calc(100vh-32px)] sm:px-7 sm:pb-10">
        <MarketplaceHeader
          search={marketplace.search}
          showSavedOnly={marketplace.showSavedOnly}
          onSearch={marketplace.setSearch}
          onCreateListing={() => setCreateDialogOpen(true)}
          onToggleSaved={marketplace.toggleSavedOnly}
          onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
        />
        <div className="mx-auto flex max-w-[1650px] gap-7 pt-7 sm:gap-9 sm:pt-9">
          <MarketplaceSidebar
            activeCategory={marketplace.activeCategory}
            showSavedOnly={marketplace.showSavedOnly}
            savedCount={marketplace.savedIds.length}
            onSelectCategory={marketplace.selectCategory}
            onToggleSaved={marketplace.toggleSavedOnly}
            onCreateListing={() => setCreateDialogOpen(true)}
          />
          <section className="min-w-0 flex-1">
            <ListingGrid
              listings={marketplace.visibleListings}
              savedIds={marketplace.savedIds}
              title={heading}
              showSavedOnly={marketplace.showSavedOnly}
              sortOrder={marketplace.sortOrder}
              onSort={marketplace.cycleSortOrder}
              onSave={marketplace.toggleSaved}
              onOpen={openListing}
              onResetFilters={marketplace.resetFilters}
            >
              <CategoryNavigation
                activeCategory={marketplace.activeCategory}
                showSavedOnly={marketplace.showSavedOnly}
                onSelect={marketplace.selectCategory}
                onNavigate={() => setMobileMenuOpen(false)}
                variant="chips"
              />
              {mobileMenuOpen && (
                <div className="mb-6 rounded-2xl border border-[#d8dfe3] bg-white p-3 md:hidden">
                  <CategoryNavigation
                    activeCategory={marketplace.activeCategory}
                    showSavedOnly={marketplace.showSavedOnly}
                    onSelect={marketplace.selectCategory}
                    onNavigate={() => setMobileMenuOpen(false)}
                  />
                </div>
              )}
            </ListingGrid>
          </section>
        </div>
      </div>

      <ListingDetailDialog
        key={selectedListing?.id ?? "closed"}
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
      />
      <CreateListingDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onPublish={marketplace.addListing}
      />
    </main>
  );
}
