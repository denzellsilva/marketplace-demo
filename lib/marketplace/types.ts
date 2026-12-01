export type Listing = {
  id: number;
  title: string;
  price: number;
  category: string;
  location: string;
  seller: string;
  image: string;
  badge?: string;
  description?: string;
};

export type ListingDraft = Pick<
  Listing,
  "title" | "price" | "category" | "image" | "description"
>;

export type SortOrder = "recommended" | "price-low" | "price-high";
