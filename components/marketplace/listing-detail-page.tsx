"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/marketplace/format";
import { fetchListing } from "@/lib/marketplace/service";
import type { Listing } from "@/lib/marketplace/types";

export function ListingDetailPage({ id }: { id: string }) {
  const [listing, setListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadListing() {
      try {
        const result = await fetchListing(id);
        if (active) setListing(result);
      } catch (error) {
        if (active) {
          setErrorMessage(
            error instanceof Error ? error.message : "Could not load listing.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadListing();
    return () => {
      active = false;
    };
  }, [id]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!listing) return;

    setIsSending(true);
    setNotice("");
    setNoticeIsError(false);
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId: listing.id,
          buyerEmail: buyerEmail.trim(),
          body: message.trim(),
        }),
      });
      const result = (await response.json()) as {
        message?: string;
        saved?: boolean;
      };

      if (!response.ok) {
        setNotice(result.message || "Could not send your message.");
        setNoticeIsError(true);
        return;
      }

      setNotice(result.message || "Your message was sent to the seller.");
      setBuyerEmail("");
      setMessage("");
    } catch {
      setNotice("The message service could not be reached. Please try again.");
      setNoticeIsError(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#e8ebee] p-2.5 text-[#222832] sm:p-6">
      <div className="mx-auto min-h-[calc(100vh-20px)] max-w-[1180px] rounded-[26px] border border-[#28343d]/25 bg-[#eff1f2] p-5 shadow-[0_2px_8px_rgba(36,48,57,0.04)] sm:min-h-[calc(100vh-48px)] sm:p-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#527084] transition hover:text-[#1679c9]"
        >
          <ArrowLeft className="size-4" />
          Back to Marketplace
        </Link>

        {isLoading ? (
          <div className="flex min-h-[50vh] items-center justify-center gap-2 text-[13px] text-[#78838c]">
            <LoaderCircle className="size-4 animate-spin" />
            Loading listing…
          </div>
        ) : errorMessage ? (
          <p
            className="rounded-2xl border border-[#edc6c6] bg-[#fff6f5] p-5 text-[13px] text-[#a33c3c]"
            role="alert"
          >
            {errorMessage}
          </p>
        ) : !listing ? (
          <div className="flex min-h-[45vh] flex-col items-center justify-center text-center">
            <h1 className="text-xl font-bold">Listing not found</h1>
            <p className="mt-2 text-[13px] text-[#78838c]">
              This item may have been removed or the link is incorrect.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div className="overflow-hidden rounded-[22px] border border-[#26323d]/15 bg-[#dce4e9]">
              <div
                role="img"
                aria-label={listing.title}
                className="aspect-square w-full bg-cover bg-center"
                style={{ backgroundImage: `url("${listing.image_url}")` }}
              />
            </div>
            <div className="flex flex-col">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6e7c86]">
                {listing.category}
              </p>
              <h1 className="mt-2 text-[30px] font-extrabold leading-tight tracking-[-0.05em] text-[#202832] sm:text-[36px]">
                {listing.title}
              </h1>
              <p className="mt-3 text-[28px] font-bold tracking-[-0.04em]">
                {formatPrice(listing.price)}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[#74808a]">
                <MapPin className="size-3.5" />
                {listing.location} · Listed{" "}
                {new Date(listing.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              <section className="mt-7 border-y border-[#dce1e4] py-5">
                <h2 className="text-[12px] font-bold text-[#323d46]">
                  Description
                </h2>
                <p className="mt-2 whitespace-pre-wrap text-[14px] leading-6 text-[#65717b]">
                  {listing.description}
                </p>
              </section>

              <section className="py-5">
                <h2 className="text-[12px] font-bold text-[#323d46]">
                  Seller contact
                </h2>
                <a
                  href={`mailto:${listing.seller_email}`}
                  className="mt-3 inline-flex items-center gap-2 text-[13px] font-medium text-[#1779cc] hover:underline"
                >
                  <Mail className="size-4" />
                  {listing.seller_email}
                </a>
              </section>

              <form
                className="mt-2 rounded-2xl border border-[#d9dfe3] bg-white/70 p-4 sm:p-5"
                onSubmit={sendMessage}
              >
                <h2 className="flex items-center gap-2 text-[14px] font-bold">
                  <MessageCircle className="size-4 text-[#2384d3]" />
                  Message seller
                </h2>
                <label className="mt-4 block text-[12px] font-semibold text-[#495660]">
                  Your email
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={buyerEmail}
                    onChange={(event) => setBuyerEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#d6dde1] bg-white px-3.5 text-[13px] font-normal text-[#25313b] outline-none focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
                  />
                </label>
                <label className="mt-3 block text-[12px] font-semibold text-[#495660]">
                  Message
                  <textarea
                    required
                    maxLength={5000}
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Ask a question or let the seller know you're interested..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#d6dde1] bg-white px-3.5 py-3 text-[13px] font-normal leading-5 text-[#25313b] outline-none focus:border-[#70afe3] focus:ring-4 focus:ring-[#238ce6]/10"
                  />
                </label>
                <Button
                  type="submit"
                  disabled={isSending}
                  className="mt-4 h-11 w-full rounded-xl font-bold"
                >
                  {isSending ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <MessageCircle className="size-4" />
                      Message Seller
                    </>
                  )}
                </Button>
                {notice && (
                  <p
                    role={noticeIsError ? "alert" : "status"}
                    className={`mt-3 text-center text-[12px] ${
                      noticeIsError ? "text-[#a33c3c]" : "text-[#4d805f]"
                    }`}
                  >
                    {!noticeIsError && (
                      <Check className="mr-1 inline size-3.5" />
                    )}
                    {notice}
                  </p>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
