export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  location: string;
  seller_email: string;
  image_url: string;
  created_at: string;
};

export type ListingDraft = Pick<
  Listing,
  "title" | "price" | "category" | "description" | "seller_email"
> & { photo: File };

export type BuyerMessage = {
  buyer_email: string;
  body: string;
};

export type SortOrder = "recommended" | "price-low" | "price-high";

export type ViewMode = "grid" | "list";
