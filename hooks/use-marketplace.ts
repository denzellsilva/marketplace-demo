"use client";

import { useMemo, useState } from "react";
import { initialListings } from "@/lib/marketplace/data";
import type { Listing, ListingDraft, SortOrder } from "@/lib/marketplace/types";

export function useMarketplace() {
  const [activeCategory, setActiveCategory] = useState("All categories");
  const [search, setSearch] = useState("");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const [listings, setListings] = useState(initialListings);

  const visibleListings = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = listings.filter((listing) => {
      const matchesCategory =
        activeCategory === "All categories" ||
        listing.category === activeCategory;
      const matchesSearch =
        !query ||
        `${listing.title} ${listing.category} ${listing.location}`
          .toLowerCase()
          .includes(query);
      const matchesSaved = !showSavedOnly || savedIds.includes(listing.id);
      return matchesCategory && matchesSearch && matchesSaved;
    });

    if (sortOrder === "price-low") {
      return filtered.sort((first, second) => first.price - second.price);
    }
    if (sortOrder === "price-high") {
      return filtered.sort((first, second) => second.price - first.price);
    }
    return filtered;
  }, [activeCategory, listings, savedIds, search, showSavedOnly, sortOrder]);

  function selectCategory(category: string) {
    setActiveCategory(category);
    setShowSavedOnly(false);
  }

  function toggleSaved(id: number) {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id],
    );
  }

  function toggleSavedOnly() {
    setShowSavedOnly((current) => !current);
    setActiveCategory("All categories");
  }

  function cycleSortOrder() {
    setSortOrder((current) =>
      current === "recommended"
        ? "price-low"
        : current === "price-low"
          ? "price-high"
          : "recommended",
    );
  }

  function addListing(draft: ListingDraft) {
    const listing: Listing = {
      ...draft,
      id: Date.now(),
      location: "Palo Alto, CA",
      seller: "You",
      badge: "Just listed",
    };
    setListings((current) => [listing, ...current]);
    setActiveCategory("All categories");
    setSearch("");
    setShowSavedOnly(false);
  }

  function resetFilters() {
    setSearch("");
    setActiveCategory("All categories");
    setShowSavedOnly(false);
  }

  return {
    activeCategory,
    search,
    savedIds,
    showSavedOnly,
    sortOrder,
    visibleListings,
    setSearch,
    selectCategory,
    toggleSaved,
    toggleSavedOnly,
    cycleSortOrder,
    addListing,
    resetFilters,
  };
}
