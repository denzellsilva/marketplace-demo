import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/marketplace/format";
import type { Listing } from "@/lib/marketplace/types";

type ListingCardProps = {
  listing: Listing;
  saved: boolean;
  viewMode: "grid" | "list";
  onSave: (id: string) => void;
};

export function ListingCard({
  listing,
  saved,
  viewMode,
  onSave,
}: ListingCardProps) {
  const isList = viewMode === "list";

  return (
    <article
      className={`group min-w-0 ${
        isList
          ? "flex gap-4 rounded-2xl border border-[#d9dfe3] bg-white/55 p-3"
          : ""
      }`}
    >
      <Link
        href={`/listing/${listing.id}`}
        className={`relative block shrink-0 overflow-hidden border border-[#26323d]/20 bg-[#dce4e9] text-left shadow-[0_1px_2px_rgba(28,38,47,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-[#26323d]/40 hover:shadow-[0_8px_24px_rgba(28,38,47,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#238ce6] ${
          isList
            ? "aspect-square w-28 rounded-xl sm:w-36"
            : "aspect-square w-full rounded-[22px]"
        }`}
        style={{
          backgroundImage: `url("${listing.image_url}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        aria-label={`View ${listing.title}`}
      >
      </Link>
      <div
        className={`flex min-w-0 flex-1 items-start justify-between gap-2 ${
          isList ? "py-1" : "px-1 pt-3"
        }`}
      >
        <div className="min-w-0">
          <p className="truncate text-[19px] font-semibold leading-6 tracking-[-0.04em] text-[#202832]">
            {formatPrice(listing.price)}
          </p>
          <Link
            href={`/listing/${listing.id}`}
            className="mt-1 block truncate text-[13px] font-medium text-[#515d68] hover:text-[#1679c9]"
          >
            {listing.title}
          </Link>
          <p className="mt-1 flex items-center gap-1 truncate text-[12px] text-[#77818a]">
            <MapPin className="size-3 shrink-0" strokeWidth={2} />
            {listing.location}
          </p>
          {isList && (
            <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-[#77818a]">
              {listing.description}
            </p>
          )}
        </div>
        <button
          className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full transition hover:bg-white/75 ${
            saved ? "text-[#e85b68]" : "text-[#75808a] hover:text-[#e85b68]"
          }`}
          onClick={() => onSave(listing.id)}
          aria-label={saved ? "Remove from saved items" : "Save listing"}
          aria-pressed={saved}
        >
          <Heart className={`size-[18px] ${saved ? "fill-current" : ""}`} />
        </button>
      </div>
    </article>
  );
}
