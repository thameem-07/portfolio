const fsSync = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

/**
 * In local development (when not running on Render/production), load unset
 * variables from backend/.env or root ../.env.local for convenience.
 * Explicit environment variables always take precedence.
 */
function loadLocalEnvFiles() {
  if (process.env.RENDER === "true" || process.env.NODE_ENV === "production") {
    return;
  }

  const candidates = [
    path.join(__dirname, ".env"),
    path.join(__dirname, "..", ".env.local"),
  ];

  for (const envPath of candidates) {
    if (!fsSync.existsSync(envPath)) continue;
    try {
      const content = fsSync.readFileSync(envPath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let value = line.slice(eqIdx + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        if (key && process.env[key] === undefined) {
          process.env[key] = value;
        }
      }
    } catch {
      // Ignore unreadable local env files
    }
  }
}

loadLocalEnvFiles();

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || "0.0.0.0";

const DEFAULT_ML_API_URL = "https://portfolio-spam-classifier.onrender.com";
const DEFAULT_CONTACT_TO_EMAIL = "muhammadhthameem123@gmail.com";
const DEFAULT_RESEND_API_URL = "https://api.resend.com/emails";
const PRODUCTION_PORTFOLIO_ORIGIN = "https://thameem-07.github.io";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function parsePositiveInt(raw, fallback, min, max) {
  if (raw === undefined || raw === null || !String(raw).trim()) return fallback;
  const parsed = Number(String(raw).trim());
  if (!Number.isFinite(parsed)) return fallback;
  const rounded = Math.floor(parsed);
  if (rounded < min || rounded > max) return fallback;
  return rounded;
}

function parseOptionalThreshold(raw) {
  if (raw === undefined || raw === null || !String(raw).trim()) return null;
  const parsed = Number(String(raw).trim());
  return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : null;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderText(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getAllowedOrigins() {
  const configured = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (configured.length > 0) {
    return new Set(configured);
  }

  const isProd =
    process.env.NODE_ENV === "production" || process.env.RENDER === "true";
  if (isProd) {
    return new Set([PRODUCTION_PORTFOLIO_ORIGIN]);
  }

  return new Set([
    PRODUCTION_PORTFOLIO_ORIGIN,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ]);
}

const allowedOrigins = getAllowedOrigins();

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no Origin header (e.g., Render health checks, curl)
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS_ORIGIN_REJECTED"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept"],
    optionsSuccessStatus: 204,
  })
);

app.use(express.json({ limit: "16kb" }));

// Rate limiter for contact submissions (configurable via env vars)
const contactRateLimiter = rateLimit({
  windowMs: parsePositiveInt(
    process.env.RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000,
    1000,
    24 * 60 * 60 * 1000
  ),
  max: parsePositiveInt(process.env.RATE_LIMIT_MAX, 10, 1, 1000),
  standardHeaders: true,
  legacyHeaders: false,
  handler(_req, res) {
    return res.status(429).json({
      ok: false,
      error:
        "Too many messages sent from this connection. Please wait a few minutes and try again.",
    });
  },
});

/**
 * Mirrors src/lib/contactValidation.ts so client and server enforce identical rules.
 */
function validateContactPayload(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  const errors = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < 5) {
    errors.message = "Message must be at least 5 characters.";
  } else if (message.length > 5000) {
    errors.message = "Message must be 5,000 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    data: { name, email, message },
    errors,
  };
}

/**
 * Server-to-server spam classification against the deployed FastAPI ML service.
 * Never trusts client-supplied predictions. Fails closed unless SPAM_FAIL_OPEN=true.
 */
async function classifyMessageWithML(message) {
  const baseUrl = (
    (process.env.SPAM_CLASSIFIER_URL || "").trim() || DEFAULT_ML_API_URL
  ).replace(/\/+$/, "");
  const failOpen =
    (process.env.SPAM_FAIL_OPEN || "false").trim().toLowerCase() === "true";
  const timeoutMs = parsePositiveInt(
    process.env.SPAM_CLASSIFIER_TIMEOUT_MS,
    10000,
    200,
    30000
  );
  const thresholdOverride = parseOptionalThreshold(process.env.SPAM_THRESHOLD);

  const requestBody =
    thresholdOverride !== null
      ? { message, threshold: thresholdOverride }
      : { message };

  try {
    const response = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(timeoutMs),
    });

    const data = await response.json().catch(() => null);
    const prediction =
      typeof data?.prediction === "string"
        ? data.prediction.toLowerCase()
        : typeof data?.label === "string"
          ? data.label.toLowerCase()
          : null;

    const validResponse =
      response.ok &&
      data &&
      typeof data === "object" &&
      (prediction === "ham" || prediction === "spam") &&
      typeof data.is_spam === "boolean" &&
      typeof data.spam_probability === "number" &&
      Number.isFinite(data.spam_probability) &&
      typeof data.threshold === "number" &&
      Number.isFinite(data.threshold);

    if (!validResponse) {
      console.error("Spam classifier returned an invalid response:", {
        status: response.status,
      });
      return { status: "unavailable", failOpen };
    }

    const isSpam = data.is_spam === true || prediction === "spam";

    return {
      status: "classified",
      prediction: isSpam ? "spam" : "ham",
      isSpam,
      spamProbability: data.spam_probability,
      threshold: data.threshold,
    };
  } catch (error) {
    console.error("Spam classifier request failed:", {
      name: error instanceof Error ? error.name : "Error",
    });
    return { status: "unavailable", failOpen };
  }
}

async function sendEmailViaResend({ name, email, message }) {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const fromEmail = (process.env.CONTACT_FROM_EMAIL || "").trim();
  const toEmail =
    (process.env.CONTACT_TO_EMAIL || "").trim() || DEFAULT_CONTACT_TO_EMAIL;
  const resendApiUrl =
    (process.env.RESEND_API_URL || "").trim() || DEFAULT_RESEND_API_URL;
  const timeoutMs = parsePositiveInt(
    process.env.RESEND_TIMEOUT_MS,
    10000,
    200,
    30000
  );

  if (!apiKey || !fromEmail) {
    console.error(
      "Resend email configuration incomplete (RESEND_API_KEY or CONTACT_FROM_EMAIL missing)."
    );
    return {
      ok: false,
      status: 503,
      error:
        "Email delivery is temporarily unavailable. Please email muhammadhthameem123@gmail.com directly.",
    };
  }

  const cleanName = sanitizeHeaderText(name);
  const cleanEmail = sanitizeHeaderText(email);
  const subject = `New Portfolio Message from ${cleanName}`;

  const textBody = [
    "New message from your portfolio website",
    "----------------------------------------",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    "",
    "Message:",
    message,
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
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #F4F5F2; white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch(resendApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanEmail,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    const resendData = await resendResponse.json().catch(() => null);

    if (
      !resendResponse.ok ||
      !resendData ||
      typeof resendData.id !== "string" ||
      resendData.id.length === 0
    ) {
      console.error("Resend delivery failed:", {
        status: resendResponse.status,
      });

      const status = resendResponse.status === 429 ? 429 : 502;
      const errorMessage =
        status === 429
          ? "Too many messages sent recently. Please wait a moment and try again."
          : "Unable to send your message right now. Please try again shortly or email muhammadhthameem123@gmail.com directly.";

      return { ok: false, status, error: errorMessage };
    }

    return {
      ok: true,
      status: 200,
      id: resendData.id,
    };
  } catch (error) {
    console.error("Resend network error:", {
      name: error instanceof Error ? error.name : "Error",
    });
    return {
      ok: false,
      status: 502,
      error:
        "Unable to send your message right now. Please try again shortly or email muhammadhthameem123@gmail.com directly.",
    };
  }
}

function healthHandler(_req, res) {
  return res.status(200).json({
    ok: true,
    status: "running",
    service: "portfolio-contact-api",
  });
}

app.get("/health", healthHandler);
app.get("/api/health", healthHandler);

app.post("/api/contact", contactRateLimiter, async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      ok: false,
      error: "Invalid request body.",
    });
  }

  // Only extract expected fields; ignore any browser-supplied prediction flags
  const validation = validateContactPayload({
    name: req.body.name,
    email: req.body.email,
    message: req.body.message,
  });

  if (!validation.isValid) {
    return res.status(400).json({
      ok: false,
      error: "Please fix the highlighted fields and try again.",
      fieldErrors: validation.errors,
    });
  }

  const classification = await classifyMessageWithML(validation.data.message);

  if (classification.status === "unavailable") {
    if (!classification.failOpen) {
      return res.status(503).json({
        ok: false,
        error:
          "Message verification is temporarily unavailable. Please try again shortly.",
      });
    }
    console.warn(
      "SPAM_FAIL_OPEN=true; continuing without spam classification."
    );
  }

  if (classification.status === "classified" && classification.isSpam) {
    return res.status(422).json({
      ok: false,
      classification: "spam",
      error: "Your message could not be accepted.",
    });
  }

  const delivery = await sendEmailViaResend(validation.data);

  if (!delivery.ok) {
    return res.status(delivery.status).json({
      ok: false,
      error: delivery.error,
    });
  }

  return res.status(200).json({
    ok: true,
    id: delivery.id,
    classification:
      classification.status === "classified" ? "ham" : "unavailable",
    message: "Message sent successfully! I'll get back to you soon.",
  });
});

// Safe JSON error handler — never expose stack traces or internal details
app.use((err, _req, res, _next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({
      ok: false,
      error: "Invalid JSON payload.",
    });
  }
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({
      ok: false,
      error: "Request payload is too large.",
    });
  }
  if (err && err.message === "CORS_ORIGIN_REJECTED") {
    return res.status(403).json({
      ok: false,
      error: "Origin not allowed.",
    });
  }

  console.error("Unhandled server error:", {
    name: err instanceof Error ? err.name : "Error",
  });
  return res.status(500).json({
    ok: false,
    error: "An unexpected error occurred. Please try again shortly.",
  });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`portfolio-contact-api listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
