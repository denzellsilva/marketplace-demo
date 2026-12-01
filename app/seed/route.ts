import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { seedListings } from "@/lib/marketplace/seed-data";

async function seedListingsInDevelopment(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return Response.json(
      { message: "Listing seeding is disabled in production." },
      { status: 404 },
    );
  }

  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return Response.json(
      { message: "Invalid request origin." },
      { status: 403 },
    );
  }

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return Response.json(
      {
        message:
          "Configure the server-side Supabase environment variables first.",
      },
      { status: 503 },
    );
  }

  const supabase = createSupabaseAdminClient();
  const { data: listings, error } = await supabase
    .from("listings")
    .upsert(seedListings, { onConflict: "id", ignoreDuplicates: true })
    .select("id");

  if (error) {
    console.error("Could not seed Marketplace listings.", error.message);
    return Response.json(
      {
        message:
          "Could not seed listings. Confirm the Supabase schema is installed.",
      },
      { status: 500 },
    );
  }

  return Response.json({
    insertedCount: listings?.length ?? 0,
    message:
      listings?.length === 0
        ? "Seed listings already exist; no changes were made."
        : "Seed listings created successfully.",
  });
}

export async function GET(request: Request) {
  return seedListingsInDevelopment(request);
}

export async function POST(request: Request) {
  return seedListingsInDevelopment(request);
}
