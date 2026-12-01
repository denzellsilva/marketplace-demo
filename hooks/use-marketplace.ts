"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createListing as saveListing,
  fetchListings,
} from "@/lib/marketplace/service";
import type {
  Listing,
  ListingDraft,
  SortOrder,
  ViewMode,
} from "@/lib/marketplace/types";

export function useMarketplace() {
  const [activeCategory, setActiveCategory] = useState("All categories");
  const [search, setSearch] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const refreshListings = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      setListings(await fetchListings());
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load listings.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetchListings()
      .then((items) => {
        if (active) setListings(items);
      })
      .catch((error: unknown) => {
        if (active) {
          setErrorMessage(
            error instanceof Error ? error.message : "Could not load listings.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleListings = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = listings.filter((listing) => {
      const matchesCategory =
        activeCategory === "All categories" ||
        listing.category === activeCategory;
      const matchesSearch =
        !query ||
        `${listing.title} ${listing.description} ${listing.category} ${listing.seller_email}`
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

  function toggleSaved(id: string) {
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

  async function addListing(draft: ListingDraft) {
    const listing = await saveListing(draft);
    setListings((current) => [listing, ...current]);
    setActiveCategory("All categories");
    setSearch("");
    setShowSavedOnly(false);
    return listing;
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
    viewMode,
    visibleListings,
    isLoading,
    errorMessage,
    refreshListings,
    setViewMode,
    setSearch,
    selectCategory,
    toggleSaved,
    toggleSavedOnly,
    cycleSortOrder,
    addListing,
    resetFilters,
  };
}
