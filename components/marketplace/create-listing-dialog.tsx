"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ImagePlus, Sparkles } from "lucide-react";
import { DialogShell } from "@/components/marketplace/dialog-shell";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/marketplace/data";
import type { ListingDraft } from "@/lib/marketplace/types";

type CreateListingDialogProps = {
  open: boolean;
  onClose: () => void;
  onPublish: (listing: ListingDraft) => void;
};

const defaultImage =
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=720&q=85";

export function CreateListingDialog({
  open,
  onClose,
  onPublish,
}: CreateListingDialogProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [description, setDescription] = useState("");
  const [imageName, setImageName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageError, setImageError] = useState("");

  if (!open) return null;

  function submitListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onPublish({
      title: title.trim(),
      price: Number(price),
      category,
      image: imageUrl || defaultImage,
      description:
        description.trim() || "A lovely local find, ready for its next home.",
    });
    setTitle("");
    setPrice("");
    setDescription("");
    setImageName("");
    setImageUrl("");
    setImageError("");
    onClose();
  }

  function readImage(file: File | undefined) {
    if (!file) return;

    setImageName(file.name);
    setImageError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      } else {
        setImageError("This photo could not be previewed. Please try another.");
      }
    };
    reader.onerror = () => {
      setImageError("This photo could not be read. Please try another.");
    };
    reader.readAsDataURL(file);
  }

  return (
    <DialogShell
      labelledBy="create-listing-title"
      onClose={onClose}
      className="max-h-[94vh] w-full max-w-[700px] overflow-y-auto rounded-[24px] bg-[#f4f6f7] p-5 shadow-2xl sm:p-8"
    >
      <div className="mb-6 pr-12">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e2effa] px-3 py-1.5 text-[11px] font-bold text-[#2277ba]">
          <Sparkles className="size-3.5" /> Sell something local
        </span>
        <h2
          id="create-listing-title"
          className="text-[25px] font-extrabold tracking-[-0.05em] text-[#202832]"
        >
          Create a new listing
        </h2>
        <p className="mt-1 text-[13px] text-[#7a858e]">
          Add a few details and find your item a new home.
        </p>
      </div>
      <form className="space-y-4" onSubmit={submitListing}>
        <label className="relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#bdc9d0] bg-white/70 px-4 py-6 text-center transition hover:border-[#70afe3] hover:bg-white">
          {imageUrl && (
            <span
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: `url("${imageUrl}")` }}
              aria-hidden="true"
            />
          )}
          <span className="grid size-10 place-items-center rounded-xl bg-[#e6f1fa] text-[#2184d2]">
            <ImagePlus className="size-5" />
          </span>
          <span className="mt-2 text-[12px] font-bold text-[#43515b]">
            {imageName || "Add photos"}
          </span>
          <span className="mt-1 text-[11px] text-[#89939b]">
            Add up to 10 photos · JPG or PNG
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => readImage(event.target.files?.[0])}
          />
        </label>
        {imageError && (
          <p className="text-[11px] text-[#bd3e4c]" role="alert">
            {imageError}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-[12px] font-semibold text-[#495660]">
            Listing title
            <input
              required
              maxLength={70}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What are you selling?"
              className="h-11 w-full rounded-xl border border-[#d6dde1] bg-white px-3.5 text-[13px] font-normal text-[#25313b] outline-none transition placeholder:text-[#9aa3aa] focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
            />
          </label>
          <label className="space-y-1.5 text-[12px] font-semibold text-[#495660]">
            Price
            <div className="flex h-11 items-center rounded-xl border border-[#d6dde1] bg-white px-3.5 focus-within:border-[#70afe3] focus-within:ring-4 focus-within:ring-[#238ce6]/10">
              <span className="mr-2 text-[13px] text-[#8a959e]">$</span>
              <input
                required
                min="1"
                step="1"
                type="number"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="0"
                className="w-full bg-transparent text-[13px] font-normal text-[#25313b] outline-none placeholder:text-[#9aa3aa]"
              />
            </div>
          </label>
        </div>
        <label className="block space-y-1.5 text-[12px] font-semibold text-[#495660]">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-11 w-full rounded-xl border border-[#d6dde1] bg-white px-3.5 text-[13px] font-normal text-[#25313b] outline-none focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
          >
            {categories.slice(1).map((listingCategory) => (
              <option key={listingCategory}>{listingCategory}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1.5 text-[12px] font-semibold text-[#495660]">
          Description
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Share a little more about your item..."
            className="w-full resize-none rounded-xl border border-[#d6dde1] bg-white px-3.5 py-3 text-[13px] font-normal leading-5 text-[#25313b] outline-none placeholder:text-[#9aa3aa] focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
          />
        </label>
        <div className="flex flex-col-reverse gap-2 border-t border-[#dce1e4] pt-4 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            className="h-11 rounded-xl border-[#d4dbe0] bg-white px-5 text-[13px]"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="h-11 gap-2 rounded-xl px-6 text-[13px] font-bold"
          >
            Publish listing <ArrowRight className="size-4" />
          </Button>
        </div>
      </form>
    </DialogShell>
  );
}
