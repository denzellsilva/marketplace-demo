import { z } from "zod";
import { categories } from "@/lib/marketplace/data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const imageBucket = "listing-images";
const maxImageBytes = 5 * 1024 * 1024;
const maxRequestBytes = maxImageBytes + 32_000;
const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const extensionByType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const listingFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(100),
  description: z
    .string()
    .trim()
    .min(1, "Enter a description.")
    .max(2000, "Description must be 2,000 characters or fewer."),
  price: z.coerce
    .number()
    .finite()
    .gt(0, "Price must be greater than zero.")
    .max(999_999_999, "Price is too high."),
  seller_email: z
    .string()
    .trim()
    .max(254, "Email must be 254 characters or fewer.")
    .email("Enter a valid email address."),
  category: z
    .string()
    .refine(
      (value) => categories.slice(1).includes(value),
      "Choose a valid category.",
    ),
  photo: z
    .instanceof(File, { error: "Choose a photo for your listing." })
    .refine((photo) => allowedImageTypes.has(photo.type), {
      error: "Choose a JPG, PNG, or WebP photo.",
    })
    .refine((photo) => photo.size > 0, {
      error: "The selected photo is empty.",
    })
    .refine((photo) => photo.size <= maxImageBytes, {
      error: "Photo must be 5 MB or smaller.",
    }),
});

async function matchesImageType(photo: File) {
  const header = new Uint8Array(await photo.slice(0, 12).arrayBuffer());
  if (photo.type === "image/jpeg") {
    return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  }
  if (photo.type === "image/png") {
    return (
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4e &&
      header[3] === 0x47 &&
      header[4] === 0x0d &&
      header[5] === 0x0a &&
      header[6] === 0x1a &&
      header[7] === 0x0a
    );
  }
  return (
    photo.type === "image/webp" &&
    String.fromCharCode(...header.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...header.slice(8, 12)) === "WEBP"
  );
}

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return Response.json(
      { message: "Invalid request origin." },
      { status: 403 },
    );
  }

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return Response.json(
      {
        message:
          "Listing creation is not configured. Set SUPABASE_SERVICE_ROLE_KEY on the server.",
      },
      { status: 503 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxRequestBytes) {
    return Response.json(
      { message: "Photo must be 5 MB or smaller." },
      { status: 413 },
    );
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return Response.json(
      { message: "Invalid listing form data." },
      { status: 400 },
    );
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  let formData: FormData;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxRequestBytes) {
        await reader.cancel();
        return Response.json(
          { message: "Photo must be 5 MB or smaller." },
          { status: 413 },
        );
      }
      chunks.push(value);
    }

    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }

    formData = await new Request(request.url, {
      method: request.method,
      headers: request.headers,
      body: new Blob([body]),
    }).formData();
  } catch {
    return Response.json(
      { message: "Invalid listing form data." },
      { status: 400 },
    );
  } finally {
    reader.releaseLock();
  }

  const parsedListing = listingFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    price: formData.get("price"),
    seller_email: formData.get("seller_email"),
    category: formData.get("category"),
    photo: formData.get("photo"),
  });

  if (!parsedListing.success) {
    const rawPhoto = formData.get("photo");
    const photoTooLarge =
      rawPhoto instanceof File &&
      rawPhoto.size > maxImageBytes &&
      parsedListing.error.issues.some((issue) => issue.path[0] === "photo");

    return Response.json(
      {
        message: photoTooLarge
          ? "Photo must be 5 MB or smaller."
          : (parsedListing.error.issues[0]?.message ??
            "Check the listing details and choose a valid photo."),
      },
      { status: photoTooLarge ? 413 : 400 },
    );
  }

  const { title, description, price, seller_email, category, photo } =
    parsedListing.data;

  if (!(await matchesImageType(photo))) {
    return Response.json(
      { message: "The selected file does not match its image format." },
      { status: 400 },
    );
  }

  const supabase = createSupabaseAdminClient();
  const imagePath = `${crypto.randomUUID()}.${extensionByType[photo.type]}`;
  const { error: uploadError } = await supabase.storage
    .from(imageBucket)
    .upload(imagePath, photo, {
      contentType: photo.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    console.error(
      "Could not upload Marketplace listing photo.",
      uploadError.message,
    );
    return Response.json(
      {
        message:
          "Could not upload the photo. Check the listing image bucket setup.",
      },
      { status: 500 },
    );
  }

  const { data: imageData } = supabase.storage
    .from(imageBucket)
    .getPublicUrl(imagePath);

  const { data: listing, error: insertError } = await supabase
    .from("listings")
    .insert({
      title,
      description,
      price,
      seller_email,
      category,
      location: "Palo Alto, CA",
      image_url: imageData.publicUrl,
    })
    .select(
      "id,title,description,price,category,location,seller_email,image_url,created_at",
    )
    .single();

  if (insertError) {
    const { error: cleanupError } = await supabase.storage
      .from(imageBucket)
      .remove([imagePath]);
    if (cleanupError) {
      console.error(
        "Could not clean up an unused listing photo.",
        cleanupError.message,
      );
    }
    console.error("Could not save Marketplace listing.", insertError.message);
    return Response.json(
      { message: "The photo uploaded, but the listing could not be saved." },
      { status: 500 },
    );
  }

  return Response.json({ listing });
}
