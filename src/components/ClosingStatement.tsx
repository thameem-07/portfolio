"use client";

import { useRef, useState, FormEvent, ChangeEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  ArrowUp,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import {
  validateContactForm,
  type ContactFieldErrors,
  type ContactFormInput,
} from "@/lib/contactValidation";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ClosingStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);
  const { closing } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "flagged" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [classification, setClassification] = useState<"ham" | "spam" | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Scale and position settle as user approaches
  const textScale = useTransform(scrollYProgress, [0.1, 1], [0.88, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.8], [0.2, 1]);
  const textY = useTransform(scrollYProgress, [0.1, 1], [50, 0]);
  const accentLineWidth = useTransform(scrollYProgress, [0.4, 0.95], ["0%", "100%"]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(closing.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof ContactFormInput;

    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    if (fieldErrors[fieldName]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }

    if (
      submitStatus === "success" ||
      submitStatus === "flagged" ||
      submitStatus === "error"
    ) {
      setSubmitStatus("idle");
      setStatusMessage("");
      setClassification(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setSubmitStatus("idle");
      setStatusMessage("");
      setClassification(null);
      return;
    }

    isSubmittingRef.current = true;
    setFieldErrors({});
    setSubmitStatus("submitting");
    setStatusMessage("");
    setClassification(null);

    const configuredEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();
    const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

    try {
      // Static GitHub Pages requires a configured backend contact API endpoint
      if (isStaticExport && !configuredEndpoint) {
        setSubmitStatus("error");
        setStatusMessage(
          "Online message delivery is not connected on this static preview yet. Your message is preserved below — please email muhammadhthameem123@gmail.com directly."
        );
        return;
      }

      // Submit strictly to the configured contact API (never call the ML API from the browser)
      const endpoint = configuredEndpoint || "/api/contact";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        flagged?: boolean;
        classification?: "ham" | "spam" | "unavailable";
        message?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      } | null;

      if (
        payload?.classification === "ham" ||
        payload?.classification === "spam"
      ) {
        setClassification(payload.classification);
      }

      if (
        response.status === 422 &&
        (payload?.classification === "spam" || payload?.flagged === true)
      ) {
        // Preserve the user's original form contents so they can revise if needed
        setClassification("spam");
        setFieldErrors({});
        setSubmitStatus("flagged");
        setStatusMessage(
          payload?.error ||
            "Your message could not be accepted. Please revise your message or email muhammadhthameem123@gmail.com directly."
        );
        return;
      }

      const isConfirmed =
        response.ok && payload?.ok === true && payload?.flagged !== true;

      if (!isConfirmed) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitStatus("error");
        setStatusMessage(
          payload?.error ||
            "Unable to send your message right now. Your text is still here — please try again shortly or email muhammadhthameem123@gmail.com directly."
        );
        return;
      }

      setFormData({ name: "", email: "", message: "" });
      setFieldErrors({});
      setSubmitStatus("success");
      setStatusMessage(
        payload?.message ||
          "Message sent successfully! I'll get back to you soon."
      );
    } catch {
      setSubmitStatus("error");
      setStatusMessage(
        "Unable to reach the messaging service right now. Your message is still here — please try again shortly or email muhammadhthameem123@gmail.com directly."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const isSubmitting = submitStatus === "submitting";
  const isSuccess = submitStatus === "success";
  const isFlagged = submitStatus === "flagged";

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-28 md:py-44 px-6 md:px-12 max-w-7xl mx-auto w-full editorial-border-t"
    >
      <div className="space-y-16">
        {/* Section Label */}
        <div className="font-mono text-xs tracking-wider text-[#8FE388]">
          09 // CONCLUSION & DIALOGUE
        </div>

        {/* Large Statement Typography with Scroll-Driven Scale Reveal */}
        <motion.div
          style={{ scale: textScale, opacity: textOpacity, y: textY }}
          className="space-y-4 max-w-5xl origin-left"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-[#F4F5F2] font-display leading-[1.05]">
            I&apos;M STILL FIGURING THINGS OUT.
            <br />
            <span className="text-[#8C948F]">THAT&apos;S KIND OF THE POINT.</span>
          </h2>
        </motion.div>

        {/* Dynamic Expanding Green Accent Line */}
        <div className="relative w-full h-[2px] bg-[#242925] overflow-hidden">
          <motion.div
            style={{ width: accentLineWidth }}
            className="h-full bg-[#8FE388]"
          />
        </div>

        {/* Invitation to build + Functional Contact Form */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Invitation & Direct Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs text-[#8FE388] tracking-widest uppercase">
                NEXT PHASE
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#F4F5F2] font-display">
                LET&apos;S BUILD SOMETHING.
              </h3>
              <p className="text-sm md:text-base text-[#8C948F] leading-relaxed">
                Whether you want to discuss system architectures, challenge an approach,
                collaborate on a student initiative, or simply exchange ideas on code.
              </p>
            </div>

            {/* Direct Working Links */}
            <div className="space-y-4">
              {/* Email quick action card with copy interaction */}
              <div className="p-4 bg-[#0E110F] border border-[#242925] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-[#8C948F] block uppercase tracking-wider">
                    DIRECT EMAIL
                  </span>
                  <a
                    href={`mailto:${closing.email}`}
                    className="font-mono text-xs sm:text-sm text-[#F4F5F2] hover:text-[#8FE388] transition-colors truncate block"
                  >
                    {closing.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 p-2 border border-[#242925] hover:border-[#8FE388] text-[#8C948F] hover:text-[#8FE388] transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#8FE388]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Links list */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={closing.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <GithubIcon className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                    GITHUB
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={closing.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <LinkedinIcon className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                    LINKEDIN
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`mailto:${closing.email}`}
                  className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                    SEND EMAIL
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#hero"
                  className="p-3 border border-[#242925] hover:border-[#8FE388]/60 bg-[#0B0D0C] flex items-center justify-between text-xs font-mono text-[#F4F5F2] hover:text-[#8FE388] transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <ArrowUp className="w-3.5 h-3.5 text-[#8C948F] group-hover:text-[#8FE388]" />
                    BACK TO TOP
                  </span>
                  <span className="text-[#8FE388] text-xs">↑</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 bg-[#0E110F] border border-[#242925] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242925] pb-4 mb-6 font-mono text-[11px]">
              <span className="text-[#8FE388] tracking-wider uppercase">
                DIRECT MESSAGE // DISPATCH
              </span>
              <span className="text-[#8C948F]">ALL FIELDS REQUIRED</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-wider uppercase text-[#8C948F]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={handleFieldChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    className={`w-full px-4 py-3 bg-[#0B0D0C] border text-sm text-[#F4F5F2] placeholder:text-[#8C948F]/50 transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-60 disabled:cursor-not-allowed ${
                      fieldErrors.name
                        ? "border-red-500/70 focus:border-red-400 focus:ring-red-400/30"
                        : "border-[#242925] hover:border-[#3A433D] focus:border-[#8FE388] focus:ring-[#8FE388]/30"
                    }`}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="font-mono text-[11px] text-red-400"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-wider uppercase text-[#8C948F]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleFieldChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "contact-email-error" : undefined
                    }
                    className={`w-full px-4 py-3 bg-[#0B0D0C] border text-sm text-[#F4F5F2] placeholder:text-[#8C948F]/50 transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-60 disabled:cursor-not-allowed ${
                      fieldErrors.email
                        ? "border-red-500/70 focus:border-red-400 focus:ring-red-400/30"
                        : "border-[#242925] hover:border-[#3A433D] focus:border-[#8FE388] focus:ring-[#8FE388]/30"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="font-mono text-[11px] text-red-400"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-wider uppercase text-[#8C948F]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  disabled={isSubmitting}
                  value={formData.message}
                  onChange={handleFieldChange}
                  placeholder="Share what you're working on, a question, or an opportunity..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  className={`w-full px-4 py-3 bg-[#0B0D0C] border text-sm text-[#F4F5F2] placeholder:text-[#8C948F]/50 leading-relaxed resize-y min-h-[132px] transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-60 disabled:cursor-not-allowed ${
                    fieldErrors.message
                      ? "border-red-500/70 focus:border-red-400 focus:ring-red-400/30"
                      : "border-[#242925] hover:border-[#3A433D] focus:border-[#8FE388] focus:ring-[#8FE388]/30"
                  }`}
                />
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="font-mono text-[11px] text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Subtle ML Classification Indicator */}
              {classification && (
                <div
                  aria-live="polite"
                  className={`inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[11px] tracking-wide border ${
                    classification === "ham"
                      ? "bg-[#243528]/50 border-[#8FE388]/40 text-[#8FE388]"
                      : "bg-amber-950/35 border-amber-500/40 text-amber-300"
                  }`}
                >
                  {classification === "ham" ? (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>HAM – Legitimate message</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>SPAM – Potentially unwanted message</span>
                    </>
                  )}
                </div>
              )}

              {/* Feedback Banner */}
              {submitStatus === "success" && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3.5 bg-[#243528]/60 border border-[#8FE388]/40 text-xs sm:text-sm text-[#8FE388] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submitStatus === "flagged" && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3.5 bg-amber-950/30 border border-amber-500/40 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submitStatus === "error" && statusMessage && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-3.5 bg-red-950/35 border border-red-500/40 text-xs sm:text-sm text-red-300 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Submit Button Row */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-[#8C948F]">
                  Delivered directly to{" "}
                  <span className="text-[#F4F5F2]">{closing.email}</span>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 font-mono text-xs tracking-wider uppercase font-medium transition-all duration-200 cursor-pointer disabled:cursor-not-allowed ${
                    isSuccess
                      ? "bg-[#243528] text-[#8FE388] border border-[#8FE388]/60 hover:bg-[#243528]/80"
                      : isFlagged
                        ? "bg-amber-950/50 text-amber-300 border border-amber-500/50 hover:bg-amber-950/70"
                        : "bg-[#8FE388] text-[#0B0D0C] border border-[#8FE388] hover:bg-[#a3ea9c] active:scale-[0.99] disabled:opacity-70"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Message Sent</span>
                    </>
                  ) : isFlagged ? (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Queued for Review</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
