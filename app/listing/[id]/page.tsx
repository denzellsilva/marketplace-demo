import { Suspense } from "react";
import { LoaderCircle } from "lucide-react";
import { ListingDetailPage } from "@/components/marketplace/listing-detail-page";

export default function Page({
  params,
}: PageProps<"/listing/[id]">) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center gap-2 bg-[#e8ebee] text-[13px] text-[#78838c]">
          <LoaderCircle className="size-4 animate-spin" />
          Loading listing…
        </main>
      }
    >
      {params.then(({ id }) => (
        <ListingDetailPage id={id} />
      ))}
    </Suspense>
  );
}
