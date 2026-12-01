"use client";

import { useState, type FormEvent } from "react";
import { Check, MapPin, MessageCircle } from "lucide-react";
import { DialogShell } from "@/components/marketplace/dialog-shell";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/marketplace/format";
import type { Listing } from "@/lib/marketplace/types";

type ListingDetailDialogProps = {
  listing: Listing | null;
  onClose: () => void;
};

export function ListingDetailDialog({
  listing,
  onClose,
}: ListingDetailDialogProps) {
  const [messageSent, setMessageSent] = useState(false);

  if (!listing) return null;

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessageSent(true);
  }

  return (
    <DialogShell
      labelledBy="listing-title"
      onClose={onClose}
      className="grid max-h-[92vh] w-full max-w-[950px] overflow-y-auto rounded-[24px] bg-[#f4f6f7] shadow-2xl md:grid-cols-[1.25fr_0.75fr] md:overflow-hidden"
    >
      <div
        className="min-h-[280px] bg-[#dce4e9] bg-cover bg-center md:min-h-[580px]"
        style={{ backgroundImage: `url("${listing.image}")` }}
        role="img"
        aria-label={listing.title}
      />
      <div className="flex flex-col p-6 sm:p-8">
        <div className="mb-5">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#6e7c86]">
            {listing.category}
          </p>
          <h2
            id="listing-title"
            className="text-[24px] font-extrabold leading-tight tracking-[-0.05em]"
          >
            {listing.title}
          </h2>
          <p className="mt-2 text-[24px] font-bold tracking-[-0.04em] text-[#202832]">
            {formatPrice(listing.price)}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#74808a]">
            <MapPin className="size-3.5" />
            Listed 1 hour ago · {listing.location}
          </div>
        </div>
        <div className="border-y border-[#dce1e4] py-5">
          <p className="text-[12px] font-bold text-[#323d46]">
            Seller information
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-[#dceaf6] text-[13px] font-bold text-[#227fc8]">
              {listing.seller
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
            <div>
              <p className="text-[13px] font-semibold">{listing.seller}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#7d8891]">
                <Check className="size-3 text-[#2588d9]" />
                Member since 2022
              </p>
            </div>
          </div>
        </div>
        <p className="py-5 text-[13px] leading-6 text-[#65717b]">
          {listing.description ||
            "A lovely local find, ready for its next home. Message the seller to learn more."}
        </p>
        <form className="mt-5 flex flex-1 flex-col" onSubmit={sendMessage}>
          <label
            htmlFor="seller-message"
            className="mb-2 text-[12px] font-bold text-[#323d46]"
          >
            Send seller a message
          </label>
          <textarea
            id="seller-message"
            required
            rows={4}
            defaultValue={`Hi ${listing.seller.split(" ")[0]}, is this still available?`}
            className="min-h-[110px] flex-1 resize-none rounded-2xl border border-[#d2d9de] bg-white p-4 text-[13px] leading-5 outline-none transition focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
          />
          <Button
            type="submit"
            className="mt-4 h-11 w-full rounded-xl font-bold"
          >
            {messageSent ? (
              <>
                <Check className="size-4" /> Message sent
              </>
            ) : (
              <>
                <MessageCircle className="size-4" /> Send message
              </>
            )}
          </Button>
          {messageSent && (
            <p className="mt-2 text-center text-[11px] text-[#4d805f]">
              Your message is ready in your Marketplace inbox.
            </p>
          )}
        </form>
      </div>
    </DialogShell>
  );
}
