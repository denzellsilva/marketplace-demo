import { Heart, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/marketplace/format";
import type { Listing } from "@/lib/marketplace/types";

type ListingCardProps = {
  listing: Listing;
  saved: boolean;
  onSave: (id: number) => void;
  onOpen: (listing: Listing) => void;
};

export function ListingCard({
  listing,
  saved,
  onSave,
  onOpen,
}: ListingCardProps) {
  return (
    <article className="group min-w-0">
      <button
        className="relative block aspect-square w-full overflow-hidden rounded-[22px] border border-[#26323d]/20 bg-[#dce4e9] text-left shadow-[0_1px_2px_rgba(28,38,47,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-[#26323d]/40 hover:shadow-[0_8px_24px_rgba(28,38,47,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#238ce6]"
        onClick={() => onOpen(listing)}
        style={{
          backgroundImage: `url("${listing.image}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        aria-label={`View ${listing.title}`}
      >
        <span className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5 opacity-70 transition-opacity group-hover:opacity-100" />
        {listing.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#283542] shadow-sm backdrop-blur">
            {listing.badge}
          </span>
        )}
      </button>
      <div className="flex items-start justify-between gap-2 px-1 pt-3">
        <button
          className="min-w-0 text-left"
          onClick={() => onOpen(listing)}
          aria-label={`View ${listing.title}`}
        >
          <p className="truncate text-[19px] font-semibold leading-6 tracking-[-0.04em] text-[#202832]">
            {formatPrice(listing.price)}
          </p>
          <p className="mt-1 truncate text-[13px] font-medium text-[#515d68]">
            {listing.title}
          </p>
          <p className="mt-1 flex items-center gap-1 truncate text-[12px] text-[#77818a]">
            <MapPin className="size-3 shrink-0" strokeWidth={2} />
            {listing.location}
          </p>
        </button>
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
