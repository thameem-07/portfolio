import { validateContactForm } from "@/lib/contactValidation";

const DEFAULT_RECIPIENT_EMAIL = "muhammadhthameem123@gmail.com";
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return Response.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { name, email, message } = rawBody as Record<string, unknown>;
  const validation = validateContactForm({
    name: typeof name === "string" ? name : "",
    email: typeof email === "string" ? email : "",
    message: typeof message === "string" ? message : "",
  });

  if (!validation.isValid) {
    return Response.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Contact API: RESEND_API_KEY is not configured.");
    return Response.json(
      {
        ok: false,
        error:
          "Email delivery is not configured on the server yet. Please email muhammadhthameem123@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const cleanName = sanitizeHeaderText(validation.data.name);
  const cleanEmail = sanitizeHeaderText(validation.data.email);
  const cleanMessage = validation.data.message;

  const subject = `New Portfolio Message from ${cleanName}`;
  const textBody = [
    "New message from your portfolio website",
    "----------------------------------------",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    "",
    "Message:",
    cleanMessage,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #0B0D0C; color: #F4F5F2; border: 1px solid #242925;">
      <p style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: 0.12em; color: #8FE388; text-transform: uppercase; margin: 0 0 16px;">
        PORTFOLIO // NEW MESSAGE
      </p>
      <h2 style="font-size: 20px; font-weight: 400; margin: 0 0 20px; color: #F4F5F2;">
        Message from ${escapeHtml(cleanName)}
      </h2>
      <div style="padding: 14px 16px; background-color: #0E110F; border: 1px solid #242925; margin-bottom: 16px;">
        <p style="margin: 0 0 6px; font-size: 13px; color: #8C948F;">
          <strong style="color: #F4F5F2;">Name:</strong> ${escapeHtml(cleanName)}
        </p>
        <p style="margin: 0; font-size: 13px; color: #8C948F;">
          <strong style="color: #F4F5F2;">Reply-To:</strong>
          <a href="mailto:${escapeHtml(cleanEmail)}" style="color: #8FE388; text-decoration: none;">${escapeHtml(cleanEmail)}</a>
        </p>
      </div>
      <div style="padding: 16px; background-color: #0E110F; border-left: 2px solid #8FE388; border-top: 1px solid #242925; border-right: 1px solid #242925; border-bottom: 1px solid #242925;">
        <p style="margin: 0 0 8px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: 0.08em; color: #8C948F; text-transform: uppercase;">
          MESSAGE
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #F4F5F2; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
      </div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: cleanEmail,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(10000),
    });

    const resendData = (await resendResponse.json().catch(() => null)) as
      | { id?: string; message?: string; name?: string }
      | null;

    if (!resendResponse.ok || !resendData?.id) {
      console.error("Resend API error:", {
        status: resendResponse.status,
        name: resendData?.name,
        message: resendData?.message,
      });

      const status = resendResponse.status === 429 ? 429 : 502;
      const errorMessage =
        resendResponse.status === 429
          ? "Too many messages sent recently. Please wait a moment and try again."
          : "Unable to send your message right now. Please try again shortly or email muhammadhthameem123@gmail.com directly.";

      return Response.json({ ok: false, error: errorMessage }, { status });
    }

    return Response.json(
      {
        ok: true,
        id: resendData.id,
        message: "Message sent successfully! I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API unexpected delivery error:", error);
    return Response.json(
      {
        ok: false,
        error:
          "Failed to reach the email service. Please try again or email muhammadhthameem123@gmail.com directly.",
      },
      { status: 502 }
    );
  }
}

