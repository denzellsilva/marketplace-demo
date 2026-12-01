import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Listing, ListingDraft } from "@/lib/marketplace/types";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxImageSize = 5 * 1024 * 1024;
const listingColumns =
  "id,title,description,price,category,location,seller_email,image_url,created_at";

function assertValidPhoto(photo: File) {
  if (!allowedImageTypes.has(photo.type)) {
    throw new Error("Choose a JPG, PNG, or WebP photo.");
  }
  if (photo.size > maxImageSize) {
    throw new Error("Photo must be 5 MB or smaller.");
  }
}

export async function fetchListings() {
  const { data, error } = await getSupabaseBrowserClient()
    .from("listings")
    .select(listingColumns)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Could not load listings: ${error.message}`);
  return (data ?? []) as Listing[];
}

export async function fetchListing(id: string) {
  const { data, error } = await getSupabaseBrowserClient()
    .from("listings")
    .select(listingColumns)
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not load this listing: ${error.message}`);
  return (data as Listing | null) ?? null;
}

export async function createListing(draft: ListingDraft) {
  assertValidPhoto(draft.photo);
  const formData = new FormData();
  formData.set("title", draft.title);
  formData.set("description", draft.description);
  formData.set("price", String(draft.price));
  formData.set("seller_email", draft.seller_email);
  formData.set("category", draft.category);
  formData.set("photo", draft.photo);

  const response = await fetch("/api/listings", {
    method: "POST",
    body: formData,
  });
  const result = (await response.json()) as {
    listing?: Listing;
    message?: string;
  };

  if (!response.ok || !result.listing) {
    throw new Error(result.message || "Could not publish listing.");
  }
  return result.listing;
}
