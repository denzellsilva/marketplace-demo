import { Resend } from "resend";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type MessageRequest = {
  listingId?: unknown;
  buyerEmail?: unknown;
  body?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxRequestBytes = 24_000;

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return Response.json({ message: "Invalid request origin." }, { status: 403 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const senderEmail = process.env.RESEND_FROM_EMAIL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!resendApiKey || !senderEmail || !supabaseServiceRoleKey) {
    return Response.json(
      {
        message:
          "Message delivery is not configured. Set SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, and RESEND_FROM_EMAIL on the server.",
      },
      { status: 503 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxRequestBytes) {
    return Response.json({ message: "Message request is too large." }, { status: 413 });
  }

  let payload: MessageRequest;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > maxRequestBytes) {
      return Response.json(
        { message: "Message request is too large." },
        { status: 413 },
      );
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return Response.json({ message: "Invalid JSON request body." }, { status: 400 });
    }
    payload = parsed as MessageRequest;
  } catch {
    return Response.json({ message: "Invalid JSON request body." }, { status: 400 });
  }

  if (
    typeof payload.listingId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      payload.listingId,
    ) ||
    typeof payload.buyerEmail !== "string" ||
    payload.buyerEmail.length > 254 ||
    !emailPattern.test(payload.buyerEmail) ||
    typeof payload.body !== "string" ||
    payload.body.trim().length < 1 ||
    payload.body.length > 5000
  ) {
    return Response.json(
      { message: "Enter a valid email address and a message up to 5,000 characters." },
      { status: 400 },
    );
  }

  const supabase = createSupabaseAdminClient();
  const { data: listing, error: listingError } = await supabase
    .from("listings")
    .select("id,title,seller_email,image_url")
    .eq("id", payload.listingId)
    .maybeSingle();

  if (listingError) {
    console.error("Could not load listing for message.", listingError.message);
    return Response.json(
      { message: "Could not load the listing. Please try again." },
      { status: 500 },
    );
  }
  if (!listing) {
    return Response.json({ message: "This listing is no longer available." }, { status: 404 });
  }

  const messageId = crypto.randomUUID();
  const cleanBody = payload.body.trim();
  const cleanBuyerEmail = payload.buyerEmail.trim();
  const listingUrl = new URL(
    `/listing/${encodeURIComponent(listing.id)}`,
    request.url,
  ).toString();
  const safeTitle = escapeHtml(listing.title);
  const safeImageUrl = escapeHtml(listing.image_url);
  const safeListingUrl = escapeHtml(listingUrl);
  const safeBuyerEmail = escapeHtml(cleanBuyerEmail);
  const safeMessage = escapeHtml(cleanBody).replace(/\r?\n/g, "<br>");
  const { error: insertError } = await supabase.from("messages").insert({
    id: messageId,
    listing_id: listing.id,
    buyer_email: cleanBuyerEmail,
    body: cleanBody,
  });

  if (insertError) {
    console.error("Could not save seller message.", insertError.message);
    return Response.json(
      { message: "Could not save your message. Please try again." },
      { status: 500 },
    );
  }

  const resend = new Resend(resendApiKey);
  let emailError: string | null = null;
  try {
    const { error } = await resend.emails.send(
      {
        from: senderEmail,
        to: [listing.seller_email],
        replyTo: cleanBuyerEmail,
        subject: `New message about ${listing.title}`,
        text: `New message about: ${listing.title}\n${listingUrl}\n\n${cleanBody}\n\nReply to this email to contact ${cleanBuyerEmail}.`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #202832; line-height: 1.5;">
            <p>You received a message about this listing:</p>
            <a href="${safeListingUrl}" style="color: #2277ba; text-decoration: none;">
              <img src="${safeImageUrl}" alt="Photo of ${safeTitle}" width="180" style="display: block; width: 180px; max-width: 100%; height: auto; margin-bottom: 12px; border-radius: 8px;" />
              <strong>${safeTitle}</strong>
            </a>
            <p>${safeMessage}</p>
            <p>Reply to this email to contact <a href="mailto:${safeBuyerEmail}">${safeBuyerEmail}</a>.</p>
            <p><a href="${safeListingUrl}" style="color: #2277ba;">View listing details</a></p>
          </div>
        `,
      },
      {
        idempotencyKey: `marketplace-message/${messageId}`,
      },
    );
    emailError = error?.message ?? null;
  } catch (error) {
    console.error("Seller message was saved, but email delivery failed.", error);
    return Response.json(
      {
        saved: true,
        message:
          "Your message was saved, but the seller email could not be reached. Please try again later.",
      },
      { status: 502 },
    );
  }

  if (emailError) {
    console.error("Seller message was saved, but Resend rejected the email.", emailError);
    return Response.json(
      {
        saved: true,
        message:
          "Your message was saved, but the seller email could not be sent. Please try again later.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    saved: true,
    message: "Your message was saved and the seller has been notified by email.",
  });
}
